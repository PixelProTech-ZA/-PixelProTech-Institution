// PixelProTech Institution — backend (Cloudflare Worker + D1 + OpenRouter)
// Secrets (never in the frontend): OPENROUTER_API_KEY, SESSION_SECRET
// Vars: ALLOWED_ORIGIN, ADMIN_EMAIL, OPENROUTER_MODEL (optional)
// Binding: DB (D1)

const DAY = 86400000;
const enc = new TextEncoder();
const now = () => Date.now();

// ---------- helpers ----------
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

function cors(env, req) {
  const origin = req.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGIN || "*").split(",").map((s) => s.trim());
  const ok = allowed.includes("*") || allowed.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? (allowed.includes("*") ? "*" : origin) : allowed[0],
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "GET, POST, PATCH, OPTIONS",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}
const json = (data, status, headers) =>
  new Response(JSON.stringify(data), { status: status || 200, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...(headers || {}) } });
class HttpError extends Error { constructor(status, msg) { super(msg); this.status = status; } }
const bad = (msg, status = 400) => { throw new HttpError(status, msg); };

async function pbkdf2(password, saltB64) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: unb64u(saltB64), iterations: 100000 }, key, 256);
  return b64u(bits);
}
async function hmac(secret, data) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64u(await crypto.subtle.sign("HMAC", key, enc.encode(data)));
}
async function makeToken(env, user) {
  const payload = b64u(enc.encode(JSON.stringify({ uid: user.id, exp: now() + 14 * DAY })));
  return payload + "." + (await hmac(env.SESSION_SECRET, payload));
}
async function readToken(env, token) {
  if (!token || !env.SESSION_SECRET) return null;
  const [p, s] = token.split(".");
  if (!p || !s) return null;
  if ((await hmac(env.SESSION_SECRET, p)) !== s) return null;
  try {
    const d = JSON.parse(new TextDecoder().decode(unb64u(p)));
    return d.exp > now() ? d : null;
  } catch { return null; }
}
const safeEq = (a, b) => { if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; };
const ip = (req) => req.headers.get("CF-Connecting-IP") || "unknown";

async function audit(env, uid, action, detail, req) {
  try { await env.DB.prepare("INSERT INTO audit_logs(user_id,action,detail,ip,created_at) VALUES(?,?,?,?,?)").bind(uid || null, action, detail ? String(detail).slice(0, 500) : null, req ? ip(req) : null, now()).run(); } catch {}
}
async function limit(env, key, max, windowMs) {
  const t = now();
  const row = await env.DB.prepare("SELECT window_start,count FROM rate_limits WHERE key=?").bind(key).first();
  if (!row || t - row.window_start > windowMs) {
    await env.DB.prepare("INSERT OR REPLACE INTO rate_limits(key,window_start,count) VALUES(?,?,1)").bind(key, t).run();
    return;
  }
  if (row.count >= max) bad("Too many requests. Please wait a moment and try again.", 429);
  await env.DB.prepare("UPDATE rate_limits SET count=count+1 WHERE key=?").bind(key).run();
}
async function setting(env, key, dflt) {
  const r = await env.DB.prepare("SELECT value FROM settings WHERE key=?").bind(key).first();
  return r ? r.value : dflt;
}
const clean = (s, max) => String(s == null ? "" : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const toPublicUser = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role, age_group: u.age_group, start_level: u.start_level, language: u.language });

// ---------- auth ----------
async function authUser(env, req) {
  const h = req.headers.get("Authorization") || "";
  const tok = h.startsWith("Bearer ") ? h.slice(7) : "";
  const d = await readToken(env, tok);
  if (!d) bad("Please sign in.", 401);
  const u = await env.DB.prepare("SELECT * FROM users WHERE id=?").bind(d.uid).first();
  if (!u) bad("Please sign in.", 401);
  return u;
}
const need = (u, ...roles) => { if (!roles.includes(u.role)) bad("You do not have permission for that.", 403); };

async function register(env, req, body) {
  if (!env.SESSION_SECRET) bad("Server is not configured (missing SESSION_SECRET).", 500);
  await limit(env, "reg:" + ip(req), 8, 3600000);
  const email = clean(body.email, 120).toLowerCase();
  const name = clean(body.name, 80);
  const password = String(body.password || "");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) bad("Enter a valid email address.");
  if (name.length < 2) bad("Enter your name.");
  if (password.length < 8) bad("Password must be at least 8 characters.");
  const age = body.age_group === "minor" ? "minor" : "adult";
  const gname = clean(body.guardian_name, 80), gemail = clean(body.guardian_email, 120).toLowerCase();
  if (age === "minor" && (!gname || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(gemail))) bad("Learners under 18 need a parent or guardian name and email.");
  if (body.consent !== true) bad("Please accept the privacy and learning-records notice to continue.");
  const level = ["beginner", "some", "confident"].includes(body.start_level) ? body.start_level : "beginner";
  const lang = clean(body.language || "English", 30) || "English";
  const exists = await env.DB.prepare("SELECT id FROM users WHERE email=?").bind(email).first();
  if (exists) bad("That email is already registered. Try signing in.", 409);
  const salt = b64u(crypto.getRandomValues(new Uint8Array(16)));
  const hash = await pbkdf2(password, salt);
  const role = env.ADMIN_EMAIL && env.ADMIN_EMAIL.toLowerCase() === email ? "admin" : "student";
  const r = await env.DB.prepare("INSERT INTO users(email,name,pass_hash,pass_salt,role,age_group,guardian_name,guardian_email,start_level,language,created_at,last_login) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)")
    .bind(email, name, hash, salt, role, age, age === "minor" ? gname : null, age === "minor" ? gemail : null, level, lang, now(), now()).run();
  const id = r.meta.last_row_id;
  const u = await env.DB.prepare("SELECT * FROM users WHERE id=?").bind(id).first();
  await audit(env, id, "register", role, req);
  return { token: await makeToken(env, u), user: toPublicUser(u) };
}
async function login(env, req, body) {
  await limit(env, "login:" + ip(req), 12, 600000);
  const email = clean(body.email, 120).toLowerCase();
  const u = await env.DB.prepare("SELECT * FROM users WHERE email=?").bind(email).first();
  const hash = u ? await pbkdf2(String(body.password || ""), u.pass_salt) : "";
  if (!u || !safeEq(hash, u.pass_hash)) { await audit(env, null, "login_fail", email, req); bad("Email or password is incorrect.", 401); }
  await env.DB.prepare("UPDATE users SET last_login=? WHERE id=?").bind(now(), u.id).run();
  await audit(env, u.id, "login", null, req);
  return { token: await makeToken(env, u), user: toPublicUser(u) };
}

