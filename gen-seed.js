const c = require("./curriculum-src.js");
const q = (s) => "'" + String(s).replace(/'/g, "''") + "'";
const out = ["-- PixelProTech Institution seed (generated). Run after schema.sql.", ""];
c.schools.forEach(([id, name, tag, status], i) =>
  out.push(`INSERT OR REPLACE INTO schools(id,position,name,tagline,status) VALUES(${q(id)},${i + 1},${q(name)},${q(tag)},${q(status)});`));
const subjIds = {};
for (const sid of Object.keys(c.subjectsBySchool)) {
  c.subjectsBySchool[sid].forEach((name, i) => {
    const id = `${sid}-${String(i + 1).padStart(2, "0")}`;
    subjIds[sid + "|" + name] = id;
    const live = sid === "S01" && c.liveSubjects.includes(name) ? "live" : "registered";
    out.push(`INSERT OR REPLACE INTO subjects(id,school_id,name,status) VALUES(${q(id)},${q(sid)},${q(name)},${q(live)});`);
  });
}
const co = c.course;
out.push(`INSERT OR REPLACE INTO courses(id,school_id,subject_id,title,description,level,objectives,prerequisites,completion,pass_module,pass_final,final_minutes,published) VALUES(${q(co.id)},${q(co.school)},${q(subjIds[co.school + "|" + co.subject])},${q(co.title)},${q(co.description)},${q(co.level)},${q(JSON.stringify(co.objectives))},${q(co.prerequisites)},${q(co.completion)},${co.passModule},${co.passFinal},${co.finalMinutes},1);`);
c.modules.forEach((m, mi) => {
  out.push(`INSERT OR REPLACE INTO modules(id,course_id,position,title,summary,comp_key,comp_title) VALUES(${q(co.id + "-" + m.id)},${q(co.id)},${mi + 1},${q(m.title)},${q(m.summary)},${q(m.comp[0])},${q(m.comp[1])});`);
  m.lessons.forEach((l, li) =>
    out.push(`INSERT OR REPLACE INTO lessons(id,module_id,position,title,objectives,body,activity,minutes,published) VALUES(${q(co.id + "-" + l.id)},${q(co.id + "-" + m.id)},${li + 1},${q(l.title)},${q(JSON.stringify(l.obj))},${q(l.body)},${q(l.activity)},${l.minutes},1);`));
});
c.mcq.forEach((x, i) => {
  const [mod, prompt, opts, ans, expl, diff] = x;
  out.push(`INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES(${q("Q" + String(i + 1).padStart(3, "0"))},${q(co.id)},${q(co.id + "-" + mod)},'mcq',${q(prompt)},${q(JSON.stringify(opts))},${ans},${q(expl)},${diff},NULL,1);`);
});
const w = c.written;
out.push(`INSERT OR REPLACE INTO questions(id,course_id,module_id,type,prompt,options,answer,explanation,difficulty,rubric,marks) VALUES(${q(w.id)},${q(co.id)},NULL,'written',${q(w.prompt)},NULL,NULL,NULL,2,${q(w.rubric)},${w.marks});`);
require("fs").writeFileSync(process.argv[2], out.join("\n") + "\n");
console.log("seed lines:", out.length);
