// Curated STARTER drill-down data. Single source of truth for BOTH the browser
// (loaded as offline/base defaults in app.js) AND the DB seeder (db/seed.mjs).
// Fees/requirements are approximate and labelled — verify at each official source.
export const SEED = [
  {
    "name": "University of Oxford",
    "area": "ah",
    "entry_requirements": "International applicants apply via UCAS to ONE named course. Typical offers: A-levels AAA–A*A*A / IB 38–40 (776 at HL), depending on subject. Several courses require an admissions test (e.g. History Aptitude Test) and written work; interviews are standard. Strong personal statement essential.",
    "english_test": "IELTS 7.5 overall (min 7.0 per component) or TOEFL iBT 110",
    "tuition_intl": "≈ £35,000–£48,000 / year (band by course) + college fee ~£9,000 — VERIFY at source",
    "tuition_min_local": 35000,
    "tuition_max_local": 48000,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years (most BA); 4 years with a year abroad / integrated Master's",
    "source_url": "https://www.ox.ac.uk/admissions/undergraduate",
    "ug_courses": [
      {
        "name": "English Language and Literature",
        "url": "https://www.ox.ac.uk/admissions/undergraduate/courses/course-listing"
      },
      {
        "name": "History"
      },
      {
        "name": "Classics (Literae Humaniores)"
      },
      {
        "name": "Philosophy, Politics and Economics (PPE)"
      },
      {
        "name": "Modern Languages"
      },
      {
        "name": "Music"
      },
      {
        "name": "Theology and Religion"
      }
    ]
  },
  {
    "name": "University of Cambridge",
    "area": "ah",
    "entry_requirements": "Apply via UCAS to a specific college + course (cannot also apply to Oxford same year). Typical offers: A-level A*AA / IB 40–42. Most courses require an admissions assessment and interview; submitted written work common for humanities.",
    "english_test": "IELTS 7.5 (min 7.0 each) or TOEFL iBT 110",
    "tuition_intl": "≈ £33,000–£67,000 / year (band by course) + college fee — VERIFY at source",
    "tuition_min_local": 33000,
    "tuition_max_local": 67000,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years (BA Tripos); 4th year for integrated Master's in some subjects",
    "source_url": "https://www.undergraduate.study.cam.ac.uk/",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Classics"
      },
      {
        "name": "Modern and Medieval Languages"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "History of Art"
      }
    ]
  },
  {
    "name": "University of Cambridge",
    "area": "psy",
    "entry_requirements": "UG route is the Psychological and Behavioural Sciences (PBS) Tripos. Typical offer A*AA / IB 40–42; sciences/maths helpful. Admissions assessment + interview.",
    "english_test": "IELTS 7.5 (min 7.0 each) or TOEFL iBT 110",
    "tuition_intl": "≈ £37,000 / year + college fee — VERIFY at source",
    "tuition_min_local": 37000,
    "tuition_max_local": 37000,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.undergraduate.study.cam.ac.uk/courses/psychological-and-behavioural-sciences",
    "ug_courses": [
      {
        "name": "Psychological and Behavioural Sciences (PBS Tripos)"
      }
    ]
  },
  {
    "name": "University College London (UCL)",
    "area": "ah",
    "entry_requirements": "Apply via UCAS to a named course. Typical offers A-level AAA–A*AA / IB 38–39. Personal statement; some courses require an interview or admissions test.",
    "english_test": "IELTS 7.0–7.5 (level varies by course) or TOEFL iBT 100–109",
    "tuition_intl": "≈ £31,000–£39,000 / year — VERIFY at source",
    "tuition_min_local": 31000,
    "tuition_max_local": 39000,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years (some 4-year with year abroad)",
    "source_url": "https://www.ucl.ac.uk/prospective-students/undergraduate",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "History of Art"
      },
      {
        "name": "Comparative Literature"
      }
    ]
  },
  {
    "name": "University College London (UCL)",
    "area": "psy",
    "entry_requirements": "BSc Psychology. Typical offer A*AA / IB 39; a science or maths often required. Personal statement.",
    "english_test": "IELTS 7.5 (min 6.5 each) or TOEFL iBT 109",
    "tuition_intl": "≈ £37,000 / year — VERIFY at source",
    "tuition_min_local": 37000,
    "tuition_max_local": 37000,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.ucl.ac.uk/prospective-students/undergraduate",
    "ug_courses": [
      {
        "name": "Psychology BSc"
      }
    ]
  },
  {
    "name": "University of Edinburgh",
    "area": "ah",
    "entry_requirements": "Apply via UCAS. Typical offers A-level AAA–ABB / IB 37–43 depending on course. Personal statement; interviews uncommon for humanities.",
    "english_test": "IELTS 7.0 (min 6.5 each) or TOEFL iBT 100",
    "tuition_intl": "≈ £26,000–£35,000 / year — VERIFY at source",
    "tuition_min_local": 26000,
    "tuition_max_local": 35000,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "4 years (Scottish MA Honours)",
    "source_url": "https://www.ed.ac.uk/studying/undergraduate",
    "ug_courses": [
      {
        "name": "English Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "History of Art"
      }
    ]
  },
  {
    "name": "King's College London (KCL)",
    "area": "ah",
    "entry_requirements": "Apply via UCAS. Typical offers A-level AAA–ABB / IB 35. Personal statement.",
    "english_test": "IELTS 7.0 (band 'B' required for many humanities) or TOEFL iBT 100",
    "tuition_intl": "≈ £33,000–£38,000 / year — VERIFY at source",
    "tuition_min_local": 33000,
    "tuition_max_local": 38000,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.kcl.ac.uk/study/undergraduate",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Liberal Arts"
      },
      {
        "name": "Comparative Literature"
      }
    ]
  },
  {
    "name": "Harvard University",
    "area": "ah",
    "entry_requirements": "Holistic admission to the College (not a specific major). Common/Coalition App, essays, teacher + counselor recommendations, extracurriculars. SAT/ACT reinstated for 2025+; strong grades expected. Concentration chosen in year 2.",
    "english_test": "No fixed minimum; TOEFL iBT ~100+ / IELTS 7.5 recommended for non-native speakers",
    "tuition_intl": "Tuition ≈ US$59,000 + total cost of attendance ≈ US$83,000 / year; need-blind with generous aid for internationals — VERIFY at source",
    "tuition_min_local": 83000,
    "tuition_max_local": 83000,
    "tuition_currency": "USD",
    "tuition_includes_living": true,
    "duration": "4 years",
    "source_url": "https://college.harvard.edu/admissions",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Comparative Literature"
      },
      {
        "name": "History of Art and Architecture"
      }
    ]
  },
  {
    "name": "Yale University",
    "area": "ah",
    "entry_requirements": "Holistic admission to Yale College. Common/Coalition/QuestBridge App, essays, recommendations, SAT/ACT. Major declared by end of sophomore year.",
    "english_test": "No minimum; strong TOEFL/IELTS recommended for non-native speakers",
    "tuition_intl": "Total cost of attendance ≈ US$87,000 / year; need-blind for all applicants incl. international — VERIFY at source",
    "tuition_min_local": 87000,
    "tuition_max_local": 87000,
    "tuition_currency": "USD",
    "tuition_includes_living": true,
    "duration": "4 years",
    "source_url": "https://admissions.yale.edu/",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Humanities (Directed Studies)"
      },
      {
        "name": "Philosophy"
      }
    ]
  },
  {
    "name": "Stanford University",
    "area": "ah",
    "entry_requirements": "Holistic admission to the university. Common/Coalition App, essays, recommendations, SAT/ACT. Major declared later.",
    "english_test": "No minimum; TOEFL/IELTS recommended for non-native speakers",
    "tuition_intl": "Total cost of attendance ≈ US$85,000 / year; need-based aid available to internationals — VERIFY at source",
    "tuition_min_local": 85000,
    "tuition_max_local": 85000,
    "tuition_currency": "USD",
    "tuition_includes_living": true,
    "duration": "4 years",
    "source_url": "https://admission.stanford.edu/",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Comparative Literature"
      }
    ]
  },
  {
    "name": "Princeton University",
    "area": "ah",
    "entry_requirements": "Holistic admission to the university. Essays, recommendations, SAT/ACT. Concentration declared in sophomore year.",
    "english_test": "No minimum; TOEFL/IELTS recommended for non-native speakers",
    "tuition_intl": "Total cost of attendance ≈ US$83,000 / year; need-blind, very generous aid — VERIFY at source",
    "tuition_min_local": 83000,
    "tuition_max_local": 83000,
    "tuition_currency": "USD",
    "tuition_includes_living": true,
    "duration": "4 years",
    "source_url": "https://admission.princeton.edu/",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Classics"
      },
      {
        "name": "Philosophy"
      }
    ]
  },
  {
    "name": "Columbia University",
    "area": "ah",
    "entry_requirements": "Holistic admission to Columbia College. Core Curriculum for all students. Essays, recommendations, SAT/ACT.",
    "english_test": "TOEFL iBT ~100+ / IELTS 7.0+ recommended",
    "tuition_intl": "Total cost of attendance ≈ US$90,000 / year; need-blind for domestic, need-aware/limited aid for internationals — VERIFY at source",
    "tuition_min_local": 90000,
    "tuition_max_local": 90000,
    "tuition_currency": "USD",
    "tuition_includes_living": true,
    "duration": "4 years",
    "source_url": "https://undergrad.admissions.columbia.edu/",
    "ug_courses": [
      {
        "name": "English and Comparative Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      }
    ]
  },
  {
    "name": "New York University (NYU)",
    "area": "ah",
    "entry_requirements": "Apply to a specific NYU school/college. Holistic review; essays, recommendations, test-optional/flexible. Aid for internationals is limited.",
    "english_test": "TOEFL iBT 100 / IELTS 7.5 / Duolingo 130+",
    "tuition_intl": "Total cost of attendance ≈ US$90,000 / year; limited international aid — VERIFY at source",
    "tuition_min_local": 90000,
    "tuition_max_local": 90000,
    "tuition_currency": "USD",
    "tuition_includes_living": true,
    "duration": "4 years",
    "source_url": "https://www.nyu.edu/admissions/undergraduate-admissions.html",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Comparative Literature"
      },
      {
        "name": "Liberal Studies"
      }
    ]
  },
  {
    "name": "New York University (NYU)",
    "area": "med",
    "entry_requirements": "Journalism offered as a UG major at NYU (Arthur L. Carter Journalism Institute), usually as a joint major. Holistic review; portfolio/writing helps.",
    "english_test": "TOEFL iBT 100 / IELTS 7.5",
    "tuition_intl": "Total cost of attendance ≈ US$90,000 / year — VERIFY at source",
    "tuition_min_local": 90000,
    "tuition_max_local": 90000,
    "tuition_currency": "USD",
    "tuition_includes_living": true,
    "duration": "4 years",
    "source_url": "https://journalism.nyu.edu/undergraduate/",
    "ug_courses": [
      {
        "name": "Journalism (joint major)",
        "url": "https://journalism.nyu.edu/undergraduate/"
      }
    ]
  },
  {
    "name": "Northwestern University",
    "area": "med",
    "entry_requirements": "Direct admission to the Medill School of Journalism as a UG. Holistic review; demonstrated interest in journalism/writing strongly valued.",
    "english_test": "TOEFL iBT 105 / IELTS 7.5",
    "tuition_intl": "Total cost of attendance ≈ US$88,000 / year; need-blind incl. international — VERIFY at source",
    "tuition_min_local": 88000,
    "tuition_max_local": 88000,
    "tuition_currency": "USD",
    "tuition_includes_living": true,
    "duration": "4 years",
    "source_url": "https://www.medill.northwestern.edu/journalism/undergraduate/",
    "ug_courses": [
      {
        "name": "Journalism (BSJ, Medill)",
        "url": "https://www.medill.northwestern.edu/journalism/undergraduate/"
      }
    ]
  },
  {
    "name": "University of Chicago",
    "area": "ah",
    "entry_requirements": "Holistic admission to the College; famed Core Curriculum. Distinctive supplemental essays. Test-optional.",
    "english_test": "No minimum; strong TOEFL/IELTS recommended",
    "tuition_intl": "Total cost of attendance ≈ US$90,000 / year; need-blind, meets full need — VERIFY at source",
    "tuition_min_local": 90000,
    "tuition_max_local": 90000,
    "tuition_currency": "USD",
    "tuition_includes_living": true,
    "duration": "4 years",
    "source_url": "https://collegeadmissions.uchicago.edu/",
    "ug_courses": [
      {
        "name": "English Language and Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Fundamentals: Issues and Texts"
      }
    ]
  },
  {
    "name": "University of Toronto",
    "area": "ah",
    "entry_requirements": "Apply to a specific college/faculty (Arts & Science). Grades-focused with supplementary applications for some programs. Strong Class 12 results.",
    "english_test": "IELTS 6.5 (min 6.0 each) or TOEFL iBT 100",
    "tuition_intl": "≈ CAD 60,000–65,000 / year — VERIFY at source",
    "tuition_min_local": 60000,
    "tuition_max_local": 65000,
    "tuition_currency": "CAD",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://future.utoronto.ca/apply/",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Humanities (various)"
      }
    ]
  },
  {
    "name": "National University of Singapore (NUS)",
    "area": "ah",
    "entry_requirements": "Admission to the Faculty of Arts & Social Sciences / College of Humanities and Sciences. Grades-focused; holistic components. Strong Class 12 / A-level / IB results.",
    "english_test": "IELTS 6.5–7.0 or TOEFL iBT 92–100",
    "tuition_intl": "≈ SGD 38,000–42,000 / year (before any tuition grant) — VERIFY at source",
    "tuition_min_local": 38000,
    "tuition_max_local": 42000,
    "tuition_currency": "SGD",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://www.nus.edu.sg/oam/",
    "ug_courses": [
      {
        "name": "English Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Global Studies"
      }
    ]
  },
  {
    "name": "Massachusetts Institute of Technology (MIT)",
    "area": "ah",
    "tuition_intl": "Total cost of attendance ≈ US$89,340 / year (tuition $64,310 + housing/food/fees); need-blind, meets full need for all incl. international; families under $200k income typically attend tuition-free — VERIFY at source",
    "tuition_min_local": 89000,
    "tuition_max_local": 89340,
    "tuition_currency": "USD",
    "tuition_includes_living": true,
    "duration": "4 years",
    "source_url": "https://sfs.mit.edu/undergraduate-students/the-cost-of-attendance/coa/"
  },
  {
    "name": "University of California, Berkeley",
    "area": "ah",
    "tuition_intl": "Total cost of attendance ≈ US$86,000–97,000 / year for international/nonresident undergrads (nonresident supplemental tuition ≈$39,270 + resident tuition + housing/personal); public university, most aid reserved for CA residents — VERIFY at source",
    "tuition_min_local": 86000,
    "tuition_max_local": 97000,
    "tuition_currency": "USD",
    "tuition_includes_living": true,
    "duration": "4 years",
    "source_url": "https://financialaid.berkeley.edu/how-aid-works/student-budgets-cost-of-attendance/"
  },
  {
    "name": "KU Leuven",
    "area": "ah",
    "tuition_intl": "≈ €9,500 / year tuition (non-EEA institutional fee, varies by programme) — VERIFY at source",
    "tuition_min_local": 9500,
    "tuition_max_local": 9500,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.kuleuven.be/english/education/student/fees"
  },
  {
    "name": "University of Vienna",
    "area": "ah",
    "tuition_intl": "≈ €1,500 / year (€726.72/semester tuition + student union fee for non-EU/EEA; some countries exempt) — VERIFY at source",
    "tuition_min_local": 1500,
    "tuition_max_local": 1500,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://studieren.univie.ac.at/en/tuition-fee/amount-tuition-fee/"
  },
  {
    "name": "University of Amsterdam",
    "area": "ah",
    "tuition_intl": "≈ €12,900 / year (non-EEA institutional fee, Faculty of Humanities, 2025–26) — VERIFY at source",
    "tuition_min_local": 12900,
    "tuition_max_local": 12900,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.uva.nl/en/education/fees-and-funding/tuition-fees/tuition-fees-2025-2026/tuition-fees-2025-2026.html"
  },
  {
    "name": "Delft University of Technology",
    "area": "ah",
    "tuition_intl": "≈ €17,310–19,906 / year (non-EU/EFTA institutional fee, 2025–27) — VERIFY at source",
    "tuition_min_local": 17310,
    "tuition_max_local": 19906,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.tudelft.nl/en/education/study-programme-orientation/practical-matters/tuition-fee-finances"
  },
  {
    "name": "Cornell University",
    "area": "ah",
    "tuition_intl": "Total cost of attendance ≈ US$96,268 / year (tuition $71,266 + room/board/books) — VERIFY at source",
    "tuition_min_local": 96000,
    "tuition_max_local": 96268,
    "tuition_currency": "USD",
    "tuition_includes_living": true,
    "duration": "4 years",
    "source_url": "https://bursar.cornell.edu/students-parents/tuition-rates-and-fees"
  },
  {
    "name": "Tsinghua University",
    "area": "ah",
    "tuition_intl": "≈ RMB 26,000–40,000 / year tuition (varies by programme, English-taught international undergrad tracks) — VERIFY at source, figure not confirmed on official fee page",
    "tuition_min_local": 26000,
    "tuition_max_local": 40000,
    "tuition_currency": "CNY",
    "tuition_includes_living": false,
    "duration": "4 years (5 years for architecture/sculpture)",
    "source_url": "https://www.tsinghua.edu.cn/en/Admissions/International_Students1/Undergraduate_Programs.htm"
  },
  {
    "name": "LMU Munich",
    "area": "ah",
    "tuition_intl": "≈ €300–400 / year (no tuition charged — Bavaria/Germany public university; semester contribution ~€150–200/semester only) — VERIFY at source",
    "tuition_min_local": 300,
    "tuition_max_local": 400,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years (varies by programme)",
    "source_url": "https://www.lmu.de/en/workspace-for-students/abc-study-guide/fees-and-tuition-fees/"
  },
  {
    "name": "Humboldt University of Berlin",
    "area": "ah",
    "tuition_intl": "≈ €710 / year (no tuition charged — German public university; €355/semester contribution only, covers transport + admin) — VERIFY at source",
    "tuition_min_local": 700,
    "tuition_max_local": 710,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.hu-berlin.de/en"
  },
  {
    "name": "Freie Universität Berlin",
    "area": "ah",
    "tuition_intl": "≈ €650–720 / year (no tuition charged — German public university; ~€326–359/semester contribution only) — VERIFY at source",
    "tuition_min_local": 650,
    "tuition_max_local": 720,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.fu-berlin.de/en/studium/studieren/studienorganisation/gebuehren/index.html"
  },
  {
    "name": "London School of Economics (LSE)",
    "area": "psy",
    "tuition_intl": "≈ £27,500–34,000 / year (overseas UG tuition, 2025–26) — VERIFY at source",
    "tuition_min_local": 27500,
    "tuition_max_local": 34000,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://info.lse.ac.uk/staff/divisions/Planning-Division/Table-of-Fees"
  },
  {
    "name": "The University of Melbourne",
    "area": "ah",
    "entry_requirements": "Bachelor of Arts (broad, choose majors later). Grades-focused; Class 12 / IB results. Some majors have prerequisites.",
    "english_test": "IELTS 6.5 (min 6.0 each) or TOEFL iBT 79",
    "tuition_intl": "≈ AUD 40,000–48,000 / year — VERIFY at source",
    "tuition_min_local": 40000,
    "tuition_max_local": 48000,
    "tuition_currency": "AUD",
    "tuition_includes_living": false,
    "duration": "3 years (BA); +2 for graduate professional entry model",
    "source_url": "https://study.unimelb.edu.au/",
    "ug_courses": [
      {
        "name": "Bachelor of Arts — English & Theatre Studies"
      },
      {
        "name": "Bachelor of Arts — History"
      },
      {
        "name": "Bachelor of Arts — Philosophy"
      },
      {
        "name": "Bachelor of Arts — Media and Communications"
      }
    ]
  }