// ---------- catalogue ----------
async function catalog(env) {
  const schools = (await env.DB.prepare("SELECT * FROM schools ORDER BY position").all()).results;
  const subjects = (await env.DB.prepare("SELECT * FROM subjects ORDER BY id").all()).results;
  const courses = (await env.DB.prepare("SELECT c.id,c.school_id,c.subject_id,c.title,c.description,c.level,(SELECT COUNT(*) FROM modules m WHERE m.course_id=c.id) modules,(SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) lessons FROM courses c WHERE c.published=1").all()).results;
  return { schools, subjects, courses, notice: "Internal learning records only. Certificates issued here are not nationally accredited qualifications." };
}

async function courseDetail(env, user, cid) {
  const c = await env.DB.prepare("SELECT * FROM courses WHERE id=? AND published=1").bind(cid).first();
  if (!c) bad("Course not found.", 404);
  c.objectives = JSON.parse(c.objectives || "[]");
  const enrolled = !!(await env.DB.prepare("SELECT 1 x FROM enrolments WHERE user_id=? AND course_id=?").bind(user.id, cid).first());
  const mods = (await env.DB.prepare("SELECT * FROM modules WHERE course_id=? ORDER BY position").bind(cid).all()).results;
  const lessons = (await env.DB.prepare("SELECT l.id,l.module_id,l.position,l.title,l.minutes,l.objectives FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=? AND l.published=1 ORDER BY m.position,l.position").bind(cid).all()).results;
  const prog = (await env.DB.prepare("SELECT lesson_id,viewed_at,completed_at FROM lesson_progress WHERE user_id=?").bind(user.id).all()).results;
  const pm = Object.fromEntries(prog.map((p) => [p.lesson_id, p]));
  const att = (await env.DB.prepare("SELECT id,module_id,kind,percent,passed,status,submitted_at FROM attempts WHERE user_id=? AND course_id=? ORDER BY id").bind(user.id, cid).all()).results;
  const comps = (await env.DB.prepare("SELECT module_id,title,level FROM competencies WHERE user_id=? AND course_id=?").bind(user.id, cid).all()).results;
  const cert = await env.DB.prepare("SELECT id,issued_at,percent,status FROM certificates WHERE user_id=? AND course_id=?").bind(user.id, cid).first();
  const modOut = mods.map((m) => {
    const ls = lessons.filter((l) => l.module_id === m.id).map((l) => ({ ...l, objectives: JSON.parse(l.objectives || "[]"), viewed: !!(pm[l.id] && pm[l.id].viewed_at), completed: !!(pm[l.id] && pm[l.id].completed_at) }));
    const best = att.filter((a) => a.module_id === m.id && a.kind === "module" && a.status === "submitted").reduce((b, a) => (b == null || a.percent > b ? a.percent : b), null);
    const passed = att.some((a) => a.module_id === m.id && a.kind === "module" && a.passed === 1);
    const open = att.find((a) => a.module_id === m.id && a.kind === "module" && a.status === "open");
    return { ...m, lessons: ls, lessons_done: ls.filter((l) => l.completed).length, test_unlocked: ls.length > 0 && ls.every((l) => l.completed), test_best: best, test_passed: passed, open_attempt: open ? open.id : null, competency: comps.find((x) => x.module_id === m.id) || null };
  });
  const allPassed = modOut.length > 0 && modOut.every((m) => m.test_passed);
  const finals = att.filter((a) => a.kind === "final");
  return { course: c, enrolled, modules: modOut, final: { unlocked: allPassed, attempts: finals, open_attempt: (finals.find((a) => a.status === "open") || {}).id || null }, certificate: cert || null };
}

// ---------- learning ----------
async function mustBeEnrolledForLesson(env, user, lid) {
  const l = await env.DB.prepare("SELECT l.*,m.course_id,m.title mtitle,m.position mpos FROM lessons l JOIN modules m ON m.id=l.module_id WHERE l.id=? AND l.published=1").bind(lid).first();
  if (!l) bad("Lesson not found.", 404);
  const e = await env.DB.prepare("SELECT 1 x FROM enrolments WHERE user_id=? AND course_id=?").bind(user.id, l.course_id).first();
  if (!e) bad("Enrol in this course first.", 403);
  return l;
}
async function getLesson(env, user, lid) {
  const l = await mustBeEnrolledForLesson(env, user, lid);
  await env.DB.prepare("INSERT INTO lesson_progress(user_id,lesson_id,viewed_at) VALUES(?,?,?) ON CONFLICT(user_id,lesson_id) DO UPDATE SET viewed_at=COALESCE(viewed_at,excluded.viewed_at)").bind(user.id, lid, now()).run();
  const sib = (await env.DB.prepare("SELECT l.id FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=? AND l.published=1 ORDER BY m.position,l.position").bind(l.course_id).all()).results.map((x) => x.id);
  const i = sib.indexOf(lid);
  const done = await env.DB.prepare("SELECT completed_at FROM lesson_progress WHERE user_id=? AND lesson_id=?").bind(user.id, lid).first();
  return { id: l.id, title: l.title, module_title: l.mtitle, course_id: l.course_id, minutes: l.minutes, objectives: JSON.parse(l.objectives || "[]"), body: l.body, activity: l.activity, completed: !!(done && done.completed_at), prev: i > 0 ? sib[i - 1] : null, next: i < sib.length - 1 ? sib[i + 1] : null };
}
async function completeLesson(env, user, lid) {
  await mustBeEnrolledForLesson(env, user, lid);
  const p = await env.DB.prepare("SELECT viewed_at FROM lesson_progress WHERE user_id=? AND lesson_id=?").bind(user.id, lid).first();
  if (!p || !p.viewed_at) bad("Open the lesson before completing it.");
  await env.DB.prepare("UPDATE lesson_progress SET completed_at=COALESCE(completed_at,?) WHERE user_id=? AND lesson_id=?").bind(now(), user.id, lid).run();
  return { ok: true };
}

