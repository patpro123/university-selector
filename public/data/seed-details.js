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
];