,
  {
    "name": "University of California, Los Angeles (UCLA)",
    "area": "ah",
    "entry_requirements": "Apply via the UC application (College of Letters & Science; major chosen later). Holistic review of Class 11–12 grades, course rigour and personal insight essays; UCLA is test-blind (SAT/ACT not considered). International applicants are assessed on their home-country curriculum (CBSE/ISC/IB etc.). Admission is highly selective — VERIFY at source.",
    "english_test": "TOEFL, IELTS or Duolingo English Test — waived if secondary schooling was completed in English (per UCLA international guide)",
    "tuition_intl": "≈ US$ 70,500–82,500 / year TOTAL cost of attendance for non-residents (incl. housing & food; UCLA estimate ~$82k for 2025-26, third-party ~$70.5k) — VERIFY at source",
    "tuition_min_local": 70500,
    "tuition_max_local": 82500,
    "tuition_currency": "USD",
    "tuition_includes_living": true,
    "duration": "4 years",
    "source_url": "https://admission.ucla.edu/apply/international-applicants",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Linguistics"
      },
      {
        "name": "Comparative Literature"
      },
      {
        "name": "Classics"
      }
    ]
  },
  {
    "name": "University of Pennsylvania",
    "area": "ah",
    "entry_requirements": "Apply via Common App to the College of Arts & Sciences. SAT or ACT required for the 2025–26 cycle; holistic review of grades, essays, recommendations. Need-aware for international applicants — financial aid must be requested at the time of application and cannot be added later. VERIFY at source.",
    "english_test": "TOEFL, IELTS or Duolingo — required only if English is not your native language / primary language of instruction",
    "tuition_intl": "≈ US$ 90,000–95,000 / year total cost of attendance (tuition + housing + fees; approximate, not confirmed from the cost page) — VERIFY at source",
    "tuition_min_local": 90000,
    "tuition_max_local": 95000,
    "tuition_currency": "USD",
    "tuition_includes_living": true,
    "duration": "4 years",
    "source_url": "https://admissions.upenn.edu/applying/international-students",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Linguistics"
      },
      {
        "name": "Classical Studies"
      }
    ]
  },
  {
    "name": "Leiden University",
    "area": "ah",
    "entry_requirements": "English-taught humanities/social-science bachelors (e.g. English Language and Culture, International Studies). Indian Class 12 is typically accepted with strong results; some programmes ask for extra evidence or a motivation letter. Apply via Studielink; non-EU deadline 1 April (for 1 Sept start) — VERIFY programme-specific requirements.",
    "english_test": "IELTS 6.5 overall (min 6.0 per band) or TOEFL iBT 90",
    "tuition_intl": "€9,800 (Faculty of Humanities, non-EEA, 2025–26 per Leiden) to €13,800 (listed for English-taught BA elsewhere) / year — VERIFY with Leiden's fee calculator",
    "tuition_min_local": 9800,
    "tuition_max_local": 13800,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.universiteitleiden.nl/en/education/admission-and-application/bachelors/tuition-fee",
    "ug_courses": [
      {
        "name": "English Language and Culture"
      },
      {
        "name": "International Studies"
      },
      {
        "name": "History"
      },
      {
        "name": "Archaeology"
      }
    ]
  },
  {
    "name": "University of Michigan",
    "area": "ah",
    "entry_requirements": "Apply via Common App to the College of LSA (Literature, Science & the Arts). Test-optional; holistic review of grades, essays and recommendations. International students on a visa pay full cost and have very limited scholarship access. VERIFY at source.",
    "english_test": "TOEFL, IELTS or Duolingo — requirement depends on language of prior instruction; check the international admissions page",
    "tuition_intl": "US$ 63,962 tuition & fees (out-of-state, 2025–26); official total estimated cost of attendance ≈ US$ 88,646 for lower-division students — VERIFY at source",
    "tuition_min_local": 63962,
    "tuition_max_local": 63962,
    "tuition_currency": "USD",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://admissions.umich.edu/i-am/international-students",
    "ug_courses": [
      {
        "name": "English Language and Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Linguistics"
      },
      {
        "name": "Classical Studies"
      }
    ]
  },
  {
    "name": "PSL Research University Paris",
    "area": "ah",
    "entry_requirements": "Humanities entry is mainly via the CPES multidisciplinary undergraduate degree (3 years). Application route (Parcoursup vs Études en France / Campus France) depends on residence — confirm with PSL; admissions-cpes@psl.eu. CPES is not fully English-taught, so French proficiency may be required. VERIFY at source.",
    "english_test": "No CPES-specific score found; PSL generally expects B2/C1 English for English-taught tracks; French level may matter more — VERIFY",
    "tuition_intl": "≈ €170–300 / year (national public-university fee + ~€103 CVEC student contribution; older PSL figure €170 for 2022/23) — VERIFY at source",
    "tuition_min_local": 170,
    "tuition_max_local": 300,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years (CPES)",
    "source_url": "https://www.psl.eu/en/education/multidisciplinary-undergraduate-degree-cpes-0",
    "ug_courses": [
      {
        "name": "CPES — Multidisciplinary Undergraduate Degree",
        "url": "https://www.psl.eu/en/education/multidisciplinary-undergraduate-degree-cpes-0"
      }
    ]
  },
  {
    "name": "Sorbonne University",
    "area": "ah",
    "entry_requirements": "Licence (3-year) in Lettres/Humanities via Études en France (Campus France) for non-EU applicants; French at about B2 is typically required for Licence 1. Sorbonne has a fee-exemption policy for non-EU students (2025–26 partial; 2026–27 planned for all who meet criteria). Check Lettres faculty page — VERIFY.",
    "english_test": "Teaching is mostly in French — proof of French (DELF/DALF/TCF, ~B2) generally required; English not the main requirement",
    "tuition_intl": "≈ €178 / year (national Licence rate, applied under exemption) up to €2,770 / year (non-EU differentiated rate if not exempted) — VERIFY at source",
    "tuition_min_local": 178,
    "tuition_max_local": 2770,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years (Licence)",
    "source_url": "https://www.sorbonne-universite.fr/en/education/study-sorbonne-university/enrolment-procedures-and-tuition-fees",
    "ug_courses": [
      {
        "name": "Licence Lettres (French Literature)"
      },
      {
        "name": "Licence Histoire"
      },
      {
        "name": "Licence Philosophie"
      },
      {
        "name": "Licence Langues, Littératures et Civilisations Étrangères"
      }
    ]
  },
  {
    "name": "ETH Zurich",
    "area": "ah",
    "entry_requirements": "ETH is a science/engineering university — it has no humanities bachelor's degree (humanities/social-science courses are electives within GESS). Bachelor's teaching is in German; applicants with Indian certificates may need an entrance exam / bridging year — VERIFY at source. Included for completeness since it ranks in THE Arts & Humanities.",
    "english_test": "German C1 for bachelor's programmes (English for master's) — per aggregator sources, VERIFY at ETH",
    "tuition_intl": "CHF 2,190 / semester (≈ CHF 4,380 / year) for new bachelor's students with foreign entrance qualifications from autumn 2025 (up from CHF 730) — VERIFY at source",
    "tuition_min_local": 4380,
    "tuition_max_local": 4380,
    "tuition_currency": "CHF",
    "tuition_includes_living": false,
    "duration": "3 years (BSc)",
    "source_url": "https://ethz.ch/students/en/studies/financial/tuition-fees.html",
    "ug_courses": [
      {
        "name": "No humanities bachelor — GESS electives only",
        "url": "https://ethz.ch/en/studies/bachelor.html"
      }
    ]
  },
  {
    "name": "Sapienza University of Rome",
    "area": "ah",
    "entry_requirements": "Non-EU applicants need a secondary diploma after ≥12 years of schooling, must complete pre-selection / visa application on Universitaly (by 30 June) and, for English-taught programmes like Global Humanities, sit an admission test (English TOLC-E or SAT). VERIFY with the current call for applications.",
    "english_test": "At least B2 in English or Italian depending on the programme (Global Humanities uses TOLC-E / SAT)",
    "tuition_intl": "≈ €300–1,500 / year (set by Sapienza by income/ISEE; non-EU students have separate fee rules — maximum band possible) — VERIFY at source",
    "tuition_min_local": 300,
    "tuition_max_local": 1500,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.uniroma1.it/en/pagina/tuition-fees-and-benefits",
    "ug_courses": [
      {
        "name": "Global Humanities (English-taught)"
      },
      {
        "name": "Classics"
      },
      {
        "name": "Lettere (Italian Literature)"
      },
      {
        "name": "Filosofia"
      }
    ]
  },
  {
    "name": "Peking University",
    "area": "ah",
    "entry_requirements": "International undergraduate degrees are taught in Chinese (4–6 years); Chinese proficiency (HSK) required. Written test can be exempted using SAT, IB, A-Level or ACT results; admission interview and a self-introduction video are required. Tuition for 2025+ announced later — VERIFY on the PKU ISD site.",
    "english_test": "HSK (Chinese) required — programmes are Chinese-taught; no English-medium undergraduate humanities",
    "tuition_intl": "≈ CNY 26,000 / year for humanities (older figure ~2020; current fee to be confirmed) — VERIFY at source",
    "tuition_min_local": 26000,
    "tuition_max_local": 26000,
    "tuition_currency": "CNY",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://www.isd.pku.edu.cn/en/",
    "ug_courses": [
      {
        "name": "Chinese Language and Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Archaeology"
      }
    ]
  },
  {
    "name": "University of St Andrews",
    "area": "ah",
    "entry_requirements": "Scottish 4-year MA (Hons) in Arts; first two years broad, then specialise. Accepts Indian Class 12 qualifications (CBSE/ISC/state boards) — grade requirement varies by subject, see the India page. Apply via UCAS. VERIFY at source.",
    "english_test": "IELTS 6.5–7.0 overall (varies by programme) or equivalent — VERIFY",
    "tuition_intl": "£31,670 / year (Arts, overseas fee, 2025–26 per St Andrews India page) — VERIFY at source",
    "tuition_min_local": 31670,
    "tuition_max_local": 31670,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "4 years (MA Hons)",
    "source_url": "https://www.st-andrews.ac.uk/study/india",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Classics"
      },
      {
        "name": "Social Anthropology"
      },
      {
        "name": "International Relations"
      },
      {
        "name": "Art History"
      }
    ]
  },
  {
    "name": "University of Tübingen",
    "area": "ah",
    "entry_requirements": "Most humanities bachelors are taught in German. Non-EU applicants apply via uni-assist/Tübingen international office; Indian Class 12 alone may not give direct access (Studienkolleg / entrance assessment may be needed) — check the country-specific admission page. TestAS not required per the FAQ. VERIFY at source.",
    "english_test": "German proof for German-taught programmes (DSH-2 / TestDaF-equivalent, roughly B2–C1); English only for a few international programmes",
    "tuition_intl": "€1,500 / semester (≈ €3,000 / year) for non-EU students in Baden-Württemberg + ≈ €200 semester contribution — VERIFY at source",
    "tuition_min_local": 3000,
    "tuition_max_local": 3400,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years (6 semesters)",
    "source_url": "https://uni-tuebingen.de/en/international/study-in-tuebingen/degree-seeking-students/application-and-admission-of-international-students/undergraduate-courses/",
    "ug_courses": [
      {
        "name": "History (incl. TübAix binational History BA)"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "German Studies"
      },
      {
        "name": "Classical Studies"
      },
      {
        "name": "English Studies"
      }
    ]
  },
  {
    "name": "Heidelberg University",
    "area": "ah",
    "entry_requirements": "Non-EU applicants apply directly to Heidelberg for bachelor programmes; restricted subjects reserve only ~8–10% of places for internationals, many humanities (e.g. History main subject) have no admission restriction. Indian Class 12 may need an entrance assessment / Studienkolleg — VERIFY with Heidelberg's international applicant pages.",
    "english_test": "German proof: DSH-2 (Heidelberg's own page) or TestDaF 5×4 per DAAD — bachelor programmes are mostly in German",
    "tuition_intl": "€1,500 / semester (≈ €3,000 / year) for non-EU applicants with foreign qualifications + semester contribution — VERIFY at source",
    "tuition_min_local": 3000,
    "tuition_max_local": 3400,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years (6 semesters)",
    "source_url": "https://www.uni-heidelberg.de/en/study/management-of-studies/semester-fees/tuition-fees-for-international-students",
    "ug_courses": [
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "German Studies"
      },
      {
        "name": "Classical Studies"
      },
      {
        "name": "English Studies"
      }
    ]
  },
  {
    "name": "London School of Economics (LSE)",
    "area": "ah",
    "entry_requirements": "LSE has no pure arts bachelor — closest are social-science/humanities BSc/BA degrees (History, Philosophy, International Relations). Accepts CBSE/ISC Standard 12 as the A-level route (Applied Maths not accepted for Maths requirements); requirements vary by programme; no interviews. Apply via UCAS. VERIFY at source.",
    "english_test": "IELTS Academic about 7.0 overall (6.5 per component) per third-party source; 7.5 for Law — VERIFY on LSE's English requirements page",
    "tuition_intl": "≈ £30,000–36,000 / year (overseas, programme-tiered; fixed for the whole degree by entry year) — VERIFY against LSE's Table of Fees",
    "tuition_min_local": 30000,
    "tuition_max_local": 36000,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.lse.ac.uk/study-at-lse/international-students/india",
    "ug_courses": [
      {
        "name": "BA History"
      },
      {
        "name": "BSc International Relations"
      },
      {
        "name": "BSc Philosophy, Politics and Economics"
      },
      {
        "name": "BSc Philosophy, Logic and Scientific Method"
      }
    ]
  },
  {
    "name": "University of Bologna",
    "area": "ah",
    "entry_requirements": "Non-EU residents abroad must complete the pre-enrolment on Universitaly (study visa) by the annual deadline and meet seat quotas for non-EU applicants. English-taught humanities bachelors are limited — check programme calls. 12 years of schooling; some programmes have admission tests. VERIFY at source.",
    "english_test": "IELTS/TOEFL around B2 for English-taught programmes (often waived for English-medium schooling) — VERIFY",
    "tuition_intl": "≈ €1,000–4,000 / year depending on income bracket (ISEE-equivalent) — VERIFY on Bologna's Fees and exemptions page",
    "tuition_min_local": 1000,
    "tuition_max_local": 4000,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.unibo.it/tuitionfees",
    "ug_courses": [
      {
        "name": "International Studies"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "History"
      },
      {
        "name": "Lettere (Italian Literature)"
      }
    ]
  },
  {
    "name": "Duke University",
    "area": "ah",
    "entry_requirements": "Apply via Common App (Trinity College of Arts & Sciences). International applicants who indicate interest in financial aid are considered in a separate pool; those admitted with no aid interest cannot apply for aid in any later year. Holistic review. VERIFY at source.",
    "english_test": "TOEFL/IELTS/Duolingo for applicants whose primary language of instruction is not English — exact scores not confirmed, check Duke admissions",
    "tuition_intl": "US$ 70,265 tuition (2025–26); total cost of attendance ≈ US$ 92,000–99,000 — VERIFY at source",
    "tuition_min_local": 70265,
    "tuition_max_local": 70265,
    "tuition_currency": "USD",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://admissions.duke.edu/financial-support/",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Classical Studies"
      },
      {
        "name": "Literature"
      }
    ]
  },
  {
    "name": "University of Manchester",
    "area": "ah",
    "entry_requirements": "Indian CBSE/ISC Standard 12 is accepted for direct entry; grade expectations are high (aggregators cite ~80–95%, unconfirmed). Apply via UCAS; main intake September. Check India entry-requirements page for the specific BA. VERIFY at source.",
    "english_test": "IELTS Academic (arts/humanities typically ~6.5–7.0) or equivalent — India is not on the English-exemption list; VERIFY per course",
    "tuition_intl": "≈ £26,000–39,900 / year (aggregator range across UG; arts at the lower end) — VERIFY at source",
    "tuition_min_local": 26000,
    "tuition_max_local": 39900,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.manchester.ac.uk/study/international/country-specific-information/india/entry-requirements/",
    "ug_courses": [
      {
        "name": "English Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Politics and International Relations"
      },
      {
        "name": "Linguistics"
      }
    ]
  },
  {
    "name": "The University of Sydney",
    "area": "ah",
    "entry_requirements": "Bachelor of Arts (flexible, choose majors) — Indian Class 12 (CBSE/ISC/state) typically ~75–92% depending on programme (third-party figures). Applied via Sydney's international admissions. VERIFY at source.",
    "english_test": "IELTS 6.5 overall (TOEFL iBT 85 / PTE 64); aggregators say a waiver is possible for CBSE/ISC with strong English marks — unverified",
    "tuition_intl": "≈ AUD 43,500–51,700 / year (aggregator range; BA 3-yr total ≈ AUD 155,100) — VERIFY at source",
    "tuition_min_local": 43500,
    "tuition_max_local": 51700,
    "tuition_currency": "AUD",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.sydney.edu.au/study/international-students.html",
    "ug_courses": [
      {
        "name": "Bachelor of Arts — English"
      },
      {
        "name": "Bachelor of Arts — History"
      },
      {
        "name": "Bachelor of Arts — Philosophy"
      },
      {
        "name": "Bachelor of Arts — International and Comparative Literary Studies"
      }
    ]
  },
  {
    "name": "University of Texas at Austin",
    "area": "ah",
    "entry_requirements": "Apply via ApplyTexas/Common App to the College of Liberal Arts; international applicants need strong grades and test-aware review (SAT/ACT policy changes — check). Very limited aid for international undergraduates. VERIFY at source.",
    "english_test": "TOEFL/IELTS/Duolingo — waived if secondary schooling was in English; scores not confirmed",
    "tuition_intl": "US$ 42,554–51,106 tuition (non-resident, 2026–27); total cost of attendance ≈ US$ 64,204–72,916 — VERIFY at source",
    "tuition_min_local": 42554,
    "tuition_max_local": 51106,
    "tuition_currency": "USD",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://onestop.utexas.edu/managing-costs/cost-tuition-rates/cost-of-attendance/",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Linguistics"
      },
      {
        "name": "Classical Studies"
      }
    ]
  },
  {
    "name": "Lomonosov Moscow State University",
    "area": "ah",
    "entry_requirements": "Programmes are mainly in Russian; most international applicants take a Russian-language preparatory year first. Admission via Russian government quota (apply through Russian embassy / Rossotrudnichestvo) or as a fee-paying student — details not confirmed. VERIFY at source; consider current travel/visa and sanctions context.",
    "english_test": "Russian language proficiency required (preparatory faculty); English not the main requirement",
    "tuition_intl": "≈ RUB 449,960–539,070 / year (2025–26 faculty pages: Foreign Languages / Global Studies 539,070; Public Administration 449,960) — VERIFY at source",
    "tuition_min_local": 449960,
    "tuition_max_local": 539070,
    "tuition_currency": "RUB",
    "tuition_includes_living": false,
    "duration": "4 years (+1 preparatory year)",
    "source_url": "https://fgp.msu.ru/admission/eng",
    "ug_courses": [
      {
        "name": "Foreign Languages and Area Studies"
      },
      {
        "name": "Global Studies"
      },
      {
        "name": "Philology"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      }
    ]
  },
  {
    "name": "Aarhus University",
    "area": "ah",
    "entry_requirements": "Non-EU/EEA/Swiss applicants apply by 15 January; most bachelors need Danish, but a few humanities/social-science ones are English-taught (e.g. Cognitive Science). Application fee applies and is non-refundable. VERIFY at source.",
    "english_test": "English-taught programmes need documented English (older guide: TOEFL iBT 83–100; paper-based TOEFL ITP not accepted) — VERIFY current scores",
    "tuition_intl": "≈ €8,000–17,300 / year for non-EU/EEA/Swiss (sources conflict; Arts ≈ €8,000, Cognitive Science ≈ €9,200 in 2021–22) — VERIFY at source",
    "tuition_min_local": 8000,
    "tuition_max_local": 17300,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://bachelor.au.dk/en/admission/tuition-fees-and-application-fee",
    "ug_courses": [
      {
        "name": "Cognitive Science (English-taught)"
      }
    ]
  },
  {
    "name": "The University of Tokyo",
    "area": "ah",
    "entry_requirements": "Most undergraduate teaching is in Japanese (entry via Japanese-language route incl. EJU: Japanese as a Foreign Language, Japan & the World, Mathematics; exam in English or Japanese). The English-taught PEAK programme (Komaba) is the usual route for Indian applicants — check PEAK page for current requirements. VERIFY at source.",
    "english_test": "EJU (English or Japanese medium) + TOEFL/IELTS accepted as alternative route; Japanese proficiency needed for the standard route",
    "tuition_intl": "¥535,800 / year (UTokyo lists the same fee for international and Japanese students; a ¥642,960 figure also appears for newer enrolees) + one-off admission fee — VERIFY at source",
    "tuition_min_local": 535800,
    "tuition_max_local": 642960,
    "tuition_currency": "JPY",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://www.u-tokyo.ac.jp/en/prospective-students/tuition_fees.html",
    "ug_courses": [
      {
        "name": "PEAK — Japan in East Asia (English-taught, Komaba)"
      },
      {
        "name": "Letters (Faculty of Letters — Japanese-taught)"
      },
      {
        "name": "Arts and Sciences (College of Arts and Sciences — Komaba)"
      }
    ]
  },
  {
    "name": "Université Paris 1 Panthéon-Sorbonne",
    "area": "ah",
    "entry_requirements": "Most licences are in French (Études en France / Campus France for non-EU). The Economics Licence – International Track is the English-taught option. Fees: 2025–26 national rate; differentiated non-EU fee applied partially from 2026–27. VERIFY at source.",
    "english_test": "French proficiency (about B2) for French-taught licences; English test for the International Track — scores not confirmed",
    "tuition_intl": "≈ €178 / year (national Licence rate) up to €2,902 / year (non-EU differentiated rate, 2026–27; exemptions possible) — VERIFY at source",
    "tuition_min_local": 178,
    "tuition_max_local": 2902,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years (Licence)",
    "source_url": "https://international.pantheonsorbonne.fr/en/differentiated-tuition-fees",
    "ug_courses": [
      {
        "name": "Licence Histoire"
      },
      {
        "name": "Licence Philosophie"
      },
      {
        "name": "Licence Histoire de l'art et archéologie"
      },
      {
        "name": "Licence Economics — International Track (English)"
      }
    ]
  },
  {
    "name": "McGill University",
    "area": "ah",
    "entry_requirements": "Apply via McGill online application for the Faculty of Arts; Indian Class 12 (CBSE/ISC) accepted with strong results — check McGill's India country page for exact requirements. Guaranteed tuition model for students admitted from fall 2026. VERIFY at source.",
    "english_test": "TOEFL/IELTS typically required unless prior schooling in English — exact scores not confirmed",
    "tuition_intl": "≈ CAD 63,890 tuition (2025–26 international rate sheet; the Arts-specific rate was not confirmed) — VERIFY at McGill Student Accounts",
    "tuition_min_local": 63890,
    "tuition_max_local": 63890,
    "tuition_currency": "CAD",
    "tuition_includes_living": false,
    "duration": "4 years (120 credits for Class 12 entrants; 3 years only with advanced standing) — VERIFY",
    "source_url": "https://www.mcgill.ca/student-accounts/tuition-fees",
    "ug_courses": [
      {
        "name": "English Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Linguistics"
      },
      {
        "name": "Classics"
      }
    ]
  },
  {
    "name": "Durham University",
    "area": "ah",
    "entry_requirements": "Apply via UCAS. Indian CBSE/ISC Class 12 typically ~80–89%+ (aggregator figure, unconfirmed); no IELTS waiver based on Class 12 English per one source. VERIFY on Durham's India entry-requirements page.",
    "english_test": "IELTS 6.5 overall (6.0 per band) — typical undergraduate level (aggregator), VERIFY per course",
    "tuition_intl": "≈ £28,500–31,000 / year (2026/27 aggregator figure; BA Modern Languages & Cultures £28,500) — VERIFY at source",
    "tuition_min_local": 28500,
    "tuition_max_local": 31000,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://dur.ac.uk/study/undergraduate/fees-and-funding/tuition-fees/",
    "ug_courses": [
      {
        "name": "English Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Classics and Ancient History"
      },
      {
        "name": "Modern Languages and Cultures"
      }
    ]
  },
  {
    "name": "University of Notre Dame",
    "area": "ah",
    "entry_requirements": "Apply via Common App to the College of Arts & Letters (Notre Dame offers full-need aid to international students via its Pathways initiative; admissions-site wording on need-aware vs need-blind conflicts — confirm). Holistic review. VERIFY at source.",
    "english_test": "TOEFL/IELTS/Duolingo if English is not the primary language of instruction — scores not confirmed",
    "tuition_intl": "US$ 67,607 tuition & fees (2025–26 catalog avg.; 2026–27 ≈ $69,280); total cost of attendance ≈ US$ 86,045–91,986 — VERIFY at source",
    "tuition_min_local": 67607,
    "tuition_max_local": 69280,
    "tuition_currency": "USD",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://admissions.nd.edu/information-for/international-students/",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Theology"
      },
      {
        "name": "Classics"
      }
    ]
  },
  {
    "name": "University of British Columbia (UBC)",
    "area": "ah",
    "entry_requirements": "Apply via UBC's international application (Faculty of Arts, Vancouver); Indian Class 12 (CBSE/ISC/state) accepted with a high overall average plus English; personal profile essay. Multi-year fixed international tuition framework from 2025. VERIFY at source.",
    "english_test": "IELTS ~6.5 overall (6.0 per band) or TOEFL equivalent — not confirmed in this search; VERIFY",
    "tuition_intl": "CAD 49,548 tuition (Arts, 30 credits, Vancouver 2025/26 per UBC fee page; 2026/27 rate may be higher) — VERIFY at source",
    "tuition_min_local": 49548,
    "tuition_max_local": 49548,
    "tuition_currency": "CAD",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://students.ubc.ca/finances/tuition-fees/undergraduate-tuition-fees",
    "ug_courses": [
      {
        "name": "English Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Linguistics"
      },
      {
        "name": "Asian Studies"
      }
    ]
  },
  {
    "name": "Australian National University",
    "area": "ah",
    "entry_requirements": "Bachelor of Arts, flexible majors. Indian Class 12 accepted with a minimum ATAR-equivalent (~80 / IB 30 for internationals per aggregator); deadline for Feb 2027 start listed as 15 Dec 2026. VERIFY at ANU.",
    "english_test": "IELTS 6.5 overall (aggregator) — VERIFY",
    "tuition_intl": "≈ AUD 49,820–51,170 / year (aggregator listings for BA) — VERIFY at source",
    "tuition_min_local": 49820,
    "tuition_max_local": 51170,
    "tuition_currency": "AUD",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://programsandcourses.anu.edu.au/program/baart",
    "ug_courses": [
      {
        "name": "Bachelor of Arts — History"
      },
      {
        "name": "Bachelor of Arts — Philosophy"
      },
      {
        "name": "Bachelor of Arts — Asia-Pacific Studies"
      },
      {
        "name": "Bachelor of Arts — Linguistics"
      }
    ]
  },
  {
    "name": "Brown University",
    "area": "ah",
    "entry_requirements": "Apply via Common App; Brown is need-blind for international undergraduates from the Class of 2029 (fall 2025 entry) and meets 100% of demonstrated need — aid must be requested at application. Open Curriculum (no required courses). VERIFY at source.",
    "english_test": "TOEFL/IELTS/Duolingo if English is not the primary language of instruction — exact scores not confirmed",
    "tuition_intl": "≈ US$ 95,984 / year total cost of attendance (Brown aid example; year not confirmed) — VERIFY at source",
    "tuition_min_local": 95984,
    "tuition_max_local": 95984,
    "tuition_currency": "USD",
    "tuition_includes_living": true,
    "duration": "4 years",
    "source_url": "https://admission.brown.edu/international/financial-aid",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Comparative Literature"
      },
      {
        "name": "Classics"
      }
    ]
  },
  {
    "name": "University of Hong Kong (HKU)",
    "area": "ah",
    "entry_requirements": "Non-local applicants apply directly to HKU (Bachelor of Arts, broad entry). Indian Board Exam holders: see HKU's India admissions page and admissions-standards brochure; meeting the minimum does not guarantee admission. Fee not confirmed in this research. VERIFY at source.",
    "english_test": "IELTS/TOEFL — HKU-specific cut-offs not confirmed (check HKU India page)",
    "tuition_intl": "Non-local UG fee not confirmed (peer HK universities list ≈ HK$ 170,000–240,000 / year) — VERIFY at HKU fees page",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "HKD",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://admissions.hku.hk/India",
    "ug_courses": [
      {
        "name": "Bachelor of Arts (BA) — Faculty of Arts"
      }
    ]
  },
  {
    "name": "University of Groningen",
    "area": "ah",
    "entry_requirements": "Apply via Studielink + RUG; non-EU deadline 1 July (€100 non-refundable application fee). Country-specific Indian CISCE/CBSE requirements on the RUG admission page — check for your board. English-taught humanities: Liberal Arts & Sciences (University College Groningen) and others. VERIFY at source.",
    "english_test": "English-taught bachelors need a recognised test (IELTS/TOEFL) — bachelor-level minimum not confirmed in this search; VERIFY",
    "tuition_intl": "€13,500 / year (non-EU institutional fee 2025–26; €14,000 in 2026–27); University College Groningen (Liberal Arts) €17,200 — VERIFY at source",
    "tuition_min_local": 13500,
    "tuition_max_local": 17200,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.rug.nl/education/application-enrolment-tuition-fees/tuition-fee/bachelor?lang=en",
    "ug_courses": [
      {
        "name": "Liberal Arts & Sciences (University College Groningen)"
      }
    ]
  },
  {
    "name": "University of Helsinki",
    "area": "ah",
    "entry_requirements": "English-taught bachelors are limited to Liberal Arts and Sciences (humanities-closest) and Science; most humanities bachelors are in Finnish/Swedish. Two admission groups; non-EU/EEA applicants pay an application fee (since Jan 2025). Check grade thresholds and required documents on the programme admissions page. VERIFY at source.",
    "english_test": "Proof of English required (IELTS/TOEFL or equivalent) — exact scores not confirmed in this search",
    "tuition_intl": "€13,000 / year for non-EU/EEA (Liberal Arts & Sciences; university sets tiers of €13,000 / €15,000 / €18,000, reviewed annually) — VERIFY at source",
    "tuition_min_local": 13000,
    "tuition_max_local": 13000,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.helsinki.fi/en/degree-programmes/liberal-arts-and-sciences-bachelors-programme/admissions",
    "ug_courses": [
      {
        "name": "Liberal Arts and Sciences (English-taught)"
      }
    ]
  },
  {
    "name": "Complutense University of Madrid",
    "area": "ah",
    "entry_requirements": "Grado teaching is in Spanish. International applicants follow UCM's international-student admission procedure (early-admission call; Spanish recognition of the Indian Class 12 credential, e.g. via UNEDasiss) — details not confirmed, check the convocatoria. VERIFY at source.",
    "english_test": "Spanish proficiency (about B2, DELE/SIELE) for Spanish-taught degrees; English not the main requirement",
    "tuition_intl": "≈ €1,500–2,030 / year (Comunidad de Madrid public price, secondary source; non-resident non-EU students may pay higher) — VERIFY at ucm.es",
    "tuition_min_local": 1500,
    "tuition_max_local": 2030,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "4 years (Grado)",
    "source_url": "https://www.ucm.es/informacion/tuition-fees-precios-publicos",
    "ug_courses": [
      {
        "name": "Grado en Filología Hispánica"
      },
      {
        "name": "Grado en Historia"
      },
      {
        "name": "Grado en Filosofía"
      },
      {
        "name": "Grado en Estudios Ingleses"
      }
    ]
  },
  {
    "name": "Johns Hopkins University",
    "area": "ah",
    "entry_requirements": "Apply via Common App/Coalition to the Krieger School of Arts & Sciences. Holistic review; international students who apply for aid at the time of admission can qualify for Hopkins' Tuition Promise (free tuition up to $200k family income). Need-blind status for internationals not confirmed. VERIFY at source.",
    "english_test": "TOEFL/IELTS/Duolingo for non-native English — exact scores not confirmed",
    "tuition_intl": "US$ 66,670 tuition (KSAS, 2025–26); total cost of attendance ≈ US$ 92,000 — VERIFY at source",
    "tuition_min_local": 66670,
    "tuition_max_local": 66670,
    "tuition_currency": "USD",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://www.jhu.edu/admissions/tuition/",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Classics"
      },
      {
        "name": "Comparative Thought and Literature"
      }
    ]
  },
  {
    "name": "University of Glasgow",
    "area": "ah",
    "entry_requirements": "Scottish 4-year MA (Hons) in Arts. Indian CBSE/ISC Class 12 accepted (grade line cut off in research — see the programme page, e.g. History of Art). Apply via UCAS. 2026/27 international fee table values were not retrieved. VERIFY at source.",
    "english_test": "Minimum English language level for non-English-speaking countries — IELTS score not confirmed; check the programme page",
    "tuition_intl": "International UG fee not confirmed in this research — see Glasgow's 2026/27 fee table",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "4 years (MA Hons)",
    "source_url": "https://www.gla.ac.uk/undergraduate/fees/eufees",
    "ug_courses": [
      {
        "name": "English Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "History of Art"
      },
      {
        "name": "Liberal Arts"
      }
    ]
  },
  {
    "name": "Lancaster University",
    "area": "ah",
    "entry_requirements": "Apply via UCAS. Indian applicants are considered automatically for the India Scholarship (£3,000/yr). Aggregator cites IELTS 6.5 for UG; entry grades by programme — check Lancaster's India page. VERIFY at source.",
    "english_test": "IELTS 6.5 overall (aggregator) or equivalent — VERIFY",
    "tuition_intl": "from ≈ £23,750 / year for arts & humanities (aggregator; Lancaster UG range £24,475–47,120 for 2026–27 listed elsewhere) — VERIFY at source",
    "tuition_min_local": 23750,
    "tuition_max_local": 24475,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.lancaster.ac.uk/study/fees-and-funding/",
    "ug_courses": [
      {
        "name": "English Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Linguistics"
      },
      {
        "name": "Politics and International Relations"
      }
    ]
  },
  {
    "name": "University of York",
    "area": "ah",
    "entry_requirements": "Apply via UCAS. Indian CBSE/CISCE Standard XII: minimum 75–85% overall (best four subjects, official York India page); some state boards accepted with ≥75% in English. Some Band B subjects (e.g. English) may ask for higher IELTS. VERIFY at source.",
    "english_test": "IELTS 6.5–7.0 depending on course (aggregator: 7.0 overall, 6.5 each for Band B like English/Education) — VERIFY",
    "tuition_intl": "Humanities international fee not confirmed (STEM listed at ≈ £32,350 by aggregator) — see York's UG fees page",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.york.ac.uk/study/international/your-country/india/",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Politics"
      },
      {
        "name": "Linguistics"
      }
    ]
  },
  {
    "name": "University of Copenhagen",
    "area": "ah",
    "entry_requirements": "All bachelor's programmes are taught in Danish and require high-level Danish; non-EU applicants with non-Nordic qualifications apply via quota 2. English-taught humanities options are mainly at master's level. Tuition for non-EU bachelor's not confirmed. Included for completeness. VERIFY at source.",
    "english_test": "Danish at the highest level (Danish A) for bachelor's programmes; English for master's",
    "tuition_intl": "Bachelor's tuition for non-EU not confirmed (an English master's lists €10,000/yr + DKK 750 application fee)",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "DKK",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.ku.dk/studies/admission/bachelor/non-eu-eea-and-non-nordic-countries",
    "ug_courses": [
      {
        "name": "Bachelor programmes (Danish-taught): Philosophy, History, Linguistics, Literature"
      }
    ]
  },
  {
    "name": "University of Leeds",
    "area": "ah",
    "entry_requirements": "Apply via UCAS. India-specific entry requirements and the international fee table were not retrieved. International Excellence and Regional Scholarships exist for 2026 starters. Foundation-year route available (£25,500 for Arts & Social Sciences). VERIFY at source.",
    "english_test": "IELTS score not confirmed — see Leeds' English language requirements page",
    "tuition_intl": "International UG fee for arts/humanities not confirmed — see Leeds' international fees page",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.leeds.ac.uk/international-fees-costs",
    "ug_courses": [
      {
        "name": "English Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Linguistics"
      }
    ]
  },
  {
    "name": "University of Oslo",
    "area": "ah",
    "entry_requirements": "UiO has one English-taught bachelor's (not confirmed to be humanities); most humanities bachelors are in Norwegian. Non-EU/EEA students are generally charged application and tuition fees per UiO. Check UiO's admission pages for Indian qualifications. VERIFY at source.",
    "english_test": "Most international applicants need an English test (third-party: IELTS ~5.0 for bachelor's, unverified); Norwegian for Norwegian-taught programmes",
    "tuition_intl": "Non-EU tuition not confirmed (unverified third-party range NOK 110,000–180,000/yr; semester fee ~NOK 550) — VERIFY at uio.no",
    "tuition_min_local": 110000,
    "tuition_max_local": 180000,
    "tuition_currency": "NOK",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.uio.no/english/studies/admission/index.html",
    "ug_courses": [
      {
        "name": "Philosophy"
      },
      {
        "name": "History"
      },
      {
        "name": "Literature Studies"
      },
      {
        "name": "Linguistics"
      }
    ]
  },
  {
    "name": "Chinese University of Hong Kong (CUHK)",
    "area": "ah",
    "entry_requirements": "Non-JUPAS admission for Indian Class 12 / international qualifications via CUHK's international admissions team; Faculty of Arts programmes. Admission thresholds not confirmed in this research. VERIFY at source.",
    "english_test": "IELTS/TOEFL — CUHK cut-offs not confirmed (check admissions FAQ)",
    "tuition_intl": "HK$ 178,000 (2025–26 intake), HK$ 214,000 (2026–27), HK$ 230,000 (2027–28) per year for non-local undergraduates — per CUHK fee pages",
    "tuition_min_local": 214000,
    "tuition_max_local": 230000,
    "tuition_currency": "HKD",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://admission.cuhk.edu.hk/fees-financing-your-studies/fees/",
    "ug_courses": [
      {
        "name": "Faculty of Arts — Chinese Language & Literature, English, History, Philosophy, Translation"
      }
    ]
  },
  {
    "name": "Ghent University",
    "area": "ah",
    "entry_requirements": "Almost all bachelors are in Dutch (only about one English-taught BA per Ghent's fact sheet); Dutch proficiency (e.g. NT2) usually required; Indian qualifications need a Flemish equivalence statement (NARIC-Vlaanderen) — consultancy claims, unverified. Included for completeness; English-taught options are very limited. VERIFY at ugent.be.",
    "english_test": "Dutch required for Dutch-taught bachelors; IELTS 6.5 (no band below 6.0) cited for English-taught programmes (unverified)",
    "tuition_intl": "≈ €4,175–5,613 / year for non-EEA bachelor students at Flemish universities (comparison source; Ghent page not retrieved) — VERIFY at source",
    "tuition_min_local": 4175,
    "tuition_max_local": 5613,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.ugent.be/globalcampus/en/study/fees.htm",
    "ug_courses": [
      {
        "name": "Bachelor programmes (Dutch-taught): History, Philosophy, Linguistics & Literature"
      }
    ]
  },
  {
    "name": "Universitat Autònoma de Barcelona",
    "area": "ah",
    "entry_requirements": "Grau programmes are mainly taught in Catalan/Spanish with some English options. Non-EU fees follow tariffs approved annually by UAB's Board of Trustees (use UAB's enrolment price simulator). Spanish recognition of Indian Class 12 is needed (UNEDasiss) — not confirmed. VERIFY at source.",
    "english_test": "Spanish/Catalan proficiency for most degrees; English test for English-taught options — scores not confirmed",
    "tuition_intl": "Non-EU undergraduate fee not confirmed — use UAB's price simulator",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "4 years (Grau)",
    "source_url": "https://www.uab.cat/web/study/ba-degrees/enrolment/surcharges-1345749159661.html",
    "ug_courses": [
      {
        "name": "Grau en Filosofia"
      },
      {
        "name": "Grau en Història"
      },
      {
        "name": "Grau en Estudis Anglesos"
      },
      {
        "name": "Grau en Llengua i Literatura Espanyoles"
      }
    ]
  },
  {
    "name": "Politecnico di Milano",
    "area": "ah",
    "entry_requirements": "Relevant here are the Design and Architecture bachelors (English- and Italian-taught). Admission requires an entrance test (TOL 'Online Test', minimum 30/100 for Engineering — check the Design/Architecture call) and language proficiency; €35 registration fee. Non-EU residents abroad pay the highest income-bracket fee. VERIFY at source.",
    "english_test": "English around B2 for English-taught programmes; Italian for Italian-taught — exact requirement per programme call",
    "tuition_intl": "≈ €4,000 / year (top income bracket automatically applied to non-EU students abroad; Polimi range €900–4,000) — VERIFY at source",
    "tuition_min_local": 4000,
    "tuition_max_local": 4000,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.polimi.it/en/futuri-studenti/fees/laurea-and-laurea-magistrale",
    "ug_courses": [
      {
        "name": "Design (Product, Communication, Fashion, Interior)"
      },
      {
        "name": "Architecture"
      }
    ]
  },
  {
    "name": "University of Sheffield",
    "area": "ah",
    "entry_requirements": "Apply via UCAS. Indian entry requirements by course on Sheffield's India page (not retrieved). Fees are fixed for the whole course. VERIFY at source.",
    "english_test": "IELTS score not confirmed — see course page",
    "tuition_intl": "£25,000–32,100 (2026/27) and £27,650–34,670 (2027/28) per year across overseas UG (excl. Medicine/Dentistry; arts presumably the lower band) — VERIFY at source",
    "tuition_min_local": 27650,
    "tuition_max_local": 34670,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.sheffield.ac.uk/registration/tuitionfees/undergraduate_overseas_students",
    "ug_courses": [
      {
        "name": "English Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Linguistics"
      },
      {
        "name": "Journalism Studies"
      }
    ]
  },
  {
    "name": "Lund University",
    "area": "ah",
    "entry_requirements": "Apply via universityadmissions.se (main round mid-Oct to mid-Jan). Few English-taught humanities bachelors; fees vary by programme. At bachelor's level the Global Scholarship covers only Development Studies, Mathematics, Physics and Physical Geography. VERIFY at source.",
    "english_test": "English Language Requirement (IELTS 6.5 / TOEFL 90 typical) — confirm per programme",
    "tuition_intl": "Humanities bachelor fee not confirmed (physics ≈ SEK 185,000 / year; a music bachelor SEK 585,000 total) — see the programme page",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "SEK",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.lunduniversity.lu.se/study/admission-degree-studies/applying-studies-when-apply/tuition-fees",
    "ug_courses": [
      {
        "name": "Bachelor's programmes in Humanities & Theology (check English-taught options)"
      }
    ]
  },
  {
    "name": "University of Warwick",
    "area": "ah",
    "entry_requirements": "Apply via UCAS. A levels, IB, CBSE and ISC accepted; state-board Class XII assessed case by case (Warwick country sheet for India). Humanities and most social sciences are in fee Band 1. VERIFY at source.",
    "english_test": "IELTS requirement not retrieved — see warwick.ac.uk/studyindia",
    "tuition_intl": "£27,870 / year (Band 1: Humanities and most social sciences, 2026/27) — per Warwick overseas fees page; VERIFY 2027 rate",
    "tuition_min_local": 27870,
    "tuition_max_local": 27870,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://warwick.ac.uk/services/finance/studentfinance/fees/overseasfees/",
    "ug_courses": [
      {
        "name": "English Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Classics"
      },
      {
        "name": "Theatre and Performance Studies"
      }
    ]
  },
  {
    "name": "University of Bristol",
    "area": "ah",
    "entry_requirements": "Apply via UCAS. Overseas fee depends on the course; table values were not retrieved. India/CBSE entry grades and IELTS are on the course pages. Foundation route (IFP) costs £26,900 for Arts, Law & Social Sciences (2026/27). VERIFY at source.",
    "english_test": "IELTS score not confirmed — check course page",
    "tuition_intl": "Overseas UG arts fee not confirmed — see Bristol's overseas undergraduate fee page for your entry year",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.bristol.ac.uk/students/support/finances/tuition-fees/ug/overseas/",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Classics and Ancient History"
      },
      {
        "name": "Theology"
      }
    ]
  },
  {
    "name": "University of California, Santa Barbara",
    "area": "ah",
    "entry_requirements": "Apply via the UC application (College of Letters & Science); UC system is test-blind. International applicants are assessed on their home curriculum. Highly selective. VERIFY in the UCSB International Admission Guide.",
    "english_test": "TOEFL/IELTS/Duolingo unless secondary schooling was in English — scores not confirmed",
    "tuition_intl": "≈ US$ 54,643 tuition + fees + nonresident supplemental tuition (2025–26); full non-resident budget ≈ US$ 77,658 — VERIFY at source",
    "tuition_min_local": 54643,
    "tuition_max_local": 54643,
    "tuition_currency": "USD",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://admissions.sa.ucsb.edu/international",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Linguistics"
      },
      {
        "name": "Comparative Literature"
      }
    ]
  },
  {
    "name": "University of North Carolina at Chapel Hill",
    "area": "ah",
    "entry_requirements": "Apply via Common App to the College of Arts & Sciences. International applicants must show funds for the full cost for the entire term; very limited institutional aid for internationals. VERIFY at admissions.unc.edu.",
    "english_test": "TOEFL/IELTS/Duolingo for non-native speakers — scores not confirmed",
    "tuition_intl": "≈ US$ 43,152 tuition (out-of-state, 2025–26); UNC's own estimate of total cost for non-residents was 'just over $60,000' for Fall 2024 — VERIFY at source",
    "tuition_min_local": 43152,
    "tuition_max_local": 43152,
    "tuition_currency": "USD",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://admissions.unc.edu/international-students/",
    "ug_courses": [
      {
        "name": "English and Comparative Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Linguistics"
      },
      {
        "name": "Classics"
      }
    ]
  },
  {
    "name": "University of Washington",
    "area": "ah",
    "entry_requirements": "Apply via the UW application / Common App (College of Arts & Sciences); UW states it provides no financial aid or scholarships to undergraduate international students — plan to cover all expenses. VERIFY at admit.washington.edu.",
    "english_test": "TOEFL/IELTS/Duolingo — minimums and waivers not confirmed in this research",
    "tuition_intl": "≈ US$ 43,494 non-resident tuition (Seattle, 2025–26; fragment, verify); non-resident annual total ≈ US$ 67,423 — VERIFY at source",
    "tuition_min_local": 43494,
    "tuition_max_local": 43494,
    "tuition_currency": "USD",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://www.washington.edu/opb/tuition-fees/estimated-annual-cost-of-attendance-for-first-year-undergraduates",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Linguistics"
      },
      {
        "name": "Comparative Literature"
      }
    ]
  },
  {
    "name": "The Hong Kong Polytechnic University",
    "area": "ah",
    "entry_requirements": "Non-JUPAS admission for Indian/international qualifications; applications for the 2026/27 round ran to 15 May 2026 (early round 19 Nov 2025). Faculty of Humanities programme requirements and Indian Class 12 cut-offs were not retrieved. VERIFY on PolyU's admissions pages.",
    "english_test": "IELTS/TOEFL — exact scores not confirmed",
    "tuition_intl": "HK$ 200,000 / year for non-local undergraduates (PolyU fees page; year not stated — verify 2026/27 or later)",
    "tuition_min_local": 200000,
    "tuition_max_local": 200000,
    "tuition_currency": "HKD",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://www.polyu.edu.hk/study/ug/fees-and-scholarships/fees",
    "ug_courses": [
      {
        "name": "Faculty of Humanities — English, Chinese, Translation, Applied Language Studies"
      }
    ]
  },
  {
    "name": "University of Hamburg",
    "area": "ah",
    "entry_requirements": "No tuition fees — only a semester contribution (amount not confirmed). Non-EU applicants usually apply via uni-assist (application fee ~€75, unverified); selection by bonus-points system. Most bachelors are in German; Indian Class 12 may require Studienkolleg / entrance assessment — check uni-assist country list. VERIFY at source.",
    "english_test": "German C1 (TestDaF 4×4 / DSH-2 / Goethe C1) for German-taught programmes (aggregator, VERIFY)",
    "tuition_intl": "€0 tuition — University of Hamburg abolished tuition fees in 2012; only a semester contribution applies (amount not confirmed) — VERIFY at source",
    "tuition_min_local": 0,
    "tuition_max_local": 0,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years (6 semesters)",
    "source_url": "https://www.uni-hamburg.de/en/campuscenter/bewerbung/international/studium-mit-abschluss.html",
    "ug_courses": [
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "German Studies"
      },
      {
        "name": "Asian-African Studies"
      },
      {
        "name": "English Studies"
      }
    ]
  },
  {
    "name": "UCLouvain",
    "area": "ah",
    "entry_requirements": "Humanities bachelors are taught in French (some English options); French proficiency required. Non-EU students not 'assimilated to Belgians' pay higher fees, a €200 application fee (deducted if enrolled) and need a Belgian equivalence of the Indian Class 12. Fee reform adopted June 2026 — check the 2026–27 circular. VERIFY at source.",
    "english_test": "French (about B2) for French-taught programmes; English test for English-taught options",
    "tuition_intl": "€835 standard fee; non-EU not assimilated: ≈ €2,505 (continuing, up to 2026–27) or €5,010 (if interrupting/changing course) + €200 application fee — VERIFY at source",
    "tuition_min_local": 835,
    "tuition_max_local": 5010,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://uclouvain.be/en/node/90239",
    "ug_courses": [
      {
        "name": "Bachelier en Langues et Lettres"
      },
      {
        "name": "Bachelier en Histoire"
      },
      {
        "name": "Bachelier en Philosophie"
      }
    ]
  },
  {
    "name": "Monash University",
    "area": "ah",
    "entry_requirements": "Bachelor of Arts (multiple majors). Requires Australian Year 12 equivalent with the required academic entry score; Indian Class 12 specifics not confirmed. Intakes Feb/March. VERIFY at monash.edu.",
    "english_test": "IELTS 6.5 overall (min 6.0 per skill); varies by course",
    "tuition_intl": "≈ AUD 41,600–55,500 / year (aggregator figures for BA/Arts; one listing A$47,340 for 2027) — VERIFY at source",
    "tuition_min_local": 41600,
    "tuition_max_local": 55500,
    "tuition_currency": "AUD",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.monash.edu/study/courses/find-a-course/arts-a2000",
    "ug_courses": [
      {
        "name": "Bachelor of Arts — Global Asia"
      },
      {
        "name": "Bachelor of Arts — Literary Studies"
      },
      {
        "name": "Bachelor of Arts — History"
      },
      {
        "name": "Bachelor of Arts — Philosophy"
      }
    ]
  },
  {
    "name": "University of Pittsburgh",
    "area": "ah",
    "entry_requirements": "Apply via Common App/Pitt application (Dietrich School of Arts & Sciences). International scholarship consideration requires applying by 1 February. English Language Institute placement test is required after arrival regardless of scores. VERIFY at admissions.pitt.edu.",
    "english_test": "TOEFL/IELTS/Duolingo (waivers possible) + on-campus ELI placement test",
    "tuition_intl": "≈ US$ 41,662–47,502 tuition & fees (out-of-state; Dietrich page ~$41,662 for two terms, Business school handout $47,502); international students pay out-of-state; $500/term international services fee — VERIFY at tuition.pitt.edu",
    "tuition_min_local": 41662,
    "tuition_max_local": 47502,
    "tuition_currency": "USD",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://www.tuition.pitt.edu/undergraduate/Pittsburgh",
    "ug_courses": [
      {
        "name": "English Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Linguistics"
      },
      {
        "name": "Classics"
      }
    ]
  },
  {
    "name": "UNAM",
    "area": "ah",
    "entry_requirements": "Spanish-taught. Full-degree (licenciatura) admission for foreign applicants runs through UNAM's admission office (DGAE) — details not retrieved; the sources found cover exchange/visiting students only. Spanish certificate at B2 minimum for non-native speakers. VERIFY at unaminternacional.unam.mx.",
    "english_test": "Spanish B2 (international certificate) — English not the language of instruction",
    "tuition_intl": "Degree-student fee for foreign applicants not confirmed (visiting students without agreements: ≈ US$ 250 + US$ 275 per subject, 2023–24 fact sheet)",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "MXN",
    "tuition_includes_living": false,
    "duration": "4 years (licenciatura)",
    "source_url": "https://www.unam.mx",
    "ug_courses": [
      {
        "name": "Letras Modernas / Hispánicas (Facultad de Filosofía y Letras)"
      },
      {
        "name": "Historia"
      },
      {
        "name": "Filosofía"
      }
    ]
  },
  {
    "name": "Universidad de Buenos Aires (UBA)",
    "area": "ah",
    "entry_requirements": "Spanish-taught. Foreign applicants enter through the CBC (first-year course) with no admission exam. From Decree 366/2025 tuition-free undergraduate study applies only to citizens and permanent residents, so rules for other foreigners may have changed — confirm with Filosofía y Letras' international office. VERIFY at source.",
    "english_test": "Spanish proficiency (B2 for exchange fact sheet; degree requirement may differ)",
    "tuition_intl": "Filosofía y Letras charges no tuition but an administrative fee per term for international students (amount communicated on acceptance); post-2025 non-resident rules unconfirmed",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "ARS",
    "tuition_includes_living": false,
    "duration": "5 years (typical licenciatura)",
    "source_url": "https://uba.ar/estudiantesextranjeros",
    "ug_courses": [
      {
        "name": "Letras"
      },
      {
        "name": "Historia"
      },
      {
        "name": "Filosofía"
      },
      {
        "name": "Artes"
      }
    ]
  },
  {
    "name": "Pontificia Universidad Católica de Chile",
    "area": "ah",
    "entry_requirements": "Spanish-taught. First-year applicants with a foreign school diploma apply via the national PAES process (DEMRE); academic year starts in March; aggregator lists a 7 Jan 2027 deadline. Foreign degrees used for admission must be ≥5 years per the engineering faculty FAQ — check whether this applies to Letras. VERIFY at source.",
    "english_test": "Strong Spanish (B2 for exchange) — English not the language of instruction",
    "tuition_intl": "≈ CLP 7,550,000 / year (aggregator, 2026 amount; 2027 unpublished) — VERIFY at source",
    "tuition_min_local": 7550000,
    "tuition_max_local": 7550000,
    "tuition_currency": "CLP",
    "tuition_includes_living": false,
    "duration": "4–5 years",
    "source_url": "https://www.uc.cl/en",
    "ug_courses": [
      {
        "name": "Literatura"
      },
      {
        "name": "Historia"
      },
      {
        "name": "Filosofía"
      }
    ]
  },
  {
    "name": "Nanyang Technological University (NTU)",
    "area": "ah",
    "entry_requirements": "Indian applicants apply for the College of Humanities, Arts & Social Sciences; fixed tuition rate for the duration of the degree. International students normally take the MOE Tuition Grant, which requires working for a Singapore entity for 3 years after graduation. Programme-specific cut-offs not retrieved. VERIFY at ntu.edu.sg.",
    "english_test": "IELTS/TOEFL — scores not confirmed",
    "tuition_intl": "Fee table not retrieved (grant-subsidised vs non-subsidised rates; quoted amounts include 9% GST for internationals) — see NTU's tuition page",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "SGD",
    "tuition_includes_living": false,
    "duration": "4 years (3 for some)",
    "source_url": "https://www.ntu.edu.sg/admissions/undergraduate/fees-and-funding/tuition-fees",
    "ug_courses": [
      {
        "name": "English Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Linguistics and Multilingual Studies"
      },
      {
        "name": "Philosophy"
      }
    ]
  },
  {
    "name": "University of Auckland",
    "area": "ah",
    "entry_requirements": "Bachelor of Arts. Indian Class 12 applicants must submit an English test; class percentage thresholds not confirmed. Applications for the International School Leaver Scholarship opened 9 Sep and closed 21 Oct 2026. VERIFY at auckland.ac.nz.",
    "english_test": "IELTS 6.0 overall (no band below 5.5) per aggregator — VERIFY on official page",
    "tuition_intl": "≈ NZD 32,000–47,000 / year (converted from INR 17–25 lakh consultancy figure; not official) — VERIFY at source",
    "tuition_min_local": 32000,
    "tuition_max_local": 47000,
    "tuition_currency": "NZD",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.auckland.ac.nz/en/study/international-students.html",
    "ug_courses": [
      {
        "name": "Bachelor of Arts — English"
      },
      {
        "name": "Bachelor of Arts — History"
      },
      {
        "name": "Bachelor of Arts — Philosophy"
      },
      {
        "name": "Bachelor of Arts — Asian Studies"
      }
    ]
  },
  {
    "name": "Fudan University",
    "area": "ah",
    "entry_requirements": "Humanities degrees are Chinese-taught — HSK required; no English-taught humanities bachelor found. The English-taught International Economics programme lists RMB 100,000/year (from the 2027 intake) + RMB 800 application fee; interviews apply for some English programmes. Chinese-taught 2026 tuition 'announced on enrollment'. VERIFY at iso.fudan.edu.cn.",
    "english_test": "HSK (Chinese) for Chinese-taught degree programmes; English only for specific English-taught programmes",
    "tuition_intl": "Humanities fee not confirmed (English-taught International Economics ≈ RMB 100,000 / year from 2027 for comparison) — VERIFY at source",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "CNY",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://iso.fudan.edu.cn/",
    "ug_courses": [
      {
        "name": "Chinese Language and Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      }
    ]
  },
  {
    "name": "Trinity College Dublin",
    "area": "ah",
    "entry_requirements": "Apply via TCD's non-EU route / CAO. TCD's official non-EU admissions guide sets subject-level Class 12 requirements (aggregator cites 80%+ for STEM/business/law; arts not stated). India Undergraduate Scholarships available. VERIFY at tcd.ie.",
    "english_test": "IELTS 6.5 typical (aggregator, STEM/business/law) — arts requirement not confirmed",
    "tuition_intl": "≈ €21,570–29,570 / year non-EU undergraduate (2026/27 aggregator range; no arts programme listed) — VERIFY at TCD fee schedule",
    "tuition_min_local": 21570,
    "tuition_max_local": 29570,
    "tuition_currency": "EUR",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://www.tcd.ie/study/country/india",
    "ug_courses": [
      {
        "name": "English Studies"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Classics"
      },
      {
        "name": "Ancient and Medieval History and Culture"
      }
    ]
  },
  {
    "name": "Kyoto University",
    "area": "ah",
    "entry_requirements": "Kyoto iUP (International Undergraduate Programme) = 6-month preparatory course + 4-year degree; open to international applicants, with faculty availability to confirm (Letters not confirmed). Regular undergraduates starting 2026–27 cannot get the general tuition exemption (only admission-fee deferment). VERIFY at iup.kyoto-u.ac.jp.",
    "english_test": "Programme-specific (iUP uses English + Japanese preparatory courses); Japanese for regular Japanese-taught route",
    "tuition_intl": "Likely the national-university standard ≈ ¥535,800 / year (not confirmed on Kyoto's page) — VERIFY at source",
    "tuition_min_local": 535800,
    "tuition_max_local": 535800,
    "tuition_currency": "JPY",
    "tuition_includes_living": false,
    "duration": "4 years (+ 6-month iUP preparatory)",
    "source_url": "https://www.iup.kyoto-u.ac.jp/",
    "ug_courses": [
      {
        "name": "Faculty of Letters (Japanese-taught)"
      },
      {
        "name": "Kyoto iUP (English-supported preparatory + degree route)"
      }
    ]
  },
  {
    "name": "Seoul National University",
    "area": "ah",
    "entry_requirements": "Undergraduate humanities are largely Korean-taught; international applicants apply via the international undergraduate admission route; English-taught course availability is decided by each college. Current fees and language thresholds not retrieved. VERIFY at admission.snu.ac.kr.",
    "english_test": "Korean (TOPIK) for Korean-taught programmes; English only where offered — thresholds not confirmed",
    "tuition_intl": "Current undergraduate fee not retrieved — see SNU international undergraduate guide",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "KRW",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://admission.snu.ac.kr/",
    "ug_courses": [
      {
        "name": "College of Humanities — Korean, English, History, Philosophy"
      }
    ]
  },
  {
    "name": "Waseda University",
    "area": "ah",
    "entry_requirements": "The School of International Liberal Studies (SILS) offers an English-based degree: AO April (overseas) route, ~100 places with no nationality quota; no transfers. First-year registration fee ¥200,000. Living costs ¥1–2M/year on top. Check the SILS 2027–28 admission guide for Indian applicants. VERIFY at source.",
    "english_test": "English proficiency (TOEFL/IELTS) + SAT/IB/A-level depending on route — see SILS admission guide",
    "tuition_intl": "SILS tuition not retrieved (¥200,000 first-year registration fee + tuition; living ≈ ¥1–2M/yr) — see Waseda SILS tuition page",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "JPY",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://www.waseda.jp/fire/sils/en/applicants/tuition/",
    "ug_courses": [
      {
        "name": "School of International Liberal Studies (English-based)"
      },
      {
        "name": "School of Humanities and Social Sciences"
      }
    ]
  },
  {
    "name": "National Taiwan University",
    "area": "ah",
    "entry_requirements": "College of Liberal Arts departments include Chinese Literature, Foreign Languages & Literatures, History, Philosophy, Anthropology; most are Chinese-taught (only some programmes in English). International degree-student guidelines on admissions.ntu.edu.tw — fees/requirements not retrieved. VERIFY at source.",
    "english_test": "TOCFL (Mandarin) for Chinese-taught programmes; English test for English-taught ones — thresholds not confirmed",
    "tuition_intl": "Current undergraduate fee not retrieved — see NTU OIA tuition page",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "TWD",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://admissions.ntu.edu.tw/",
    "ug_courses": [
      {
        "name": "Chinese Literature"
      },
      {
        "name": "Foreign Languages and Literatures"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Anthropology"
      }
    ]
  },
  {
    "name": "UNSW Sydney",
    "area": "ah",
    "entry_requirements": "Bachelor of Arts. Indian CBSE/ISC assessed with an English requirement (CBSE English Core C1 / ISC 70% English per aggregator). Term 1 2027 entry; deadline sources conflict. BA international fee not confirmed. VERIFY at unsw.edu.au.",
    "english_test": "IELTS band for BA not confirmed (varies by course) — check UNSW page",
    "tuition_intl": "BA international fee not confirmed in this research — see UNSW fee page (2027 rates confirmed Oct 2026)",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "AUD",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.unsw.edu.au/study/undergraduate/bachelor-of-arts",
    "ug_courses": [
      {
        "name": "Bachelor of Arts — English"
      },
      {
        "name": "Bachelor of Arts — History"
      },
      {
        "name": "Bachelor of Arts — Philosophy"
      },
      {
        "name": "Bachelor of Arts — Media"
      }
    ]
  },
  {
    "name": "University of São Paulo",
    "area": "ah",
    "entry_requirements": "Tuition-free for all students, but admission is by the FUVEST vestibular exam held in Portuguese in Brazil; proof of Portuguese (often CELPE-Bras) required. USP offers no scholarships or housing to international students. Letras is run by FFLCH. VERIFY at source.",
    "english_test": "Portuguese (CELPE-Bras) required; English not the language of instruction",
    "tuition_intl": "No tuition (public university) — USP does not charge foreign students; living costs only",
    "tuition_min_local": 0,
    "tuition_max_local": 0,
    "tuition_currency": "BRL",
    "tuition_includes_living": false,
    "duration": "4–5 years",
    "source_url": "https://internationaloffice.usp.br/en/",
    "ug_courses": [
      {
        "name": "Letras (FFLCH)"
      },
      {
        "name": "História"
      },
      {
        "name": "Filosofia"
      },
      {
        "name": "Ciências Sociais"
      }
    ]
  },
  {
    "name": "RMIT University",
    "area": "ah",
    "entry_requirements": "Indian Class 12 typically ~65% minimum (varies by course and stream). RMIT accepts IELTS Academic and PTE Academic. Main intake Semester 1; deadline for Semester 2 2026 was 22 July. VERIFY at rmit.edu.au.",
    "english_test": "IELTS Academic (undergraduate around 6.5; varies) or PTE Academic",
    "tuition_intl": "≈ AUD 36,000–50,000 / year for bachelor's degrees (RMIT India page, 2026) — VERIFY at source",
    "tuition_min_local": 36000,
    "tuition_max_local": 50000,
    "tuition_currency": "AUD",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.rmit.edu.au/study-with-us/international-students/study/india",
    "ug_courses": [
      {
        "name": "Bachelor of Communication (Media)"
      },
      {
        "name": "Bachelor of Design"
      },
      {
        "name": "Bachelor of Arts (Global Studies)"
      }
    ]
  },
  {
    "name": "Yonsei University",
    "area": "ah",
    "entry_requirements": "Underwood International College (UIC) offers English-taught BA degrees via a separate application handled by the UIC office. General international admission guides are on Yonsei's site. English-proficiency cut-offs and Indian-specific rules not retrieved. VERIFY at uic.yonsei.ac.kr.",
    "english_test": "TOEFL/IELTS (UIC) — thresholds not confirmed",
    "tuition_intl": "≈ KRW 4.77M first term, ≈ KRW 4.56M thereafter for the College of Liberal Arts (2026 international fee schedule; likely per semester → ≈ KRW 9.1–9.5M / year; verify) — VERIFY at source",
    "tuition_min_local": 9112000,
    "tuition_max_local": 9540000,
    "tuition_currency": "KRW",
    "tuition_includes_living": false,
    "duration": "4 years",
    "source_url": "https://uic.yonsei.ac.kr/main/admission.php?mid=m04_05",
    "ug_courses": [
      {
        "name": "Underwood International College — Humanities and Social Sciences (English-taught)"
      },
      {
        "name": "College of Liberal Arts (Korean-taught)"
      }
    ]
  },
  {
    "name": "University of Birmingham",
    "area": "ah",
    "entry_requirements": "Apply via UCAS. The exact international fee is confirmed in the offer letter; table values not retrieved. India-specific entry requirements and IELTS on the course page. VERIFY at birmingham.ac.uk.",
    "english_test": "IELTS score not confirmed — check course page",
    "tuition_intl": "International UG arts fee not confirmed — see Birmingham's fees page / offer letter",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.birmingham.ac.uk/study/international/fees",
    "ug_courses": [
      {
        "name": "English Literature"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Ancient History"
      },
      {
        "name": "Theology"
      }
    ]
  },
  {
    "name": "University of Exeter",
    "area": "ah",
    "entry_requirements": "Apply via UCAS. India-specific entry requirements and IELTS were not retrieved; check the course and India country pages. 2027 fees not yet set. VERIFY at exeter.ac.uk.",
    "english_test": "IELTS score not confirmed — check course page",
    "tuition_intl": "£24,950 / year (Arts, Humanities & Social Sciences incl. Law, autumn 2026 start; 2027 fees yet to be set) — VERIFY at source",
    "tuition_min_local": 24950,
    "tuition_max_local": 24950,
    "tuition_currency": "GBP",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://www.exeter.ac.uk/study/international/fees/",
    "ug_courses": [
      {
        "name": "English"
      },
      {
        "name": "History"
      },
      {
        "name": "Philosophy"
      },
      {
        "name": "Classics and Ancient History"
      },
      {
        "name": "Environmental Humanities"
      }
    ]
  },
  {
    "name": "University of Chile",
    "area": "ah",
    "entry_requirements": "Spanish-taught. Independent (non-exchange) international students must cover application and tuition costs; whether Chile's centralised admission (SAC/PAES) applies to foreign applicants for Filosofía y Humanidades is not confirmed — see the 2026 international admissions instructivo. VERIFY at uchile.cl.",
    "english_test": "Spanish proficiency (B2 for exchange); English not the language of instruction",
    "tuition_intl": "International degree-student tuition not retrieved — see Universidad de Chile arancel schedule",
    "tuition_min_local": null,
    "tuition_max_local": null,
    "tuition_currency": "CLP",
    "tuition_includes_living": false,
    "duration": "4–5 years",
    "source_url": "https://uchile.cl/internacional/estudia-con-nosotros/carreras-y-admision-al-pregrado",
    "ug_courses": [
      {
        "name": "Literatura"
      },
      {
        "name": "Historia"
      },
      {
        "name": "Filosofía"
      }
    ]
  },
  {
    "name": "The University of Queensland",
    "area": "ah",
    "entry_requirements": "Bachelor of Arts (program 2000). Official prerequisite: Queensland Year 12 English (Units 3&4, grade C) or equivalent — Indian Class 12 equivalence not confirmed; check UQ's international entry page. VERIFY at study.uq.edu.au.",
    "english_test": "IELTS 6.5 (PTE 64 / TOEFL iBT 87) per listing — varies by course",
    "tuition_intl": "A$45,792 (BA 2026 program-page figure; 2027 not yet available) — VERIFY at source",
    "tuition_min_local": 45792,
    "tuition_max_local": 45792,
    "tuition_currency": "AUD",
    "tuition_includes_living": false,
    "duration": "3 years",
    "source_url": "https://study.uq.edu.au/study-options/programs/bachelor-arts-2000",
    "ug_courses": [
      {
        "name": "Bachelor of Arts — History"
      },
      {
        "name": "Bachelor of Arts — Philosophy"
      },
      {
        "name": "Bachelor of Arts — Literary Studies"
      },
      {
        "name": "Bachelor of Arts — Chinese Translation and Interpreting"
      }
    ]
  },
  {
    "name": "Universidad de Los Andes",
    "area": "ah",
    "entry_requirements": "Spanish-taught degrees; international applicants need a school diploma and, per one listing, a scholarship application and acceptance letter; admission not guaranteed. Humanities-specific requirements not found. VERIFY at uniandes.edu.co.",
    "english_test": "Spanish required (B2 cited for exchange); no full-degree CEFR minimum verified",
    "tuition_intl": "≈ COP 57.4M / year (one listing for 2027; another lists USD 7,224–14,449 for specific programmes) — VERIFY at source",
    "tuition_min_local": 57400000,
    "tuition_max_local": 57400000,
    "tuition_currency": "COP",
    "tuition_includes_living": false,
    "duration": "4–5 years",
    "source_url": "https://www.uniandes.edu.co/",
    "ug_courses": [
      {
        "name": "Global Studies"
      },
      {
        "name": "Historia"
      },
      {
        "name": "Filosofía"
      },
      {
        "name": "Literatura"
      }
    ]
  }
];