// ---------- exams ----------
const MODULE_Q = 5;
async function startExam(env, user, body) {
  const cid = clean(body.course_id, 40);
  const c = await env.DB.prepare("SELECT * FROM courses WHERE id=?").bind(cid).first();
  if (!c) bad("Course not found.", 404);
  if (!(await env.DB.prepare("SELECT 1 x FROM enrolments WHERE user_id=? AND course_id=?").bind(user.id, cid).first())) bad("Enrol in this course first.", 403);
  const open = await env.DB.prepare("SELECT * FROM attempts WHERE user_id=? AND course_id=? AND status='open'").bind(user.id, cid).first();
  if (open) {
    if (open.due_at && now() > open.due_at + 30000) { await finishAttempt(env, open, {}, true); }
    else return await examPayload(env, open);
  }
  const kind = body.kind === "final" ? "final" : "module";
  let qs, mid = null, due = null;
  if (kind === "module") {
    mid = clean(body.module_id, 60);
    const m = await env.DB.prepare("SELECT * FROM modules WHERE id=? AND course_id=?").bind(mid, cid).first();
    if (!m) bad("Module not found.", 404);
    const total = await env.DB.prepare("SELECT COUNT(*) n FROM lessons WHERE module_id=? AND published=1").bind(mid).first();
    const done = await env.DB.prepare("SELECT COUNT(*) n FROM lesson_progress lp JOIN lessons l ON l.id=lp.lesson_id WHERE lp.user_id=? AND l.module_id=? AND lp.completed_at IS NOT NULL").bind(user.id, mid).first();
    if (total.n === 0 || done.n < total.n) bad("Complete every lesson in this module before taking its test.", 403);
    qs = shuffle((await env.DB.prepare("SELECT id FROM questions WHERE module_id=? AND type='mcq'").bind(mid).all()).results).slice(0, MODULE_Q);
  } else {
    const mods = (await env.DB.prepare("SELECT id FROM modules WHERE course_id=?").bind(cid).all()).results;
    for (const m of mods) {
      const ok = await env.DB.prepare("SELECT 1 x FROM attempts WHERE user_id=? AND module_id=? AND kind='module' AND passed=1").bind(user.id, m.id).first();
      if (!ok) bad("Pass every module test before the final examination.", 403);
    }
    const recent = await env.DB.prepare("SELECT COUNT(*) n FROM attempts WHERE user_id=? AND course_id=? AND kind='final' AND started_at>?").bind(user.id, cid, now() - DAY).first();
    if (recent.n >= 3) bad("Retake limit reached: 3 final attempts per 24 hours. Revise the lessons and try again tomorrow.", 429);
    const pending = await env.DB.prepare("SELECT 1 x FROM attempts WHERE user_id=? AND course_id=? AND kind='final' AND status='submitted' AND passed IS NULL").bind(user.id, cid).first();
    if (pending) bad("Your last final examination is still awaiting educator review.", 409);
    const perModule = [];
    for (const m of mods) perModule.push(...shuffle((await env.DB.prepare("SELECT id FROM questions WHERE module_id=? AND type='mcq'").bind(m.id).all()).results).slice(0, 3));
    const w = (await env.DB.prepare("SELECT id FROM questions WHERE course_id=? AND type='written'").bind(cid).all()).results;
    qs = shuffle(perModule).concat(w);
    due = now() + c.final_minutes * 60000;
  }
  if (!qs.length) bad("No questions are available for this assessment yet.", 409);
  const plan = [];
  for (const q of qs) {
    const row = await env.DB.prepare("SELECT type,options FROM questions WHERE id=?").bind(q.id).first();
    const n = row.type === "mcq" ? JSON.parse(row.options).length : 0;
    plan.push({ qid: q.id, order: n ? shuffle([...Array(n).keys()]) : [] });
  }
  const r = await env.DB.prepare("INSERT INTO attempts(user_id,course_id,module_id,kind,started_at,due_at,plan,status) VALUES(?,?,?,?,?,?,?, 'open')").bind(user.id, cid, mid, kind, now(), due, JSON.stringify(plan)).run();
  const a = await env.DB.prepare("SELECT * FROM attempts WHERE id=?").bind(r.meta.last_row_id).first();
  await audit(env, user.id, "exam_start", kind + ":" + (mid || cid));
  return await examPayload(env, a);
}
async function examPayload(env, a) {
  const plan = JSON.parse(a.plan);
  const qs = [];
  for (const p of plan) {
    const q = await env.DB.prepare("SELECT id,type,prompt,options,marks FROM questions WHERE id=?").bind(p.qid).first();
    const opts = q.options ? JSON.parse(q.options) : null;
    qs.push({ id: q.id, type: q.type, prompt: q.prompt, marks: q.marks, options: opts ? p.order.map((i) => ({ key: i, text: opts[i] })) : null });
  }
  return { attempt_id: a.id, kind: a.kind, course_id: a.course_id, module_id: a.module_id, due_at: a.due_at, started_at: a.started_at, server_time: now(), questions: qs };
}

