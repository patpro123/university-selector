-- University Selector — Neon Postgres schema
-- Run once against your Neon database: `psql "$DATABASE_URL" -f db/schema.sql`
-- Holds ONLY editable / user-generated state. Static ranking data lives in the frontend.

create table if not exists picks (
  university_slug text not null,
  subject         text not null check (subject in ('ah','psy','med')),
  category        text not null check (category in ('dream','reach','backup')),
  updated_at      timestamptz not null default now(),
  primary key (university_slug, subject)
);

create table if not exists notes (
  university_slug text primary key,
  note_text       text not null default '',
  updated_at      timestamptz not null default now()
);

-- Deep, free-form research workspace — one page per university, surfaced ONLY for
-- universities the student has already marked (D/R/B). All fields are hers to fill.
create table if not exists research (
  university_slug     text primary key,
  course_requirement  text not null default '',   -- exact course + its specific prerequisites
  profile_requirement text not null default '',   -- the applicant profile they look for
  type_of_asks        text not null default '',   -- tests, essays, interviews, portfolio, deadlines
  research_log        text not null default '',   -- her ongoing notes, links, to-dos, decisions
  updated_at          timestamptz not null default now()
);

create table if not exists details (
  university_slug     text not null,
  area                text not null check (area in ('ah','psy','med')),
  ug_courses          jsonb not null default '[]',   -- [{name, url}]
  entry_requirements  text  not null default '',      -- international (India) entry reqs
  english_test        text  not null default '',      -- IELTS/TOEFL etc.
  tuition_intl        text  not null default '',      -- international UG tuition (approx)
  duration            text  not null default '',      -- e.g. "3 years (UK)"
  source_url          text  not null default '',
  last_refreshed      timestamptz,                     -- null = seeded, not yet verified
  is_edited           boolean not null default false,  -- true once a human edits the card
  updated_at          timestamptz not null default now(),
  primary key (university_slug, area)
);
