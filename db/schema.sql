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
  tuition_intl        text  not null default '',      -- international UG tuition (approx) — human-readable
  tuition_min_local   numeric,                        -- structured annual tuition, low end, in tuition_currency
  tuition_max_local   numeric,                        -- structured annual tuition, high end, in tuition_currency
  tuition_currency    text,                            -- ISO code, e.g. 'GBP' — powers the cost calculator
  tuition_includes_living boolean not null default false, -- true = tuition_min/max_local is already
                                                            -- an all-in "total cost of attendance"
                                                            -- (tuition + room/board/living) — common for
                                                            -- US schools; the cost calculator must NOT
                                                            -- also add the separate living-cost baseline
                                                            -- on top, or it double-counts
  duration            text  not null default '',      -- e.g. "3 years (UK)"
  source_url          text  not null default '',
  last_refreshed      timestamptz,                     -- null = seeded, not yet verified
  is_edited           boolean not null default false,  -- true once a human edits the card
  updated_at          timestamptz not null default now(),
  primary key (university_slug, area)
);

-- One row per university (not per area — a university has one city/country).
-- Seeded from a per-country baseline (public/data/col-baseline.js); editable thereafter.
create table if not exists living_costs (
  university_slug     text primary key,
  annual_min_local    numeric not null default 0,
  annual_max_local    numeric not null default 0,
  currency            text not null default 'USD',
  is_edited           boolean not null default false,
  updated_at          timestamptz not null default now()
);

-- Single shared row — the family's available funding, itemized so the cost calculator
-- can show a gradation (fully funded / small gap / large gap) per university.
create table if not exists funding (
  id                  text primary key default 'family',
  scholarship_grant   numeric not null default 0,  -- INR — scholarship/grant already secured or expected
  family_savings      numeric not null default 0,  -- INR — family contribution/savings
  education_loan      numeric not null default 0,  -- INR — education loan planned/available
  other_funding       numeric not null default 0,  -- INR — any other source
  updated_at          timestamptz not null default now()
);

-- `details` already existed before the cost calculator — add the new columns for
-- deployments that created the table before these existed. No-ops on a fresh install.
alter table details add column if not exists tuition_min_local numeric;
alter table details add column if not exists tuition_max_local numeric;
alter table details add column if not exists tuition_currency text;
alter table details add column if not exists tuition_includes_living boolean not null default false;

-- One row per university (like living_costs — scholarships are usually university-wide,
-- not course-specific). Deliberately separate from the cost calculator above: scholarship
-- amounts are often conditional (must apply, compete, qualify) unlike `funding`, which is
-- money the family actually has — so they're informational only, never netted into the gap.
create table if not exists scholarships (
  university_slug   text primary key,
  items             jsonb not null default '[]',   -- [{name, amount, eligibility, url}]
  is_edited         boolean not null default false,
  updated_at        timestamptz not null default now()
);

-- Universities added by hand — ones that don't appear in any curated THE/QS top-30 list
-- (e.g. UK universities outside the global subject top-30 but relevant for UCAS choices).
-- Once added here, the slug plugs into the same details/notes/picks/research tables as
-- any ranked university.
create table if not exists custom_universities (
  university_slug text primary key,
  name            text not null,
  country         text not null,
  region          text not null,
  flag            text not null default '',
  website         text not null default '',
  subjects        jsonb not null default '[]',   -- subset of ['ah','psy','med']
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