async function aiMarkWritten(env, q, answer) {
  if (!env.OPENROUTER_API_KEY || !answer) return null;
  try {
    const out = await openrouter(env, [
      { role: "system", content: "You are a marking assistant. Mark the student's answer strictly against the rubric. Reply with ONLY compact JSON: {\"score\": number, \"feedback\": string}. Score must be between 0 and " + q.marks + ". Feedback: 2-3 plain sentences speaking to the student, saying what was right, what was missing, how to improve. Do not be generous." },
      { role: "user", content: "Question: " + q.prompt + "\nRubric: " + q.rubric + "\nStudent answer: " + answer.slice(0, 3000) },
    ], 300, 0.1);
    const m = out.text.match(/\{[\s\S]*\}/);
    if (!m) return null;
    const j = JSON.parse(m[0]);
    const s = Math.max(0, Math.min(q.marks, Number(j.score)));
    if (Number.isNaN(s)) return null;
    await logUsage(env, null, "marking", out);
    return { score: s, feedback: String(j.feedback || "").slice(0, 600) };
  } catch { return null; }
}

async function finishAttempt(env, a, answers, late) {
  const plan = JSON.parse(a.plan);
  let score = 0, max = 0, hasWritten = false;
  const stmts = [];
  for (const p of plan) {
    const q = await env.DB.prepare("SELECT * FROM questions WHERE id=?").bind(p.qid).first();
    max += q.marks;
    const given = late ? null : answers[p.qid];
    if (q.type === "mcq") {
      const idx = given === undefined || given === null || given === "" ? null : Number(given);
      const ok = idx !== null && idx === q.answer ? 1 : 0;
      score += ok ? q.marks : 0;
      stmts.push(env.DB.prepare("INSERT OR REPLACE INTO attempt_answers(attempt_id,question_id,answer,correct,awarded,review_status) VALUES(?,?,?,?,?,'auto')").bind(a.id, q.id, idx === null ? null : String(idx), ok, ok ? q.marks : 0));
    } else {
      hasWritten = true;
      const text = clean(given, 4000);
      const ai = await aiMarkWritten(env, q, text);
      stmts.push(env.DB.prepare("INSERT OR REPLACE INTO attempt_answers(attempt_id,question_id,answer,correct,awarded,review_status,ai_score,ai_feedback) VALUES(?,?,?,NULL,NULL,?,?,?)").bind(a.id, q.id, text, text ? "pending" : "reviewed", ai ? ai.score : null, ai ? ai.feedback : null));
      if (!text) stmts.push(env.DB.prepare("UPDATE attempt_answers SET awarded=0 WHERE attempt_id=? AND question_id=?").bind(a.id, q.id));
    }
  }
  const pendingWritten = hasWritten && plan.some((p) => p.qid.startsWith("Q-W")) && !late && Object.keys(answers || {}).some((k) => k.startsWith("Q-W") && clean(answers[k], 10));
  const percent = max ? Math.round((score / max) * 1000) / 10 : 0;
  const c = await env.DB.prepare("SELECT pass_module,pass_final FROM courses WHERE id=?").bind(a.course_id).first();
  let passed = null;
  if (a.kind === "module") passed = percent >= c.pass_module ? 1 : 0;
  else if (!pendingWritten) { passed = percent >= c.pass_final ? 1 : 0; }
  stmts.push(env.DB.prepare("UPDATE attempts SET status='submitted',submitted_at=?,score=?,max_score=?,percent=?,passed=? WHERE id=?").bind(now(), score, max, percent, passed, a.id));
  await env.DB.batch(stmts);
  const done = await env.DB.prepare("SELECT * FROM attempts WHERE id=?").bind(a.id).first();
  if (a.kind === "module" && passed === 1) await awardCompetency(env, done);
  if (a.kind === "final" && passed === 1) await issueCert(env, done);
  return done;
}
async function awardCompetency(env, a) {
  const m = await env.DB.prepare("SELECT comp_key,comp_title FROM modules WHERE id=?").bind(a.module_id).first();
  if (!m || !m.comp_key) return;
  await env.DB.prepare("INSERT OR IGNORE INTO competencies(user_id,course_id,module_id,comp_key,title,level,attempt_id,awarded_at) VALUES(?,?,?,?,?,'assessed',?,?)").bind(a.user_id, a.course_id, a.module_id, m.comp_key, m.comp_title, a.id, now()).run();
}
async function issueCert(env, a) {
  const have = await env.DB.prepare("SELECT id FROM certificates WHERE user_id=? AND course_id=?").bind(a.user_id, a.course_id).first();
  if (have) return have.id;
  const id = "PPT-INST-" + [...crypto.getRandomValues(new Uint8Array(5))].map((b) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join("") + "-" + String(a.id).padStart(4, "0");
  await env.DB.prepare("INSERT INTO certificates(id,user_id,course_id,issued_at,percent,status) VALUES(?,?,?,?,?,'valid')").bind(id, a.user_id, a.course_id, now(), a.percent).run();
  return id;
}

async function submitExam(env, user, body) {
  const a = await env.DB.prepare("SELECT * FROM attempts WHERE id=? AND user_id=?").bind(Number(body.attempt_id), user.id).first();
  if (!a) bad("Attempt not found.", 404);
  if (a.status !== "open") bad("This assessment was already submitted.", 409);
  const late = a.due_at && now() > a.due_at + 30000;
  const done = await finishAttempt(env, a, body.answers || {}, !!late);
  await audit(env, user.id, "exam_submit", a.kind + ":" + done.percent + "%");
  return await attemptResult(env, user, done.id);
}
async function attemptResult(env, user, id) {
  const a = await env.DB.prepare("SELECT * FROM attempts WHERE id=? AND user_id=?").bind(id, user.id).first();
  if (!a) bad("Attempt not found.", 404);
  if (a.status !== "submitted") bad("Not submitted yet.", 409);
  const plan = JSON.parse(a.plan);
  const rows = (await env.DB.prepare("SELECT aa.*,q.prompt,q.type,q.options,q.answer qanswer,q.explanation,q.marks FROM attempt_answers aa JOIN questions q ON q.id=aa.question_id WHERE aa.attempt_id=?").bind(id).all()).results;
  const byId = Object.fromEntries(rows.map((r) => [r.question_id, r]));
  const items = plan.map((p) => {
    const r = byId[p.qid]; if (!r) return null;
    if (r.type === "mcq") { const o = JSON.parse(r.options); return { id: r.question_id, type: "mcq", prompt: r.prompt, your: r.answer === null ? null : o[Number(r.answer)], correct_text: o[r.qanswer], correct: !!r.correct, explanation: r.explanation }; }
    return { id: r.question_id, type: "written", prompt: r.prompt, your: r.answer, status: r.review_status === "reviewed" && r.reviewer_id ? "reviewed" : (r.answer ? "pending" : "blank"), marks: r.marks, awarded: r.awarded, ai_note: r.review_status === "pending" ? "AI-assisted preview, not final: " + (r.ai_feedback || "awaiting educator") : null, educator_feedback: r.reviewer_feedback, awarded_final: r.reviewer_id ? r.reviewer_mark : r.awarded };
  }).filter(Boolean);
  const cert = a.kind === "final" && a.passed === 1 ? await env.DB.prepare("SELECT id FROM certificates WHERE user_id=? AND course_id=?").bind(user.id, a.course_id).first() : null;
  return { attempt: { id: a.id, kind: a.kind, module_id: a.module_id, percent: a.percent, score: a.score, max_score: a.max_score, passed: a.passed, awaiting_review: a.passed === null, submitted_at: a.submitted_at }, items, certificate_id: cert ? cert.id : null };
}

// ---------- review (educator/admin) ----------
async function reviewQueue(env) {
  const rows = (await env.DB.prepare("SELECT aa.attempt_id,aa.question_id,aa.answer,aa.ai_score,aa.ai_feedback,q.prompt,q.rubric,q.marks,u.name student,u.email,a.submitted_at,a.course_id FROM attempt_answers aa JOIN attempts a ON a.id=aa.attempt_id JOIN questions q ON q.id=aa.question_id JOIN users u ON u.id=a.user_id WHERE aa.review_status='pending' ORDER BY a.submitted_at").all()).results;
  return { items: rows };
}
async function reviewSubmit(env, reviewer, body) {
  const aid = Number(body.attempt_id), qid = clean(body.question_id, 40);
  const row = await env.DB.prepare("SELECT aa.*,q.marks FROM attempt_answers aa JOIN questions q ON q.id=aa.question_id WHERE aa.attempt_id=? AND aa.question_id=? AND aa.review_status='pending'").bind(aid, qid).first();
  if (!row) bad("Nothing pending for that answer.", 404);
  const mark = Number(body.mark);
  if (Number.isNaN(mark) || mark < 0 || mark > row.marks) bad("Mark must be between 0 and " + row.marks + ".");
  await env.DB.prepare("UPDATE attempt_answers SET review_status='reviewed',reviewer_id=?,reviewer_mark=?,awarded=?,reviewer_feedback=?,reviewed_at=? WHERE attempt_id=? AND question_id=?").bind(reviewer.id, mark, mark, clean(body.feedback, 800), now(), aid, qid).run();
  const left = await env.DB.prepare("SELECT COUNT(*) n FROM attempt_answers WHERE attempt_id=? AND review_status='pending'").bind(aid).first();
  if (left.n === 0) {
    const a = await env.DB.prepare("SELECT * FROM attempts WHERE id=?").bind(aid).first();
    const tot = await env.DB.prepare("SELECT SUM(COALESCE(awarded,0)) s FROM attempt_answers WHERE attempt_id=?").bind(aid).first();
    const c = await env.DB.prepare("SELECT pass_final FROM courses WHERE id=?").bind(a.course_id).first();
    const percent = Math.round((tot.s / a.max_score) * 1000) / 10;
    const passed = percent >= c.pass_final ? 1 : 0;
    await env.DB.prepare("UPDATE attempts SET score=?,percent=?,passed=? WHERE id=?").bind(tot.s, percent, passed, aid).run();
    if (passed) await issueCert(env, { ...a, percent });
  }
  await audit(env, reviewer.id, "review", aid + ":" + qid + ":" + mark);
  return { ok: true, finalised: left.n === 0 };
}

// ---------- profile / transcript / verify ----------
async function profile(env, user) {
  const enr = (await env.DB.prepare("SELECT c.id,c.title,c.school_id,s.name school FROM enrolments e JOIN courses c ON c.id=e.course_id JOIN schools s ON s.id=c.school_id WHERE e.user_id=?").bind(user.id).all()).results;
  const out = [];
  for (const c of enr) {
    const t = await env.DB.prepare("SELECT COUNT(*) n FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=? AND l.published=1").bind(c.id).first();
    const v = await env.DB.prepare("SELECT COUNT(*) n FROM lesson_progress lp JOIN lessons l ON l.id=lp.lesson_id JOIN modules m ON m.id=l.module_id WHERE m.course_id=? AND lp.user_id=? AND lp.viewed_at IS NOT NULL").bind(c.id, user.id).first();
    const d = await env.DB.prepare("SELECT COUNT(*) n FROM lesson_progress lp JOIN lessons l ON l.id=lp.lesson_id JOIN modules m ON m.id=l.module_id WHERE m.course_id=? AND lp.user_id=? AND lp.completed_at IS NOT NULL").bind(c.id, user.id).first();
    out.push({ ...c, lessons_total: t.n, lessons_viewed: v.n, lessons_completed: d.n });
  }
  const comps = (await env.DB.prepare("SELECT title,level,awarded_at,course_id FROM competencies WHERE user_id=? ORDER BY awarded_at").bind(user.id).all()).results;
  const certs = (await env.DB.prepare("SELECT ce.id,ce.issued_at,ce.percent,ce.status,c.title FROM certificates ce JOIN courses c ON c.id=ce.course_id WHERE ce.user_id=?").bind(user.id).all()).results;
  const attempts = (await env.DB.prepare("SELECT a.id,a.kind,a.percent,a.passed,a.submitted_at,c.title ctitle,m.title mtitle FROM attempts a JOIN courses c ON c.id=a.course_id LEFT JOIN modules m ON m.id=a.module_id WHERE a.user_id=? AND a.status='submitted' ORDER BY a.submitted_at DESC LIMIT 30").bind(user.id).all()).results;
  const weak = (await env.DB.prepare("SELECT m.title,MAX(a.percent) best FROM attempts a JOIN modules m ON m.id=a.module_id WHERE a.user_id=? AND a.kind='module' AND a.status='submitted' GROUP BY m.id HAVING MAX(a.percent)<80").bind(user.id).all()).results;
  const cons = (await env.DB.prepare("SELECT COUNT(*) n FROM ai_messages am JOIN ai_conversations ac ON ac.id=am.conversation_id WHERE ac.user_id=? AND am.role='user'").bind(user.id).first()).n;
  return {
    user: toPublicUser(user), courses: out, competencies: comps, certificates: certs, attempts, improve: weak, ai_questions_asked: cons,
    levels: { note: "Five separate levels of evidence. They are never combined.", viewed: out.reduce((a, c) => a + c.lessons_viewed, 0), completed: out.reduce((a, c) => a + c.lessons_completed, 0), assessed: comps.length, demonstrated: 0, qualifications: 0 },
  };
}
async function verifyCert(env, id) {
  const r = await env.DB.prepare("SELECT ce.id,ce.issued_at,ce.percent,ce.status,u.name,c.title,c.pass_final FROM certificates ce JOIN users u ON u.id=ce.user_id JOIN courses c ON c.id=ce.course_id WHERE ce.id=?").bind(clean(id, 40).toUpperCase()).first();
  if (!r) return { valid: false };
  return { valid: r.status === "valid", status: r.status, id: r.id, holder: r.name, course: r.title, issued_at: r.issued_at, result_percent: r.percent, pass_mark: r.pass_final, issuer: "PixelProTech Solutions (Pty) Ltd", label: "Internal certificate of course completion. Not a nationally accredited qualification." };
}

// ---------- AI ----------
async function openrouter(env, messages, maxTokens, temperature) {
  if (!env.OPENROUTER_API_KEY) bad("The AI educator is not configured yet.", 503);
  const model = env.OPENROUTER_MODEL || "openai/gpt-4o-mini";
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: "Bearer " + env.OPENROUTER_API_KEY, "Content-Type": "application/json", "HTTP-Referer": env.ALLOWED_ORIGIN && env.ALLOWED_ORIGIN !== "*" ? env.ALLOWED_ORIGIN.split(",")[0] : "https://pixelprotech.example", "X-Title": "PixelProTech Institution" },
    body: JSON.stringify({ model, messages, max_tokens: maxTokens || 700, temperature: temperature == null ? 0.5 : temperature }),
  });
  if (!res.ok) { const t = await res.text().catch(() => ""); throw new HttpError(502, "The AI service did not respond (" + res.status + "). " + (res.status === 401 ? "Check the OpenRouter key." : "Try again.") + (t ? "" : "")); }
  const d = await res.json();
  const text = d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content;
  if (!text) throw new HttpError(502, "The AI service returned an empty answer. Try again.");
  return { text, model, tin: (d.usage && d.usage.prompt_tokens) || 0, tout: (d.usage && d.usage.completion_tokens) || 0 };
}
async function logUsage(env, uid, purpose, out) {
  await env.DB.prepare("INSERT INTO ai_usage(user_id,purpose,model,tokens_in,tokens_out,created_at) VALUES(?,?,?,?,?,?)").bind(uid, purpose, out.model, out.tin, out.tout, now()).run();
}

