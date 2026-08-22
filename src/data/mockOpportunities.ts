import { Opportunity } from '../types';

export const mockOpportunities: Opportunity[] = [
  {
    id: 'opp-google-step-2026',
    title: 'Google STEP (Student Training in Engineering Program) Intern 2026',
    organization: 'Google India',
    type: 'internship',
    reward: '₹1,25,000 / month Stipend + Google Mentorship',
    deadline: '2026-10-15',
    daysRemaining: 55,
    categoryTag: 'Software Engineering / Tech',
    portalUrl: 'https://careers.google.com/jobs/results/step-intern-india-2026',
    officialPdfUrl: 'https://careers.google.com/static/STEP_India_Program_Guidelines_2026.pdf',
    pdfTitle: 'Google_STEP_Internship_Notification_2026.pdf',
    pdfExtractText: `GOOGLE STUDENT TRAINING IN ENGINEERING PROGRAM (STEP) 2026
OFFICIAL NOTICE & SELECTION CRITERIA:
1. Currently pursuing a Bachelor's degree in Computer Science, Information Technology, or closely related technical field.
2. Demonstrates strong programming foundations in C++, Java, Python, or TypeScript, with data structures knowledge.
3. Cumulative GPA threshold: minimum 7.0 CGPA out of 10.0 scale.
4. Mandatory documents: Updated Software Engineering Resume / CV, College Student ID, and Current Grade Marksheet/Transcript.`,
    summary: 'Developmental summer internship for undergraduate students focusing on software engineering, algorithms, and distributed systems.',
    minGpa: 7.0,
    eligibleDegrees: ['B.Tech', 'B.E', 'B.Sc Computer Science'],
    eligibleYears: ['1st Year', '2nd Year', '3rd Year'],
    requiredDocuments: ['Resume', 'College ID', 'Marksheet'],
    requirementsBreakdown: [
      { name: 'Computer Science & STEM Focus', type: 'academic', description: 'Enrolled in CS/IT/Data Science degree', met: true },
      { name: 'CGPA ≥ 7.0 Requirement', type: 'academic', description: 'Student GPA exceeds minimum threshold', met: true },
      { name: 'Technical Resume / CV', type: 'document', description: 'ATS-formatted resume with coding projects', met: true, requiredDocType: 'resume' },
      { name: 'College Student ID', type: 'document', description: 'Active enrolled university ID card', met: true, requiredDocType: 'college_id' },
      { name: 'Semester Marksheet', type: 'document', description: 'Academic record transcript', met: true, requiredDocType: 'marksheet' },
    ],
  },
  {
    id: 'opp-microsoft-engage-2026',
    title: 'Microsoft Engage SWE Summer Internship 2026',
    organization: 'Microsoft India',
    type: 'internship',
    reward: '₹1,20,000 / month Stipend + PPO Opportunity',
    deadline: '2026-10-05',
    daysRemaining: 45,
    categoryTag: 'Cloud & AI Engineering',
    portalUrl: 'https://careers.microsoft.com/students/us/en/engage-internship-2026',
    officialPdfUrl: 'https://careers.microsoft.com/docs/Microsoft_Engage_2026_Brochure.pdf',
    pdfTitle: 'Microsoft_Engage_Summer_Internship_2026.pdf',
    pdfExtractText: `MICROSOFT ENGAGE MENTORSHIP & INTERNSHIP PROGRAM 2026:
1. Enrolled full-time in B.Tech / B.E. programs graduating in 2027 or 2028.
2. Academic criteria: CGPA 7.5 or above with no active backlogs.
3. Problem-solving skills in algorithms and modern web/cloud application development.
4. Application package: Resume, College ID, Transcript, and short Statement of Purpose on technical interests.`,
    summary: 'Flagship engineering mentorship and summer internship with Microsoft Azure, Office 365, and AI product teams.',
    minGpa: 7.5,
    eligibleDegrees: ['B.Tech', 'B.E', 'Dual Degree'],
    eligibleYears: ['2nd Year', '3rd Year'],
    requiredDocuments: ['Resume', 'College ID', 'Marksheet', 'Statement of Purpose'],
    requirementsBreakdown: [
      { name: 'Engineering Degree Program', type: 'academic', description: 'Undergraduate engineering student', met: true },
      { name: 'CGPA ≥ 7.5 Threshold', type: 'academic', description: 'Candidate GPA satisfies criteria', met: true },
      { name: 'Software Engineer Resume', type: 'document', description: 'Technical profile with GitHub links', met: true, requiredDocType: 'resume' },
      { name: 'College Student ID', type: 'document', description: 'Institute student card', met: true, requiredDocType: 'college_id' },
      { name: 'Official Marksheet', type: 'document', description: 'Semester grade sheet', met: true, requiredDocType: 'marksheet' },
      { name: 'Statement of Purpose', type: 'document', description: 'Technical motivation essay', met: true, requiredDocType: 'statement_of_purpose' },
    ],
  },
  {
    id: 'opp-isro-internship-2026',
    title: 'ISRO VSSC Space Research & Robotics Internship',
    organization: 'ISRO (Indian Space Research Organisation)',
    type: 'internship',
    reward: '₹35,000 / month Stipend + Research Co-Authorship',
    deadline: '2026-11-01',
    daysRemaining: 72,
    categoryTag: 'Aerospace & Robotics Research',
    portalUrl: 'https://www.vssc.gov.in/student-internship-portal',
    officialPdfUrl: 'https://www.vssc.gov.in/docs/ISRO_Internship_Eligibility_2026.pdf',
    pdfTitle: 'ISRO_VSSC_Internship_Guidelines_2026.pdf',
    pdfExtractText: `ISRO VIKRAM SARABHAI SPACE CENTRE (VSSC) STUDENT INTERNSHIP 2026:
1. Students pursuing B.Tech in CSE/ECE/Aerospace/Mechanical with minimum 8.0 CGPA.
2. Endorsement / Bonafide Recommendation from Head of Department or Principal.
3. Verification documents: College ID, Academic Marksheets, Recommendation Letter, and Statement of Purpose.`,
    summary: 'Prestigious research internship on satellite telemetries, autonomous robotics, and launch vehicle computing.',
    minGpa: 8.0,
    eligibleDegrees: ['B.Tech', 'B.E', 'M.Tech'],
    eligibleYears: ['2nd Year', '3rd Year', '4th Year'],
    requiredDocuments: ['College ID', 'Marksheet', 'Recommendation Letter', 'Statement of Purpose'],
    requirementsBreakdown: [
      { name: 'Minimum 8.0 CGPA', type: 'academic', description: 'Academic excellence threshold', met: true },
      { name: 'College ID Verification', type: 'document', description: 'University ID proof', met: true, requiredDocType: 'college_id' },
      { name: 'Semester Marksheets', type: 'document', description: 'Official academic transcript', met: true, requiredDocType: 'marksheet' },
      { name: 'Faculty Recommendation', type: 'document', description: 'Endorsement letter from HOD', met: true, requiredDocType: 'recommendation_letter' },
      { name: 'Research SOP', type: 'document', description: 'Statement of research interest', met: true, requiredDocType: 'statement_of_purpose' },
    ],
  },
  {
    id: 'opp-svmcm-2026',
    title: 'Swami Vivekananda Merit-cum-Means Scholarship (SVMCM) 2026',
    organization: 'Govt of West Bengal (Bikash Bhavan)',
    type: 'scholarship',
    reward: '₹60,000 / year Direct Benefit Transfer (DBT)',
    deadline: '2026-10-31',
    daysRemaining: 70,
    categoryTag: 'State Merit-cum-Means / Higher Education',
    portalUrl: 'https://svmcm.wbhed.gov.in/online-application-2026',
    officialPdfUrl: 'https://svmcm.wbhed.gov.in/docs/SVMCM_Guidelines_Brochure_2026.pdf',
    pdfTitle: 'SVMCM_Bikash_Bhavan_Official_Guidelines_2026.pdf',
    pdfExtractText: `GOVERNMENT OF WEST BENGAL - HIGHER EDUCATION DEPARTMENT
SWAMI VIVEKANANDA MERIT-CUM-MEANS SCHOLARSHIP SCHEME (SVMCM / BIKASH BHAVAN) 2026-27
OFFICIAL GAZETTE NOTIFICATION & SELECTION DIRECTIVES

Section 1: Academic Eligibility Criteria
- Enrolled full-time in Undergraduate (B.Tech / B.E / B.Sc / BCA / MBBS) or Postgraduate (M.Tech / MCA / M.Sc) programs in accredited colleges/universities.
- Qualifying Examination Score: Minimum 60% aggregate marks (or equivalent 6.5 CGPA out of 10.0 scale) in the last qualifying board/university examination.

Section 2: Socio-Economic Threshold
- Total annual family income from all sources must NOT exceed ₹2,50,000 per annum.
- Applicant must be a bona fide resident/domicile of the state of West Bengal.

Section 3: Mandatory Document Verification Checklist
1. College Student Identity Card / Institutional Bonafide Enrollment Certificate.
2. Official Academic Marksheets of previous qualifying semesters / Madhyamik / Higher Secondary.
3. Family Income Certificate issued by Competent Authority (SDO / BDO / Jt. BDO / Deputy Commissioner).
4. State Domicile & Identity Proof (Aadhaar Card / Voter ID / Resident Certificate).
5. First page of active Bank Passbook showing Account Number & IFSC code for DBT disbursal.`,
    summary: 'Prestigious state merit-cum-means scholarship providing ₹60,000/yr financial support directly to student bank accounts for higher engineering, medical, and science education.',
    minGpa: 6.5,
    maxFamilyIncome: 250000,
    eligibleDegrees: ['B.Tech', 'B.E', 'B.Sc', 'BCA', 'MBBS', 'M.Tech', 'MCA'],
    eligibleYears: ['1st Year', '2nd Year', '3rd Year', '4th Year'],
    requiredDocuments: ['College ID', 'Marksheet', 'Income Certificate', 'Domicile Certificate', 'Aadhaar'],
    requirementsBreakdown: [
      { name: 'Higher Education Degree Program', type: 'academic', description: 'Enrolled full-time in UG/PG degree', met: true },
      { name: 'Minimum 60% / 6.5 CGPA Criteria', type: 'academic', description: 'Student GPA meets minimum threshold', met: true },
      { name: 'Income Cap (≤ ₹2,50,000/yr)', type: 'financial', description: 'Family income within scheme ceiling', met: true },
      { name: 'College Student ID / Bonafide', type: 'document', description: 'Institute enrollment identification', met: true, requiredDocType: 'college_id' },
      { name: 'Semester Marksheet / Transcript', type: 'document', description: 'Qualifying semester grade sheets', met: true, requiredDocType: 'marksheet' },
      { name: 'Govt Income Certificate', type: 'document', description: 'SDO / BDO issued income certificate', met: true, requiredDocType: 'income_cert' },
      { name: 'State Domicile Certificate', type: 'document', description: 'Resident proof of West Bengal', met: true, requiredDocType: 'domicile_cert' },
      { name: 'Aadhaar / National ID Proof', type: 'document', description: 'Verified national identity card', met: true, requiredDocType: 'aadhaar' },
    ],
  },
  {
    id: 'opp-reliance-2026',
    title: 'Reliance Foundation Undergraduate Scholarship',
    organization: 'Reliance Foundation',
    type: 'scholarship',
    reward: '₹2,00,000 ($2,400) Merit-cum-Means Grant',
    deadline: '2026-09-30',
    daysRemaining: 41,
    categoryTag: 'Merit-cum-Means / STEM',
    portalUrl: 'https://scholarships.reliancefoundation.org/ug-apply-2026',
    officialPdfUrl: 'https://scholarships.reliancefoundation.org/docs/RFUS_Guidelines_2026.pdf',
    pdfTitle: 'RFUS_2026_Official_Eligibility_Notification_Brochure.pdf',
    pdfExtractText: `RELIANCE FOUNDATION UNDERGRADUATE SCHOLARSHIPS 2026-27
OFFICIAL PROGRAMME GUIDELINES & ELIGIBILITY COHORT

Section 3.1: Academic Eligibility Criteria
- Candidate must be a resident Indian citizen enrolled full-time in 1st, 2nd, or 3rd year of undergraduate degree programme in an AICTE/UGC recognized college/institute.
- Minimum cumulative grade threshold: 7.5 CGPA out of 10.0 scale or 75% equivalent across preceding semesters.
- Special preference allocated to computer science, electronic engineering, emerging digital technology streams.

Section 4.2: Socio-Economic Threshold
- Total annual household income from all sources must NOT exceed ₹15,00,000 per annum (preference given to household income below ₹6,00,000).

Section 5.3: Mandatory Document Verification Package
1. Valid Official Student Identity Card / Active Enrollment ID issued by College.
2. Legible scanned copy of all preceding Semester Marksheets / Transcripts.
3. Government-issued Photo Identity Proof (Aadhaar Card / Passport).
4. Competent Authority Issued Family Income Certificate (Tehsildar / SDO / Form 16 / ITR of parents).`,
    summary: 'Prestigious scholarship providing up to ₹2,00,000 financial grant plus mentorship, career webinars, and alumni network access across all undergraduate STEM degrees.',
    minGpa: 7.5,
    maxFamilyIncome: 600000,
    eligibleDegrees: ['B.Tech', 'B.E', 'B.Sc Computer Science', 'BCA'],
    eligibleYears: ['1st Year', '2nd Year', '3rd Year'],
    requiredDocuments: ['College ID', 'Marksheet', 'Aadhaar', 'Income Certificate'],
    requirementsBreakdown: [
      { name: 'Undergraduate STEM Program', type: 'academic', description: 'Enrolled full-time in B.Tech / B.E. degree', met: true },
      { name: 'Minimum 7.5 GPA requirement', type: 'academic', description: 'Current GPA must be at least 7.5 / 10.0', met: true },
      { name: 'Income Threshold (≤ ₹6,00,000/yr)', type: 'financial', description: 'Annual household income under ₹6,00,000', met: true },
      { name: 'College ID Proof', type: 'document', description: 'Valid institute identification card', met: true, requiredDocType: 'college_id' },
      { name: 'Official Marksheet / Transcript', type: 'document', description: 'Transcripts of completed semesters', met: true, requiredDocType: 'marksheet' },
      { name: 'Aadhaar / Govt Photo ID', type: 'document', description: 'Valid national identity proof', met: true, requiredDocType: 'aadhaar' },
      { name: 'Annual Income Certificate', type: 'document', description: 'Tehsildar or Revenue Authority income slip', met: false, requiredDocType: 'income_cert' },
    ],
  },
  {
    id: 'opp-google-apac-2026',
    title: 'Google Generation Scholarship (APAC) 2026',
    organization: 'Google Education & Equity',
    type: 'scholarship',
    reward: '$2,500 USD Cash Grant + Virtual Leadership Summit',
    deadline: '2026-09-15',
    daysRemaining: 26,
    categoryTag: 'Diversity in Tech / Leadership',
    portalUrl: 'https://buildyourfuture.withgoogle.com/scholarships/generation-google-scholarship-apac',
    officialPdfUrl: 'https://buildyourfuture.withgoogle.com/static/pdfs/Generation_Google_APAC_Details.pdf',
    pdfTitle: 'Generation_Google_Scholarship_APAC_Rules_2026.pdf',
    pdfExtractText: `GENERATION GOOGLE SCHOLARSHIP (ASIA PACIFIC) 2026
EMPOWERING UNDERREPRESENTED LEADERS IN COMPUTER SCIENCE

Eligibility Requirements:
1. Currently enrolled as a full-time undergraduate student in Computer Science, Computer Engineering, or closely related technical field in an accredited university in APAC.
2. Exemplify strong academic record (demonstrated via official university transcripts).
3. Demonstrate a passion for improving representation of underrepresented groups in computer science and technology.
4. Upload comprehensive ATS-readable Resume highlighting technical projects and community leadership.
5. Provide a 2-essay response (Statement of Purpose / Diversity contribution).`,
    summary: 'Selected students receive $2,500 for the upcoming academic year and attend the Google APAC Virtual Student Retreat.',
    minGpa: 8.0,
    eligibleDegrees: ['B.Tech', 'B.E', 'B.S Computer Science', 'M.Sc'],
    eligibleYears: ['2nd Year', '3rd Year'],
    requiredDocuments: ['College ID', 'Marksheet', 'Resume', 'Statement of Purpose'],
    requirementsBreakdown: [
      { name: 'Computer Science & Tech Majors', type: 'academic', description: 'Enrolled in CS / IT / Software Eng program', met: true },
      { name: 'Strong Academic Record (≥ 8.0 GPA)', type: 'academic', description: 'Candidate maintains > 8.0 CGPA', met: true },
      { name: 'Current College ID Card', type: 'document', description: 'Proof of university enrollment', met: true, requiredDocType: 'college_id' },
      { name: 'Academic Transcripts', type: 'document', description: 'Certified semester grade sheets', met: true, requiredDocType: 'marksheet' },
      { name: 'Technical Resume / CV', type: 'document', description: 'Showcasing GitHub, projects, and skills', met: true, requiredDocType: 'resume' },
      { name: 'Statement of Purpose / Essay', type: 'document', description: '500-word essay on leadership & tech passion', met: true, requiredDocType: 'statement_of_purpose' },
    ],
  },
  {
    id: 'opp-amazon-sde-2026',
    title: 'Amazon Future Engineer SDE Summer Internship',
    organization: 'Amazon Development Centre',
    type: 'internship',
    reward: '₹1,10,000 / month Stipend + PPO Opportunity',
    deadline: '2026-10-10',
    daysRemaining: 51,
    categoryTag: 'Engineering / Software Development',
    portalUrl: 'https://amazon.jobs/en/jobs/AFE-SDE-INT-2026/summer-internship',
    officialPdfUrl: 'https://amazon.jobs/resources/AFE_Internship_Job_Description_2026.pdf',
    pdfTitle: 'Amazon_Future_Engineer_SDE_Intern_Spec.pdf',
    pdfExtractText: `AMAZON FUTURE ENGINEER SOFTWARE DEVELOPMENT ENGINEER INTERN (SUMMER 2026)
Location: Bangalore / Hyderabad / Seattle Remote

Basic Qualifications:
- Pursuing Bachelor's or Master's degree in Computer Science, Computer Engineering, or related fields graduating in 2027.
- Familiarity with one modern programming language (Java, C++, Python, TypeScript).
- Solid foundation in algorithms, data structures, and object-oriented design.
- Submission requirements: Current Resume/CV with project links, college ID verification, and up-to-date academic transcript.`,
    summary: '10-week summer internship working on high-scale distributed cloud systems with Amazon Web Services and Retail teams.',
    minGpa: 7.0,
    eligibleDegrees: ['B.Tech', 'B.E', 'Dual Degree'],
    eligibleYears: ['2nd Year', '3rd Year'],
    requiredDocuments: ['Resume', 'College ID', 'Marksheet'],
    requirementsBreakdown: [
      { name: 'Graduating Batch 2027', type: 'academic', description: 'Currently in 3rd year of undergraduate program', met: true },
      { name: 'Programming proficiency', type: 'academic', description: 'Python/TypeScript/DSA skills present in profile', met: true },
      { name: 'Updated Software Engineer Resume', type: 'document', description: 'ATS-formatted technical resume', met: true, requiredDocType: 'resume' },
      { name: 'College Student ID', type: 'document', description: 'Active student identification', met: true, requiredDocType: 'college_id' },
      { name: 'Semester Marksheet', type: 'document', description: 'Proof of enrolled coursework', met: true, requiredDocType: 'marksheet' },
    ],
  },
  {
    id: 'opp-tata-trust-2026',
    title: 'Tata Trusts Merit-cum-Means Engineering Fellowship',
    organization: 'Tata Community Trusts',
    type: 'fellowship',
    reward: '₹1,50,000 Direct Tuition Grant + Research Stipend',
    deadline: '2026-09-20',
    daysRemaining: 31,
    categoryTag: 'Merit-cum-Means Fellowship',
    portalUrl: 'https://tatatrusts.org/grants/individual/higher-education-fellowships',
    officialPdfUrl: 'https://tatatrusts.org/downloads/Tata_Trusts_Education_Rules_2026.pdf',
    pdfTitle: 'Tata_Trusts_Fellowship_Rules_2026.pdf',
    pdfExtractText: `TATA TRUSTS HIGHER EDUCATION GRANTS & FELLOWSHIPS 2026-27
Engineering and Technology Stream

Eligibility:
- Full-time Indian undergraduate engineering scholars with outstanding scholastic trajectory.
- Minimum CGPA 8.0 on a 10-point scale.
- Family income must be under ₹5,00,000 per annum verified through Tahsildar revenue certificate.
- Mandatory recommendation letter from Department Head or faculty advisor.`,
    summary: 'Annual grant honoring Sir Ratan Tata’s commitment to uplifting meritorious engineering students from economically modest backgrounds.',
    minGpa: 8.0,
    maxFamilyIncome: 500000,
    eligibleDegrees: ['B.Tech', 'B.E'],
    eligibleYears: ['2nd Year', '3rd Year', '4th Year'],
    requiredDocuments: ['College ID', 'Marksheet', 'Income Certificate', 'Recommendation Letter', 'Aadhaar'],
    requirementsBreakdown: [
      { name: 'Minimum 8.0 CGPA', type: 'academic', description: 'Candidate GPA meets Tata Trust standard', met: true },
      { name: 'Income Threshold (≤ ₹5,00,000)', type: 'financial', description: 'Household income within cap', met: true },
      { name: 'College ID', type: 'document', description: 'Enrolled university ID', met: true, requiredDocType: 'college_id' },
      { name: 'Transcript / Marksheet', type: 'document', description: 'Semester grade sheets', met: true, requiredDocType: 'marksheet' },
      { name: 'Faculty Recommendation Letter', type: 'document', description: 'Endorsement from HOD or Professor', met: true, requiredDocType: 'recommendation_letter' },
      { name: 'Govt Income Certificate', type: 'document', description: 'Official income proof', met: false, requiredDocType: 'income_cert' },
    ],
  },
  {
    id: 'opp-sih-2026',
    title: 'Smart India AI Innovation & Hackathon Grant',
    organization: 'Ministry of Education & AICTE',
    type: 'hackathon',
    reward: '₹1,00,000 Grand Prize + Incubation Seed Fund',
    deadline: '2026-10-25',
    daysRemaining: 66,
    categoryTag: 'Govt Scheme / National Innovation',
    portalUrl: 'https://sih.gov.in/challenge-2026-portal',
    officialPdfUrl: 'https://sih.gov.in/assets/SIH_2026_Team_Guidelines.pdf',
    pdfTitle: 'SIH_2026_Problem_Statements_Guidelines.pdf',
    pdfExtractText: `SMART INDIA INNOVATION CHALLENGE & NATIONAL HACKATHON 2026
Student Eligibility & Document Submission Guidelines:
- Team Leader and all 6 team members must be active regular undergraduate students.
- Submission requires institutional Bonafide / College ID confirmation.
- Resume and technical skillset overview of team members.`,
    summary: 'Nationwide initiative providing students a platform to solve pressing challenges of ministries, departments, and leading industries.',
    minGpa: 6.0,
    eligibleDegrees: ['B.Tech', 'B.E', 'B.Sc', 'BCA', 'MCA'],
    eligibleYears: ['1st Year', '2nd Year', '3rd Year', '4th Year'],
    requiredDocuments: ['College ID', 'Resume', 'Marksheet'],
    requirementsBreakdown: [
      { name: 'Enrolled in Higher Education', type: 'academic', description: 'Verified college student', met: true },
      { name: 'College ID Verification', type: 'document', description: 'Institute ID card', met: true, requiredDocType: 'college_id' },
      { name: 'Student Resume', type: 'document', description: 'Technical profile', met: true, requiredDocType: 'resume' },
    ],
  },
  {
    id: 'opp-pmsss-2026',
    title: 'Prime Minister’s Special Scholarship Scheme (PMSSS)',
    organization: 'AICTE Govt of India',
    type: 'government_scheme',
    reward: '₹1,25,000 / yr Full Maintenance Allowance + College Fees',
    deadline: '2026-09-12',
    daysRemaining: 23,
    categoryTag: 'Government Welfare Scheme',
    portalUrl: 'https://aicte-india.org/pmsss-online-2026',
    officialPdfUrl: 'https://aicte-india.org/downloads/PMSSS_Manual_2026.pdf',
    pdfTitle: 'PMSSS_2026_AICTE_Standard_Operating_Procedure.pdf',
    pdfExtractText: `PRIME MINISTER SPECIAL SCHOLARSHIP SCHEME (PMSSS)
Government of India / AICTE

Mandatory Documents to be Uploaded for DBT verification:
1. Aadhaar Card
2. 12th Standard Passing Certificate & Marksheet
3. Valid Domicile Certificate issued by Competent Authority
4. Family Income Certificate (less than ₹8,00,000 per annum)
5. College Bonafide Letter`,
    summary: 'Central government scheme providing direct scholarship disbursal for tuition, hostel, and study material to meritorious students.',
    minGpa: 7.0,
    maxFamilyIncome: 800000,
    eligibleDegrees: ['B.Tech', 'B.Sc', 'B.Pharm', 'B.A'],
    eligibleYears: ['1st Year', '2nd Year', '3rd Year'],
    requiredDocuments: ['Aadhaar', 'Marksheet', 'Income Certificate', 'Domicile Certificate'],
    requirementsBreakdown: [
      { name: 'Family Income < ₹8 Lakhs', type: 'financial', description: 'Income within government slab', met: true },
      { name: 'Aadhaar Card', type: 'document', description: 'Verified national ID', met: true, requiredDocType: 'aadhaar' },
      { name: 'Semester / 12th Marksheet', type: 'document', description: 'Academic certificates', met: true, requiredDocType: 'marksheet' },
      { name: 'Income Certificate', type: 'document', description: 'Tehsildar income certificate', met: false, requiredDocType: 'income_cert' },
      { name: 'Domicile Certificate', type: 'document', description: 'State domicile proof', met: false, requiredDocType: 'domicile_cert' },
    ],
  },
];
