// Curated STARTER scholarship data — one entry per university, researched from official
// financial-aid / scholarships pages. Informational only (never netted into the cost
// calculator's funding gap, since eligibility is conditional). Same "curated + editable,
// always verify at source" pattern as seed-details.js.
// Format: { name: "<university name, matches rankings.js>", items: [{ name, amount, eligibility, url }] }
export const SEED_SCHOLARSHIPS = [
  {
    name: "Massachusetts Institute of Technology (MIT)",
    items: [
      { name: "Need-blind admission + full need met", amount: "Meets 100% of demonstrated need (no loans required)", eligibility: "All undergrads incl. international; requires CSS Profile + parental docs via IDOC — VERIFY at source", url: "https://sfs.mit.edu/undergraduate-students/the-cost-of-attendance/making-mit-affordable/" },
    ],
  },
  {
    name: "Stanford University",
    items: [
      { name: "International undergraduate financial aid", amount: "Need-based, limited pool — not need-blind for internationals", eligibility: "Financial aid request IS a factor in admission for non-US-citizens; once admitted, aid is available — must request at time of application — VERIFY at source", url: "https://financialaid.stanford.edu/undergrad/how/international.html" },
    ],
  },
  {
    name: "University of Cambridge",
    items: [
      { name: "Cambridge Trust awards (Cambridge Commonwealth, European & International Trust)", amount: "Full-cost or part-cost, mostly means-tested — few full scholarships", eligibility: "International (Overseas fee) undergrads; put forward by your College, no direct application — VERIFY at source", url: "https://www.cambridgetrust.org/our-scholarships/about-our-undergraduate-scholarships" },
    ],
  },
  {
    name: "University of Oxford",
    items: [
      { name: "Reach Oxford Scholarship", amount: "Full tuition + college fees + living-costs grant + 1 return flight/year", eligibility: "For students from low-income countries who can't study a degree at home for political/financial reasons; separate financial-need section at UCAS application — VERIFY at source", url: "https://www.ox.ac.uk/admissions/undergraduate/fees-and-funding" },
      { name: "Clarendon Fund — NOT for undergrads", amount: "", eligibility: "Postgraduate (Master's/DPhil) only — do not rely on this for UG applications", url: "https://www.ox.ac.uk/admissions/graduate/fees-and-funding/funding/clarendon" },
    ],
  },
  {
    name: "Harvard University",
    items: [
      { name: "Need-blind admission + full need met", amount: "Meets 100% of demonstrated need", eligibility: "All undergrads incl. international, same as domestic students; requires CSS Profile + IDOC — VERIFY at source", url: "https://college.harvard.edu/financial-aid" },
    ],
  },
  {
    name: "Princeton University",
    items: [
      { name: "Need-blind admission + full need met, no merit aid", amount: "100% of demonstrated need met via grants (not loans)", eligibility: "All undergrads incl. international — one of <10 US schools with no international aid cap — VERIFY at source", url: "https://admission.princeton.edu/cost-aid" },
    ],
  },
  {
    name: "Yale University",
    items: [
      { name: "Need-blind admission + full need met, no merit aid", amount: "100% of demonstrated need met, no loans required", eligibility: "All undergrads incl. international, regardless of citizenship/immigration status — VERIFY at source", url: "https://admissions.yale.edu/financial-aid-international-applicants" },
    ],
  },
  {
    name: "University of California, Berkeley",
    items: [
      { name: "Regents' & Chancellor's Scholarship / Swaniker Scholars Program", amount: "Regents/Chancellor's is prestige + stipend; Swaniker covers up to full cost of attendance for 4 years", eligibility: "Automatic consideration for admitted international undergrads (no separate application); Swaniker is Africa-specific — VERIFY at source", url: "https://financialaid.berkeley.edu/types-of-aid-at-berkeley/scholarships/regents-and-chancellors-scholarship/international-student-scholarships/" },
      { name: "General note", amount: "", eligibility: "As a public university, most aid is reserved for CA residents — international need-based aid is limited", url: "https://internationaloffice.berkeley.edu/students/financial-aid/undergraduate-financial-aid" },
    ],
  },
  {
    name: "New York University (NYU)",
    items: [
      { name: "Need-based institutional aid (CSS Profile)", amount: "Varies — limited relative to domestic students", eligibility: "First-year international applicants only (not transfers or 2nd bachelor's); must submit CSS Profile by deadline — VERIFY at source", url: "https://www.nyu.edu/admissions/financial-aid-and-scholarships.html" },
    ],
  },
  {
    name: "PSL Research University Paris",
    items: [
      { name: "French Government Excellence-Major Scholarship", amount: "≈ €12,000/year (govt scholarship, not PSL-specific)", eligibility: "Administered via French embassies/Institut Français, open to strong international applicants to French bachelor's programs — VERIFY at source and with each PSL member school directly", url: "https://psl.eu/en/education/international-students/about-psl-and-studying-france" },
    ],
  },
  {
    name: "University of Michigan",
    items: [
      { name: "LSA International Student Scholarship (College of LSA only)", amount: "Up to US$25,000/year, varies by cost of attendance", eligibility: "Newly admitted international students in the College of Literature, Science & the Arts only; very limited funding institution-wide — VERIFY at source", url: "https://lsa.umich.edu/scholarships/prospective-students/international-students.html" },
    ],
  },
  {
    name: "University College London (UCL)",
    items: [
      { name: "UCL Global Undergraduate Scholarship", amount: "10 awards: full tuition + maintenance; 23 awards: full tuition only", eligibility: "Low-income background, any country outside UK, overseas fee status, full-time UG applicant — VERIFY at source", url: "https://www.ucl.ac.uk/scholarships/ucl-global-undergraduate-scholarship" },
    ],
  },
  {
    name: "University of Chicago",
    items: [
      { name: "International undergraduate aid (need-aware admissions)", amount: "Meets 100% of demonstrated need once admitted, incl. an international student stipend", eligibility: "Need IS a factor in admission for internationals (unlike domestic need-blind policy); must apply for aid at first-year admission — later requests not accepted — VERIFY at source", url: "https://financialaid.uchicago.edu/undergraduate/how-aid-works/types-of-aid/undergraduate-international-aid/" },
    ],
  },
  {
    name: "University of Edinburgh",
    items: [
      { name: "Edinburgh Global Undergraduate Scholarship", amount: "£5,000/year, paid in installments toward living costs, renewable for the programme's duration", eligibility: "International (non-UK) fee status, strong academic merit (~3.0 GPA equiv.), apply after UCAS admission — VERIFY at source", url: "https://registryservices.ed.ac.uk/student-funding/undergraduate/international" },
    ],
  },
  {
    name: "University of California, Los Angeles (UCLA)",
    items: [
      { name: "Undergraduate International Student Scholarship", amount: "Up to US$10,000/year", eligibility: "International (F-1/F-2 etc. visa) students are NOT eligible for UCLA's regular need-based aid — this scholarship and private co-signed loans are the main options — VERIFY at source", url: "https://www.internationalcenter.ucla.edu/resources/financial-aid" },
    ],
  },
  {
    name: "Columbia University",
    items: [
      { name: "International undergraduate aid (need-aware admissions)", amount: "Meets 100% of demonstrated need for admitted students; avg. international award ≈ US$79,000 (2023-24)", eligibility: "Need IS a factor in admission for internationals; no loans in the aid package (grants + work-study) — VERIFY at source", url: "https://undergrad.admissions.columbia.edu/apply/international/aid" },
    ],
  },
  {
    name: "University of Toronto",
    items: [
      { name: "Lester B. Pearson International Scholarship", amount: "Full tuition + books + incidental fees + residence for 4 years", eligibility: "~37 awarded/year worldwide; nominated ONLY by your current secondary school (no self-application), final-year senior secondary students — VERIFY at source", url: "https://future.utoronto.ca/pearson-scholarships" },
    ],
  },
  {
    name: "Leiden University",
    items: [
      { name: "Holland Scholarship", amount: "€5,000 one-time award toward first-year living costs", eligibility: "Non-EEA students starting a bachelor's or master's at a Dutch public university, incl. Leiden — verify current bachelor's eligibility directly with Leiden's own funding office", url: "https://www.universiteitleiden.nl/en/scholarships" },
      { name: "Leiden University Excellence Scholarship (LExS) — Master's only", amount: "", eligibility: "NOT for undergraduates — do not rely on this for UG applications", url: "https://www.universiteitleiden.nl/en/scholarships/sea/leiden-university-excellence-scholarship-lexs" },
    ],
  },
  {
    name: "National University of Singapore (NUS)",
    items: [
      { name: "NUS International Undergraduate Scholarship", amount: "Full subsidized tuition + S$5,800–6,000/yr living allowance + S$1,750–2,000 one-off computer allowance", eligibility: "Open to citizens of all countries except Singapore; automatically considered via the UG admission application — VERIFY at source", url: "https://nus.edu.sg/oam/scholarships/scholarships-for-freshmen-international-students" },
      { name: "NUS Science & Technology Undergraduate Scholarship", amount: "Full tuition + living + computer allowance", eligibility: "STEM majors only, merit-based, international students", url: "https://nus.edu.sg/oam/scholarships/scholarships-for-freshmen-international-students" },
    ],
  },
  {
    name: "KU Leuven",
    items: [
      { name: "Science@Leuven Scholarship", amount: "Up to €12,000 (1st year: tuition + living + insurance), extendable with strong grades — not a full-ride for the whole degree", eligibility: "Faculty of Science bachelor's programs only", url: "https://www.kuleuven.be/english/" },
      { name: "Note: relatively low base tuition", amount: "≈ US$4,000/year even without a scholarship", eligibility: "For international students generally — VERIFY current rate at source", url: "https://www.kuleuven.be/english/" },
    ],
  },
  {
    name: "University of Vienna",
    items: [
      { name: "Low base tuition, limited dedicated UG scholarships", amount: "Tuition ranges €0–1,400/year depending on nationality/programme", eligibility: "Check the Austrian OeAD scholarship database for merit/need awards open to internationals — VERIFY at source", url: "https://www.univie.ac.at/en/" },
    ],
  },
  {
    name: "University of Amsterdam",
    items: [
      { name: "Amsterdam Merit Scholarship (AMS)", amount: "€6,000/year (≈€18,000 total for a 3-year BA); can range €2,000–25,000 depending on faculty", eligibility: "Non-EU/EEA nationals, excellent academic record (≈90–100% equivalent), highly selective, few awards/year", url: "https://www.uva.nl/en/education/fees-and-funding/bachelors-scholarships-and-loans/amsterdam-merit-scholarship/amsterdam-merit-scholarship.html" },
    ],
  },
  {
    name: "Delft University of Technology",
    items: [
      { name: "No dedicated TU Delft UG scholarship found", amount: "", eligibility: "The university's named awards (Justus & Louise van Effen, most Holland Scholarship info) are Master's-focused — check with TU Delft admissions directly for current bachelor's-level international aid", url: "https://www.tudelft.nl/en/education/study-programme-orientation/practical-matters/scholarships" },
    ],
  },
  {
    name: "Cornell University",
    items: [
      { name: "International undergraduate aid (need-aware since 2017)", amount: "Meets 100% of demonstrated need via Cornell grants + work-study + reasonable loans", eligibility: "Need IS one factor among many in admission (changed from need-blind in 2017); must submit CSS Profile at first-year/transfer application — VERIFY at source", url: "https://finaid.cornell.edu/apply-aid/prospective-international-applicants" },
    ],
  },
  {
    name: "Tsinghua University",
    items: [
      { name: "Chinese Government Scholarship (CSC/CGS)", amount: "Full tuition + dorm/accommodation subsidy + stipend + medical insurance", eligibility: "All nationalities except Chinese; apply via home-country Chinese embassy (Type A) or directly to Tsinghua (Type B) — VERIFY current deadlines at source", url: "https://international.join-tsinghua.edu.cn/Admission1/Freshmen_Scholarships1.htm" },
    ],
  },
  {
    name: "LMU Munich",
    items: [
      { name: "No tuition fees for any student, incl. international", amount: "€0 tuition (Bavaria charges none) — only a small semester contribution", eligibility: "All bachelor's students; some English-taught Master's programs do charge fees", url: "https://www.lmu.de/en/" },
      { name: "Deutschlandstipendium", amount: "€300/month for one year, merit-based", eligibility: "All nationalities, but highly competitive (<5% acceptance) — DAAD scholarships are usually the more realistic route for Indian applicants, though mostly graduate-level — VERIFY at source", url: "https://www.lmu.de/en/" },
    ],
  },
  {
    name: "Humboldt University of Berlin",
    items: [
      { name: "No tuition fees for any student, incl. international", amount: "€0 tuition — only a ≈€355/semester contribution fee", eligibility: "All students, all nationalities", url: "https://www.hu-berlin.de/en" },
      { name: "Deutschlandstipendium", amount: "€300/month, merit-based, jointly funded (Federal Govt + private donors)", eligibility: "All nationalities with a strong academic record — VERIFY at source", url: "https://www.hu-berlin.de/en" },
    ],
  },
  {
    name: "University of Pennsylvania",
    items: [
      { name: "International undergraduate aid (need-aware admissions)", amount: "Meets 100% of demonstrated need for admitted aid recipients", eligibility: "Need IS a factor in admission for internationals; aid decision locks in for all 4 years — must indicate anticipated need AT time of application — VERIFY at source", url: "https://admissions.upenn.edu/affording-penn/international-aid" },
    ],
  },
  {
    name: "Freie Universität Berlin",
    items: [
      { name: "No tuition fees for any student, incl. international", amount: "€0 tuition — only a ≈€300–330/semester contribution (includes a public-transport pass)", eligibility: "All degree programmes, all nationalities", url: "https://www.fu-berlin.de/en/studium/international/studium_fu/studienfinanzierung/index.html" },
      { name: "Deutschlandstipendium / DAAD", amount: "€300/month (Deutschlandstipendium); DAAD amounts vary", eligibility: "External scholarships — FU does not award its own grants directly", url: "https://www.fu-berlin.de/en/studium/international/studium_fu/studienfinanzierung/index.html" },
    ],
  },
  {
    name: "King's College London (KCL)",
    items: [
      { name: "KCL merit scholarships (course-specific) / Santander Scholarship", amount: "Partial, e.g. ≈£9,250 total over 3 years for some named programmes (Geography, Global Health, Social Science)", eligibility: "Very limited — internal international UG scholarships are scarce and mostly partial, not full-ride; Santander is country/region-specific — VERIFY at source", url: "https://www.kcl.ac.uk" },
    ],
  },
  {
    name: "London School of Economics (LSE)",
    items: [
      { name: "LSE Undergraduate Support Scheme", amount: "Average £15,000–25,000/year, renewable annually", eligibility: "Need-based (not merit-first); apply only AFTER enrolling/securing an offer — a separate application; demand far exceeds available funding — VERIFY at source", url: "https://www.lse.ac.uk/study-at-lse/Undergraduate/fees-and-funding/undergraduate-support-scheme" },
    ],
  },
  {
    name: "Sorbonne University",
    items: [
      { name: "Sorbonne tuition-exemption policy (non-EU)", amount: "Fees reduced to the national rate (≈ €178/yr) instead of ≈ €2,770", eligibility: "Non-EU students meeting Sorbonne's criteria; partial in 2025–26, planned for all qualifying applicants in 2026–27 (national cap applies) — VERIFY at source", url: "https://www.sorbonne-universite.fr/en/news/governing-board-sorbonne-university-unanimously-approves-its-exemption-policy-international" },
    ],
  },
  {
    name: "Peking University",
    items: [
      { name: "PKU international undergraduate scholarships / Chinese Government Scholarship (CSC)", amount: "Partial (first-year tuition) or full (tuition + RMB 2,000/month + insurance, first year) per older PKU pages", eligibility: "Apply after admission announcements; CSC track needs a recommender letter sent to csc@pku.edu.cn — VERIFY current terms", url: "https://www.isd.pku.edu.cn/en/" },
    ],
  },
  {
    name: "University of St Andrews",
    items: [
      { name: "International Excellence Scholarship", amount: "Full tuition fees for the degree (one award)", eligibility: "Overseas-fee students starting UG; 2027 entry applications 17 Aug 2026 – 27 Jan 2027 — VERIFY at source", url: "https://www.st-andrews.ac.uk/study/scholarships/Scholarships-catalogue/undergraduate-scholarships/international-excellence-scholarship" },
      { name: "International Undergraduate Scholarship", amount: "Need-based; reportedly up to ≈ £10,000/year (third-party figure, unconfirmed)", eligibility: "Overseas-fee students with financial need — VERIFY at source", url: "https://www.st-andrews.ac.uk/study/scholarships/scholarships-catalogue/undergraduate-scholarships/international-undergraduate-scholarship/" },
    ],
  },
  {
    name: "Duke University",
    items: [
      { name: "Duke need-based financial aid (international)", amount: "Need-based; no merit awards confirmed", eligibility: "Must indicate aid interest at application (separate admission pool); those admitted with no aid interest cannot apply for aid later — VERIFY at source", url: "https://admissions.duke.edu/financial-support/" },
    ],
  },
  {
    name: "University of Manchester",
    items: [
      { name: "Global Futures Scholarships", amount: "Merit-based fee reductions (third-party: 330+ awards, £6M+ total)", eligibility: "International fee-paying UG students incl. India — details and amounts VERIFY on Manchester's India scholarships page", url: "https://www.manchester.ac.uk/study/international/country-specific-information/india/scholarships/" },
    ],
  },
  {
    name: "The University of Sydney",
    items: [
      { name: "Sydney Scholars India Scholarship", amount: "AUD 35,000 (third-party listing; unconfirmed)", eligibility: "Selective, merit-based; listed deadline 23 Sep 2026 — VERIFY at source", url: "https://www.sydney.edu.au/scholarships/" },
    ],
  },
  {
    name: "Aarhus University",
    items: [
      { name: "No bachelor-level scholarships", amount: "None — Aarhus University states it has no scholarships/grants at bachelor level", eligibility: "Master's-level Danish state scholarships exist for non-EU students but do not apply to a BA — VERIFY at source", url: "https://masters.au.dk/scholarships-and-grants" },
    ],
  },
  {
    name: "University of Notre Dame",
    items: [
      { name: "Notre Dame need-based gift aid (Pathways initiative)", amount: "Meets 100% of demonstrated need with gift aid; no loans for students entering fall 2025", eligibility: "International applicants must apply for aid with admission; aid policy wording differs between aid and admissions pages — VERIFY at source", url: "https://financialaid.nd.edu/apply-or-renew/international-students/" },
    ],
  },
  {
    name: "Durham University",
    items: [
      { name: "Durham international tuition-fee discount", amount: "£5,000 or £10,000 / year off tuition", eligibility: "Eligible new international UG starting September 2026 — VERIFY 2027 terms", url: "https://dur.ac.uk/study/scholarships/international/" },
      { name: "Inspiring Excellence Scholarship", amount: "Up to £30,000 over 3 years (aggregator figure)", eligibility: "Separate application — VERIFY at source", url: "https://dur.ac.uk/study/scholarships/international/" },
    ],
  },
  {
    name: "Brown University",
    items: [
      { name: "Brown need-blind aid for international students", amount: "Meets 100% of demonstrated need; covers health insurance and a yearly round-trip flight; no merit awards", eligibility: "Class of 2029 onward (fall 2025 entry); aid must be requested at application — VERIFY at source", url: "https://admission.brown.edu/international/financial-aid" },
    ],
  },
  {
    name: "Australian National University",
    items: [
      { name: "ANU Study Canberra India Scholarship", amount: "≈ A$6,818 / year (aggregator figure)", eligibility: "Indian citizens commencing at ANU — VERIFY at source", url: "https://www.anu.edu.au/study/scholarships" },
      { name: "Chancellor's International Scholarship (India)", amount: "25% tuition reduction (aggregator figure)", eligibility: "Merit-based — VERIFY at source", url: "https://www.anu.edu.au/study/scholarships" },
    ],
  },
  {
    name: "University of Hong Kong (HKU)",
    items: [
      { name: "HKU merit scholarships for non-local students", amount: "Cover tuition, and living expenses in some cases", eligibility: "Academic merit; e.g. a scholarship for outstanding newly admitted non-local BA students — VERIFY at source", url: "https://admissions.hku.hk/fees-and-scholarships/scholarships" },
    ],
  },
  {
    name: "University of Helsinki",
    items: [
      { name: "University of Helsinki Scholarship Programme", amount: "Tuition-fee reductions (partial/full) for non-EU/EEA degree students", eligibility: "Merit-based; the Science programme is reported to offer no scholarships to applicants — check whether Liberal Arts and Sciences does — VERIFY at source", url: "https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/tuition-fees-and-scholarship-programme" },
    ],
  },
  {
    name: "Johns Hopkins University",
    items: [
      { name: "Johns Hopkins Tuition Promise", amount: "Free tuition for families earning up to $200,000/yr", eligibility: "Applies to international students who applied for and received aid at admission — VERIFY at source", url: "https://sfs.jhu.edu/tuition-promise/" },
    ],
  },
  {
    name: "Lancaster University",
    items: [
      { name: "India Scholarship – Undergraduate", amount: "£3,000 / year tuition-fee reduction", eligibility: "Indian nationals/residents starting a full-time on-campus UG in 2026; considered automatically — VERIFY 2027 terms", url: "https://www.lancaster.ac.uk/study/fees-and-funding/scholarships-and-bursaries/2026-scholarships/india-scholarship-undergraduate/" },
    ],
  },
  {
    name: "University of York",
    items: [
      { name: "York International Undergraduate Scholarship", amount: "£5,000 / year (automatic; 2027/28 entry)", eligibility: "All eligible international UG students — VERIFY at source", url: "https://www.york.ac.uk/study/undergraduate/fees-funding/international/scholarships/york-international-ug-scholarship/" },
      { name: "International Undergraduate Achievement Scholarship", amount: "Up to £10,000 (first year only)", eligibility: "Academic achievement; apply by the annual deadline (1 Sep 2026 for 2026/27) — VERIFY", url: "https://www.york.ac.uk/study/undergraduate/fees-funding/international/scholarships/international-achievement-scholarship/" },
      { name: "Global Impact Undergraduate Scholarship", amount: "£5,000 / year", eligibility: "Open to students from India among others; check 2027/28 window — VERIFY", url: "https://www.york.ac.uk/study/undergraduate/fees-funding/international/scholarships/global-impact-ug-scholarship/" },
    ],
  },
  {
    name: "University of Leeds",
    items: [
      { name: "International Excellence & Regional Scholarships", amount: "Amounts not confirmed", eligibility: "International UG applicants for 2026 start; check which cover arts & humanities and 2027 terms — VERIFY at source", url: "https://leeds.ac.uk/international-fees-funding" },
    ],
  },
  {
    name: "Chinese University of Hong Kong (CUHK)",
    items: [
      { name: "CUHK merit scholarships", amount: "Amounts not confirmed", eligibility: "Academic-merit scholarships for local and non-local students — VERIFY at source", url: "https://admission.cuhk.edu.hk/fees-financing-your-studies/" },
    ],
  },
  {
    name: "University of Sheffield",
    items: [
      { name: "International Undergraduate Scholarship", amount: "£2,500 / year (max £10,000 over 4 years) — third-party figure, unconfirmed", eligibility: "Automatic; self-funded overseas-fee students with an unconditional firm offer — VERIFY at source", url: "https://www.sheffield.ac.uk/undergraduate/scholarships" },
    ],
  },
  {
    name: "University of Warwick",
    items: [
      { name: "Warwick Undergraduate Global Excellence Scholarship (WUGES) / Chancellor's International Scholarship", amount: "Amounts not confirmed", eligibility: "Merit-based for international fee-paying UG; 2027-entry terms not confirmed — VERIFY at source", url: "https://warwick.ac.uk/study/undergraduate/courses/fees-and-funding-content-blocks/" },
    ],
  },
  {
    name: "Lund University",
    items: [
      { name: "Lund University Global Scholarship", amount: "Full or partial tuition (master's mainly)", eligibility: "At bachelor's level only Development Studies, Mathematics, Physics and Physical Geography — NOT humanities — VERIFY at source", url: "https://www.lunduniversity.lu.se/study/admission-degree-studies/scholarships-and-awards/lund-university-global-scholarship" },
    ],
  },
  {
    name: "University of Washington",
    items: [
      { name: "No UG international financial aid", amount: "None — UW provides no aid or scholarships to undergraduate international students", eligibility: "Plan to cover all expenses — VERIFY at source", url: "https://admit.washington.edu/costs/coa" },
    ],
  },
  {
    name: "The Hong Kong Polytechnic University",
    items: [
      { name: "STARS / Cultural Ambassador Scholarship", amount: "STARS up to HK$245,000 / year; Cultural Ambassador up to HK$50,000 / year (2026/27 info sheet)", eligibility: "Merit/talent-based for outstanding non-local students — VERIFY current packages at source", url: "https://www.polyu.edu.hk/study/ug/fees-and-scholarships/scholarships/non-local-fh-scholarship" },
    ],
  },
  {
    name: "Monash University",
    items: [
      { name: "Monash International Merit Scholarship", amount: "A$15,000 / year (aggregator; automatically assessed)", eligibility: "Based on your Monash offer, from 2026 awards — VERIFY at source", url: "https://www.monash.edu/study/fees-scholarships/scholarships" },
    ],
  },
  {
    name: "University of Pittsburgh",
    items: [
      { name: "Pitt international first-year scholarships", amount: "Up to $10,000 / year for eight full-time terms", eligibility: "Apply for admission with credentials by 1 February; maintain 3.0 GPA — VERIFY at source", url: "https://admissions.pitt.edu/" },
    ],
  },
  {
    name: "Nanyang Technological University (NTU)",
    items: [
      { name: "MOE Tuition Grant (Singapore)", amount: "Subsidises tuition for international students on the subsidised rate", eligibility: "Requires a Tuition Grant Agreement: work for a Singapore entity for 3 years after graduation — VERIFY at source", url: "https://www.ntu.edu.sg/admissions/undergraduate/fees-and-funding/tuition-fees" },
    ],
  },
  {
    name: "University of Auckland",
    items: [
      { name: "International School Leaver Scholarship", amount: "Not confirmed", eligibility: "Undergraduate; applications ran 9 Sep – 21 Oct 2026 — check 2027 round and criteria", url: "https://www.auckland.ac.nz/en/study/scholarships-and-awards/scholarship-types/scholarships-for-international-students/undergraduate-scholarships-for-international-students.html" },
    ],
  },
  {
    name: "Trinity College Dublin",
    items: [
      { name: "India Undergraduate Scholarships", amount: "€3,000–5,000 (first-year tuition reduction only)", eligibility: "Indian applicants with an offer; most full-time UG programmes except Medicine, Dentistry, Acting; 300-word statement; first batch deadline 1 March — VERIFY at source", url: "https://tcd.ie/study/international/scholarships/undergraduate/india.php" },
    ],
  },
  {
    name: "Kyoto University",
    items: [
      { name: "Kyoto iUP scholarships", amount: "Full admission-fee waiver and full/partial tuition waiver for 4.5 years; merit award up to ¥120,000/month (older brochure)", eligibility: "Kyoto iUP students — check current terms", url: "https://www.iup.kyoto-u.ac.jp/student-support" },
    ],
  },
  {
    name: "Waseda University",
    items: [
      { name: "Waseda partial scholarships", amount: "Partial, mostly merit-based", eligibility: "About 30% of international students receive some scholarship — VERIFY at source", url: "https://www.waseda.jp/fire/sils/en/applicants/tuition/" },
    ],
  },
  {
    name: "UNSW Sydney",
    items: [
      { name: "International Student Award (India)", amount: "20% towards tuition fees", eligibility: "All Indian students starting at UNSW Sydney in 2026; combinable with other scholarships — check 2027 terms", url: "https://www.unsw.edu.au/study/your-future/india-scholarships" },
    ],
  },
  {
    name: "University of São Paulo",
    items: [
      { name: "No scholarships for international students", amount: "None (but no tuition either)", eligibility: "USP is tuition-free; scholarships and housing are not offered to international undergraduates — VERIFY at source", url: "https://internationaloffice.usp.br/en/" },
    ],
  },
  {
    name: "RMIT University",
    items: [
      { name: "Future Leaders Scholarship", amount: "20% tuition reduction or fixed grants (third-party summary)", eligibility: "Merit-based — VERIFY at source", url: "https://www.rmit.edu.au/study-with-us/international-students/apply-to-rmit-international-students/fees-and-scholarships/scholarships/future-leaders-scholarship" },
    ],
  },
  {
    name: "University of Birmingham",
    items: [
      { name: "Arts and Humanities International Scholarship", amount: "£3,000 tuition discount in year one", eligibility: "Firm UCAS choice, full-time Arts & Humanities start Sept 2027; deadline 22 April 2027; cannot be deferred — VERIFY at source", url: "https://www.birmingham.ac.uk/funding/undergraduate/cal-scholarships" },
      { name: "High Fliers Undergraduate Scholarship (India)", amount: "£5,000", eligibility: "Announced for September 2026 entry — check 2027 availability", url: "https://www.birmingham.ac.uk/study/international/fees" },
    ],
  },
  {
    name: "The University of Queensland",
    items: [
      { name: "UQ International High Achievers Award – India", amount: "Not confirmed", eligibility: "Merit-based for Indian applicants — VERIFY at source", url: "https://study.uq.edu.au/" },
    ],
  },
];