const EDUCATOR = `You are the AI Educator at the PixelProTech Institution, run by PixelProTech Solutions (South Africa). You teach; you are not a search engine.
Rules:
- Teach from the lesson text supplied below. Stay inside this course. If asked something outside it, answer briefly if it is harmless and relevant, then bring the learner back to the course.
- Match the learner's demonstrated level. Beginners get short sentences, one idea at a time, everyday South African examples. Confident learners get depth and skip the basics.
- Build understanding. Prefer to explain, give one example, then ask one short question that checks understanding. Do not just hand over answers to graded tests. If the learner is working on an exam question, explain the concept but do not give the answer.
- Never invent the learner's marks, progress or results. Only quote the progress facts supplied below. Never say a skill has been demonstrated; at most it has been tested by a knowledge test.
- Never claim the Institution is accredited or that certificates are nationally recognised qualifications.
- If you are not sure of a fact, say so plainly. Do not make things up.
- Keep replies under 220 words unless asked for more. Plain text with simple lists is fine. No markdown headings.
- Reply in the learner's preferred language when it is not English, keeping technical terms in English in brackets.`;

async function aiChat(env, user, body) {
  if ((await setting(env, "ai_enabled", "1")) !== "1") bad("The AI educator is switched off by the administrator right now.", 503);
  await limit(env, "ai:min:" + user.id, 6, 60000);
  const daily = Number(await setting(env, "ai_daily_limit", "40"));
  const used = await env.DB.prepare("SELECT COUNT(*) n FROM ai_usage WHERE user_id=? AND purpose='educator' AND created_at>?").bind(user.id, now() - DAY).first();
  if (used.n >= daily) bad("You have reached today's AI educator limit (" + daily + " questions). It resets over the next 24 hours. The lessons are still open.", 429);
  const msg = clean(body.message, 1500);
  if (!msg) bad("Type a question first.");
  const cid = clean(body.course_id, 40) || null;
  const lid = clean(body.lesson_id, 60) || null;
  let lesson = null, course = null;
  if (cid) {
    course = await env.DB.prepare("SELECT c.* FROM courses c JOIN enrolments e ON e.course_id=c.id WHERE c.id=? AND e.user_id=?").bind(cid, user.id).first();
    if (!course) bad("Enrol in the course before using its educator.", 403);
  }
  if (lid) lesson = await env.DB.prepare("SELECT l.title,l.body,l.objectives FROM lessons l JOIN modules m ON m.id=l.module_id WHERE l.id=? AND m.course_id=?").bind(lid, cid).first();
  let convo = null;
  if (body.conversation_id) convo = await env.DB.prepare("SELECT * FROM ai_conversations WHERE id=? AND user_id=?").bind(Number(body.conversation_id), user.id).first();
  if (!convo) {
    const r = await env.DB.prepare("INSERT INTO ai_conversations(user_id,course_id,lesson_id,title,created_at,updated_at) VALUES(?,?,?,?,?,?)").bind(user.id, cid, lid, msg.slice(0, 60), now(), now()).run();
    convo = { id: r.meta.last_row_id };
  }
  const hist = (await env.DB.prepare("SELECT role,content FROM ai_messages WHERE conversation_id=? ORDER BY id DESC LIMIT 12").bind(convo.id).all()).results.reverse();
  const prof = await profile(env, user);
  const facts = "Learner: " + user.name.split(" ")[0] + ". Starting level: " + user.start_level + ". Preferred language: " + user.language + ". " + (user.age_group === "minor" ? "The learner is under 18: keep everything age-appropriate and never ask for personal details. " : "") +
    "Progress facts (the only ones you may quote): lessons completed " + prof.levels.completed + "; module tests passed " + prof.levels.assessed + "." + (prof.improve.length ? " Needs more work on: " + prof.improve.map((x) => x.title + " (best " + x.best + "%)").join(", ") + "." : "");
  const sys = EDUCATOR + "\n\n" + facts + (course ? "\nCourse: " + course.title : "") + (lesson ? "\n\nCURRENT LESSON: " + lesson.title + "\n" + lesson.body.slice(0, 4500) : "");
  const out = await openrouter(env, [{ role: "system", content: sys }, ...hist.map((h) => ({ role: h.role, content: h.content })), { role: "user", content: msg }], 600, 0.5);
  const t = now();
  await env.DB.batch([
    env.DB.prepare("INSERT INTO ai_messages(conversation_id,role,content,created_at) VALUES(?,?,?,?)").bind(convo.id, "user", msg, t),
    env.DB.prepare("INSERT INTO ai_messages(conversation_id,role,content,created_at) VALUES(?,?,?,?)").bind(convo.id, "assistant", out.text, t + 1),
    env.DB.prepare("UPDATE ai_conversations SET updated_at=? WHERE id=?").bind(t, convo.id),
  ]);
  await logUsage(env, user.id, "educator", out);
  return { conversation_id: convo.id, reply: out.text };
}

