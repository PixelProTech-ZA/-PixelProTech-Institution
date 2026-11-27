-- PixelProTech Institution: D1 schema (run once, before seed.sql)
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  pass_hash TEXT NOT NULL,
  pass_salt TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'student',      -- student | educator | admin
  age_group TEXT NOT NULL DEFAULT 'adult',   -- adult | minor
  guardian_name TEXT,
  guardian_email TEXT,
  start_level TEXT NOT NULL DEFAULT 'beginner', -- beginner | some | confident
  language TEXT NOT NULL DEFAULT 'English',
  created_at INTEGER NOT NULL,
  last_login INTEGER
);

CREATE TABLE IF NOT EXISTS schools (
  id TEXT PRIMARY KEY,
  position INTEGER NOT NULL,
  name TEXT NOT NULL,
  tagline TEXT,
  status TEXT NOT NULL DEFAULT 'structured'  -- live | structured
);

CREATE TABLE IF NOT EXISTS subjects (
  id TEXT PRIMARY KEY,
  school_id TEXT NOT NULL REFERENCES schools(id),
  name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'registered'  -- live | registered
);
CREATE INDEX IF NOT EXISTS idx_subjects_school ON subjects(school_id);

CREATE TABLE IF NOT EXISTS courses (
  id TEXT PRIMARY KEY,
  school_id TEXT NOT NULL REFERENCES schools(id),
  subject_id TEXT REFERENCES subjects(id),
  title TEXT NOT NULL,
  description TEXT,
  level TEXT,
  objectives TEXT,           -- JSON array
  prerequisites TEXT,
  completion TEXT,
  pass_module INTEGER NOT NULL DEFAULT 60,
  pass_final INTEGER NOT NULL DEFAULT 70,
  final_minutes INTEGER NOT NULL DEFAULT 25,
  published INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS modules (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL REFERENCES courses(id),
  position INTEGER NOT NULL,
  title TEXT NOT NULL,
  summary TEXT,
  comp_key TEXT,
  comp_title TEXT
);

CREATE TABLE IF NOT EXISTS lessons (
  id TEXT PRIMARY KEY,
  module_id TEXT NOT NULL REFERENCES modules(id),
  position INTEGER NOT NULL,
  title TEXT NOT NULL,
  objectives TEXT,           -- JSON array
  body TEXT NOT NULL,
  activity TEXT,
  minutes INTEGER DEFAULT 8,
  published INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS questions (
  id TEXT PRIMARY KEY,
  course_id TEXT NOT NULL REFERENCES courses(id),
  module_id TEXT REFERENCES modules(id),   -- NULL = final-only (written)
  type TEXT NOT NULL,        -- mcq | written
  prompt TEXT NOT NULL,
  options TEXT,              -- JSON array (mcq)
  answer INTEGER,            -- index (mcq); never sent to students before marking
  explanation TEXT,
  difficulty INTEGER DEFAULT 1,
  rubric TEXT,
  marks INTEGER NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS idx_q_course ON questions(course_id);

CREATE TABLE IF NOT EXISTS course_educators (
  course_id TEXT NOT NULL REFERENCES courses(id),
  user_id INTEGER NOT NULL REFERENCES users(id),
  PRIMARY KEY (course_id, user_id)
);

CREATE TABLE IF NOT EXISTS enrolments (
  user_id INTEGER NOT NULL REFERENCES users(id),
  course_id TEXT NOT NULL REFERENCES courses(id),
  created_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, course_id)
);

-- Five evidence levels are kept apart on purpose:
-- viewed -> completed (lesson_progress), assessed (attempts/competencies),
-- demonstrated (practical, Phase 3), qualification (never issued by Stage 1).
CREATE TABLE IF NOT EXISTS lesson_progress (
  user_id INTEGER NOT NULL REFERENCES users(id),
  lesson_id TEXT NOT NULL REFERENCES lessons(id),
  viewed_at INTEGER,
  completed_at INTEGER,
  PRIMARY KEY (user_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id),
  course_id TEXT NOT NULL REFERENCES courses(id),
  module_id TEXT REFERENCES modules(id),
  kind TEXT NOT NULL,        -- module | final
  started_at INTEGER NOT NULL,
  due_at INTEGER,
  submitted_at INTEGER,
  plan TEXT NOT NULL,        -- JSON: [{qid, order:[option indexes]}]
  score REAL,
  max_score REAL,
  percent REAL,
  passed INTEGER,
  status TEXT NOT NULL DEFAULT 'open'  -- open | submitted
);
CREATE INDEX IF NOT EXISTS idx_attempts_user ON attempts(user_id, course_id);

CREATE TABLE IF NOT EXISTS attempt_answers (
  attempt_id INTEGER NOT NULL REFERENCES attempts(id),
  question_id TEXT NOT NULL REFERENCES questions(id),
  answer TEXT,
  correct INTEGER,
  awarded REAL,
  review_status TEXT NOT NULL DEFAULT 'auto', -- auto | pending | reviewed
  ai_score REAL,
  ai_feedback TEXT,
  reviewer_id INTEGER,
  reviewer_mark REAL,
  reviewer_feedback TEXT,
  reviewed_at INTEGER,
  PRIMARY KEY (attempt_id, question_id)
);

CREATE TABLE IF NOT EXISTS competencies (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id),
  course_id TEXT NOT NULL,
  module_id TEXT NOT NULL,
  comp_key TEXT NOT NULL,
  title TEXT NOT NULL,
  level TEXT NOT NULL DEFAULT 'assessed',   -- assessed (knowledge test). 'demonstrated' arrives with practical simulations.
  attempt_id INTEGER NOT NULL,
  awarded_at INTEGER NOT NULL,
  UNIQUE (user_id, module_id)
);

CREATE TABLE IF NOT EXISTS certificates (
  id TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  course_id TEXT NOT NULL REFERENCES courses(id),
  issued_at INTEGER NOT NULL,
  percent REAL NOT NULL,
  status TEXT NOT NULL DEFAULT 'valid',     -- valid | revoked
  UNIQUE (user_id, course_id)
);

CREATE TABLE IF NOT EXISTS ai_conversations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id),
  course_id TEXT,
  lesson_id TEXT,
  title TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  conversation_id INTEGER NOT NULL REFERENCES ai_conversations(id),
  role TEXT NOT NULL,        -- user | assistant
  content TEXT NOT NULL,
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS ai_usage (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  purpose TEXT NOT NULL,     -- educator | marking
  model TEXT,
  tokens_in INTEGER DEFAULT 0,
  tokens_out INTEGER DEFAULT 0,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_usage_user_day ON ai_usage(user_id, created_at);

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS rate_limits (
  key TEXT PRIMARY KEY,
  window_start INTEGER NOT NULL,
  count INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  action TEXT NOT NULL,
  detail TEXT,
  ip TEXT,
  created_at INTEGER NOT NULL
);

INSERT OR IGNORE INTO settings(key,value) VALUES
  ('ai_daily_limit','40'),
  ('ai_enabled','1'),
  ('price_in_per_m','0'),
  ('price_out_per_m','0');