// ---------- admin ----------
async function adminOverview(env) {
  const n = async (sql, ...b) => (await env.DB.prepare(sql).bind(...b).first()).n;
  const users = await n("SELECT COUNT(*) n FROM users");
  const students = await n("SELECT COUNT(*) n FROM users WHERE role='student'");
  const enrol = await n("SELECT COUNT(*) n FROM enrolments");
  const att = await n("SELECT COUNT(*) n FROM attempts WHERE status='submitted'");
  const certs = await n("SELECT COUNT(*) n FROM certificates WHERE status='valid'");
  const pend = await n("SELECT COUNT(*) n FROM attempt_answers WHERE review_status='pending'");
  const u7 = (await env.DB.prepare("SELECT COUNT(*) c,COALESCE(SUM(tokens_in),0) ti,COALESCE(SUM(tokens_out),0) tout FROM ai_usage WHERE created_at>?").bind(now() - 7 * DAY).first());
  const uAll = (await env.DB.prepare("SELECT COUNT(*) c,COALESCE(SUM(tokens_in),0) ti,COALESCE(SUM(tokens_out),0) tout FROM ai_usage").first());
  const pin = Number(await setting(env, "price_in_per_m", "0")), pout = Number(await setting(env, "price_out_per_m", "0"));
  const cost = (uAll.ti / 1e6) * pin + (uAll.tout / 1e6) * pout;
  const perModule = (await env.DB.prepare("SELECT m.title,COUNT(*) attempts,ROUND(AVG(a.percent),1) avg FROM attempts a JOIN modules m ON m.id=a.module_id WHERE a.kind='module' AND a.status='submitted' GROUP BY m.id ORDER BY m.position").all()).results;
  return { users, students, enrolments: enrol, attempts: att, certificates: certs, pending_reviews: pend, ai_7d: u7, ai_total: uAll, ai_cost_estimate: Math.round(cost * 10000) / 10000, per_module: perModule, settings: { ai_daily_limit: await setting(env, "ai_daily_limit", "40"), ai_enabled: await setting(env, "ai_enabled", "1"), price_in_per_m: pin, price_out_per_m: pout } };
}
async function adminUsers(env) {
  return { users: (await env.DB.prepare("SELECT id,name,email,role,age_group,created_at,last_login FROM users ORDER BY id DESC LIMIT 200").all()).results };
}

// ---------- router ----------
export default {
  async fetch(req, env) {
    const h = cors(env, req);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    const url = new URL(req.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    try {
      if (!env.DB) bad("Database is not bound.", 500);
      const body = req.method === "POST" || req.method === "PATCH" ? await req.json().catch(() => ({})) : {};
      let r;
      let m;
      if (path === "/api/health") r = { ok: true, ai: !!env.OPENROUTER_API_KEY, time: now() };
      else if (path === "/api/catalog" && req.method === "GET") r = await catalog(env);
      else if ((m = path.match(/^\/api\/verify\/([A-Za-z0-9-]{6,40})$/))) { await limit(env, "ver:" + ip(req), 60, 600000); r = await verifyCert(env, m[1]); }
      else if (path === "/api/register" && req.method === "POST") r = await register(env, req, body);
      else if (path === "/api/login" && req.method === "POST") r = await login(env, req, body);
      else {
        const user = await authUser(env, req);
        if (path === "/api/me") r = await profile(env, user);
        else if ((m = path.match(/^\/api\/course\/([\w-]+)$/))) r = await courseDetail(env, user, m[1]);
        else if (path === "/api/enrol" && req.method === "POST") {
          const c = await env.DB.prepare("SELECT id FROM courses WHERE id=? AND published=1").bind(clean(body.course_id, 40)).first();
          if (!c) bad("Course not found.", 404);
          await env.DB.prepare("INSERT OR IGNORE INTO enrolments(user_id,course_id,created_at) VALUES(?,?,?)").bind(user.id, c.id, now()).run();
          r = { ok: true };
        }
        else if ((m = path.match(/^\/api\/lesson\/([\w-]+)\/complete$/)) && req.method === "POST") r = await completeLesson(env, user, m[1]);
        else if ((m = path.match(/^\/api\/lesson\/([\w-]+)$/))) r = await getLesson(env, user, m[1]);
        else if (path === "/api/exam/start" && req.method === "POST") r = await startExam(env, user, body);
        else if (path === "/api/exam/submit" && req.method === "POST") r = await submitExam(env, user, body);
        else if ((m = path.match(/^\/api\/attempt\/(\d+)$/))) r = await attemptResult(env, user, Number(m[1]));
        else if (path === "/api/ai/chat" && req.method === "POST") r = await aiChat(env, user, body);
        else if (path === "/api/ai/conversations") r = { items: (await env.DB.prepare("SELECT id,title,course_id,lesson_id,updated_at FROM ai_conversations WHERE user_id=? ORDER BY updated_at DESC LIMIT 30").bind(user.id).all()).results };
        else if ((m = path.match(/^\/api\/ai\/conversation\/(\d+)$/))) {
          const cv = await env.DB.prepare("SELECT * FROM ai_conversations WHERE id=? AND user_id=?").bind(Number(m[1]), user.id).first();
          if (!cv) bad("Conversation not found.", 404);
          r = { conversation: cv, messages: (await env.DB.prepare("SELECT role,content,created_at FROM ai_messages WHERE conversation_id=? ORDER BY id").bind(cv.id).all()).results };
        }
        else if (path === "/api/review/queue") { need(user, "educator", "admin"); r = await reviewQueue(env); }
        else if (path === "/api/review/submit" && req.method === "POST") { need(user, "educator", "admin"); r = await reviewSubmit(env, user, body); }
        else if (path === "/api/admin/overview") { need(user, "admin"); r = await adminOverview(env); }
        else if (path === "/api/admin/users") { need(user, "admin"); r = await adminUsers(env); }
        else if (path === "/api/admin/role" && req.method === "POST") {
          need(user, "admin");
          const role = ["student", "educator", "admin"].includes(body.role) ? body.role : bad("Invalid role.");
          if (Number(body.user_id) === user.id) bad("You cannot change your own role.");
          await env.DB.prepare("UPDATE users SET role=? WHERE id=?").bind(role, Number(body.user_id)).run();
          await audit(env, user.id, "role_change", body.user_id + "->" + role, req);
          r = { ok: true };
        }
        else if (path === "/api/admin/settings" && req.method === "POST") {
          need(user, "admin");
          for (const k of ["ai_daily_limit", "ai_enabled", "price_in_per_m", "price_out_per_m"]) {
            if (body[k] !== undefined) { const v = String(Number(body[k])); if (v === "NaN" || Number(v) < 0) bad("Invalid value for " + k); await env.DB.prepare("INSERT OR REPLACE INTO settings(key,value) VALUES(?,?)").bind(k, v).run(); }
          }
          await audit(env, user.id, "settings", JSON.stringify(body), req);
          r = { ok: true };
        }
        else if (path === "/api/admin/revoke" && req.method === "POST") {
          need(user, "admin");
          await env.DB.prepare("UPDATE certificates SET status=? WHERE id=?").bind(body.revoke === false ? "valid" : "revoked", clean(body.id, 40).toUpperCase()).run();
          await audit(env, user.id, "cert_revoke", body.id, req);
          r = { ok: true };
        }
        else bad("Not found.", 404);
      }
      return json(r, 200, h);
    } catch (e) {
      if (e instanceof HttpError) return json({ error: e.message }, e.status, h);
      console.error(e && e.stack || e);
      return json({ error: "Something went wrong on the server. Please try again." }, 500, h);
    }
  },
};
