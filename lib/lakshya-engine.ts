export type Stream = 'Science' | 'Commerce' | 'Arts' | 'Diploma' | 'Other'
export type EducationLevel = '11th Standard' | '12th Standard' | 'Diploma'

export type Area =
  | 'Software & Coding'
  | 'AI & Data'
  | 'Cybersecurity & Logic'
  | 'Electronics & Robotics'
  | 'Process & Manufacturing'
  | 'Medicines & Health Science'
  | 'Finance & Markets'
  | 'Business & Leadership'
  | 'Life Sciences & Research'
  | 'Agriculture & Sustainability'
  | 'Architecture & Design'
  | 'Humanities & Society'
  | 'Clinical & Allied Healthcare'

export type Programme = {
  id: string
  name: string
  group: string
  description: string
  learn: string
  work: string
  careers: string[]
  areas: Area[]
  streams: string[]
  eligibility: string
  verify?: boolean
}

const S = ['PCMC', 'PCMB', 'PCM']
const H = ['PCMB', 'PCB']
const COM = ['Commerce']
const ARTS = ['Arts']
const DIP = ['Diploma – Computer Science', 'Diploma – Mechanical', 'Diploma – Electrical', 'Diploma – Electronics', 'Other Diploma Branch']
const UG = ['UG']

export const programmes: Programme[] = [
  { id: 'cse', name: 'B.E./B.Tech in Computer Science & Engineering', group: 'Engineering', description: 'Build the software, systems and computing foundations behind digital products.', learn: 'Programming, algorithms, software design and computer systems.', work: 'Create apps, websites and software tools; test and improve digital systems.', careers: ['Software developer', 'Systems engineer', 'Product engineer'], areas: ['Software & Coding', 'Cybersecurity & Logic'], streams: [...S, ...DIP], eligibility: 'PUC science with Mathematics for standard entry; diploma holders may have a related-branch lateral-entry route. Entrance and subject rules vary by institution.', verify: true },
  { id: 'aiml', name: 'B.E./B.Tech in Computer Science & Engineering (AI & Machine Learning)', group: 'Engineering', description: 'Explore how computers learn patterns and make useful predictions.', learn: 'Programming, mathematics, statistics and machine-learning methods.', work: 'Train and evaluate models that classify images, understand text or forecast outcomes.', careers: ['Machine-learning engineer', 'AI developer', 'Applied researcher'], areas: ['AI & Data', 'Software & Coding'], streams: [...S, ...DIP], eligibility: 'Usually requires Mathematics and Physics for engineering entry; diploma lateral entry depends on branch and institution.', verify: true },
  { id: 'ai', name: 'B.E./B.Tech in Artificial Intelligence', group: 'Engineering', description: 'Design intelligent tools that help people solve complex problems.', learn: 'Computing, data, algorithms and responsible AI applications.', work: 'Prototype intelligent features and test how they perform in real settings.', careers: ['AI engineer', 'AI product associate', 'Research assistant'], areas: ['AI & Data', 'Software & Coding'], streams: [...S, ...DIP], eligibility: 'Usually requires Mathematics and Physics for engineering entry; confirm the current entrance and institution rules.', verify: true },
  { id: 'datasci', name: 'B.E./B.Tech in Data Science', group: 'Engineering & Computing', description: 'Turn information into evidence that helps people make better decisions.', learn: 'Statistics, coding, data visualisation and analytical methods.', work: 'Find patterns in data, explain what they mean and support better decisions.', careers: ['Data analyst', 'Data scientist', 'Business intelligence associate'], areas: ['AI & Data', 'Cybersecurity & Logic'], streams: [...S, ...H, ...DIP, ...COM, ...ARTS], eligibility: 'Engineering entry usually needs Mathematics and Physics; degree-level routes and diploma lateral entry vary by institution.', verify: true },
  { id: 'mechanical', name: 'B.E./B.Tech in Mechanical Engineering', group: 'Engineering', description: 'Understand how machines and products are designed, made and improved.', learn: 'Mechanics, materials, manufacturing and product design.', work: 'Design, test or improve machines, devices and production processes.', careers: ['Mechanical engineer', 'Product designer', 'Manufacturing engineer'], areas: ['Process & Manufacturing', 'Electronics & Robotics'], streams: [...S, ...DIP], eligibility: 'PUC science with Mathematics for standard entry; diploma lateral entry commonly requires a related branch. Confirm institutional rules.', verify: true },
  { id: 'electrical', name: 'B.E./B.Tech in Electrical Engineering', group: 'Engineering', description: 'Work with the systems that generate, move and use electrical power.', learn: 'Circuits, electrical machines, power systems and control.', work: 'Plan, test or maintain electrical systems and automation equipment.', careers: ['Electrical engineer', 'Power systems associate', 'Automation engineer'], areas: ['Electronics & Robotics', 'Process & Manufacturing'], streams: [...S, ...DIP], eligibility: 'PUC science with Mathematics for standard entry; diploma lateral entry depends on branch and the institution.', verify: true },
  { id: 'electronics', name: 'B.E./B.Tech in Electronics & Communication Engineering', group: 'Engineering', description: 'Explore the electronic components that connect devices and people.', learn: 'Circuits, embedded systems, signals and communication networks.', work: 'Build or test electronic devices, connected systems and communications tools.', careers: ['Electronics engineer', 'Embedded systems developer', 'Network engineer'], areas: ['Electronics & Robotics', 'Software & Coding'], streams: [...S, ...DIP], eligibility: 'PUC science with Mathematics for standard entry; lateral-entry branch conditions are institution-specific.', verify: true },
  { id: 'civil', name: 'B.E./B.Tech in Civil Engineering', group: 'Engineering', description: 'Help plan and build the places and infrastructure communities rely on.', learn: 'Structures, construction, materials and environmental planning.', work: 'Design, inspect or coordinate buildings, roads and public infrastructure.', careers: ['Civil engineer', 'Site engineer', 'Urban infrastructure associate'], areas: ['Process & Manufacturing', 'Agriculture & Sustainability'], streams: [...S, ...DIP], eligibility: 'Science with Mathematics for standard engineering entry; lateral entry depends on diploma branch and institution.', verify: true },
  { id: 'bpharm', name: 'Bachelor of Pharmacy (B.Pharm)', group: 'Pharmaceutical Sciences', description: 'Study medicines, how they work and how they are made and used safely.', learn: 'Pharmaceutical chemistry, drug action, dosage and quality practices.', work: 'Support medicine development, quality, dispensing or patient education.', careers: ['Pharmacist', 'Drug safety associate', 'Pharmaceutical researcher'], areas: ['Medicines & Health Science', 'Life Sciences & Research'], streams: [...S, ...H], eligibility: 'Typically requires Physics and Chemistry plus Biology or Mathematics; current regulator and institution rules must be checked.', verify: true },
  { id: 'dpharm', name: 'Diploma in Pharmacy (D.Pharm)', group: 'Pharmaceutical Sciences', description: 'A diploma route focused on medicines and responsible pharmacy practice.', learn: 'Medicine basics, dispensing, pharmacy practice and patient safety.', work: 'Assist with safe dispensing and medicine-related services after required registration.', careers: ['Pharmacy assistant', 'Community pharmacy professional'], areas: ['Medicines & Health Science', 'Clinical & Allied Healthcare'], streams: [...S, ...H], eligibility: 'Usually requires Physics, Chemistry and Biology or Mathematics in PUC; verify current PCI and institution requirements.', verify: true },
  { id: 'mbbs', name: 'MBBS', group: 'Medical', description: 'Train to become a doctor who diagnoses and treats people with illness or injury.', learn: 'Human biology, disease, clinical skills and supervised patient care.', work: 'Examine patients, make diagnoses and plan treatment with a medical team.', careers: ['Doctor', 'Medical officer', 'Specialist after postgraduate training'], areas: ['Clinical & Allied Healthcare', 'Medicines & Health Science'], streams: H, eligibility: 'Requires Physics, Chemistry and Biology, qualifying marks and current NEET-UG eligibility; admissions and age rules must be verified.', verify: true },
  { id: 'bds', name: 'BDS / Dental', group: 'Medical', description: 'Learn to care for teeth, gums and oral health.', learn: 'Oral biology, dental procedures, diagnosis and patient care.', work: 'Assess oral health and provide dental care under professional standards.', careers: ['Dentist', 'Dental surgeon', 'Oral health educator'], areas: ['Clinical & Allied Healthcare', 'Medicines & Health Science'], streams: H, eligibility: 'Requires Physics, Chemistry and Biology, qualifying marks and current NEET-UG eligibility; verify the latest counselling rules.', verify: true },
  { id: 'nursing', name: 'Nursing', group: 'Medical & Care', description: 'Support people through treatment, recovery and ongoing health needs.', learn: 'Nursing practice, patient safety, anatomy and communication.', work: 'Monitor patients, provide care and coordinate with healthcare teams.', careers: ['Registered nurse', 'Community health nurse', 'Clinical nurse'], areas: ['Clinical & Allied Healthcare', 'Medicines & Health Science'], streams: H, eligibility: 'Science prerequisites, age and registration rules vary by programme and institution; verify current INC and state requirements.', verify: true },
  { id: 'physiotherapy', name: 'Physiotherapy', group: 'Allied Healthcare', description: 'Help people improve movement and recover after illness or injury.', learn: 'Anatomy, movement, rehabilitation and therapeutic exercise.', work: 'Assess movement and guide people through recovery plans.', careers: ['Physiotherapist', 'Rehabilitation associate', 'Sports therapy professional'], areas: ['Clinical & Allied Healthcare', 'Medicines & Health Science'], streams: H, eligibility: 'Usually requires Physics, Chemistry and Biology; confirm current university and state eligibility.', verify: true },
  { id: 'mlt', name: 'Medical Laboratory Technology', group: 'Allied Healthcare', description: 'Help healthcare teams understand what is happening inside the body through lab tests.', learn: 'Laboratory methods, clinical biochemistry, microbiology and safety.', work: 'Process and analyse samples that support diagnosis and care.', careers: ['Medical lab technologist', 'Lab quality associate', 'Diagnostic laboratory professional'], areas: ['Clinical & Allied Healthcare', 'Life Sciences & Research'], streams: H, eligibility: 'Usually requires Biology-based science; subject and practical requirements vary by institution.', verify: true },
  { id: 'radiology', name: 'Radiology & Imaging Technology', group: 'Allied Healthcare', description: 'Use imaging equipment to help clinicians see inside the body.', learn: 'Imaging science, anatomy, equipment operation and patient safety.', work: 'Prepare patients and operate imaging technology under clinical protocols.', careers: ['Radiology technologist', 'Imaging associate', 'Radiography professional'], areas: ['Clinical & Allied Healthcare', 'Electronics & Robotics'], streams: H, eligibility: 'Science prerequisites and programme recognition requirements vary; confirm with the institution.', verify: true },
  { id: 'ott', name: 'Operation Theatre Technology', group: 'Allied Healthcare', description: 'Help prepare safe, organised operating rooms and support surgical teams.', learn: 'Theatre procedures, equipment, infection control and patient safety.', work: 'Prepare equipment and support the operating team before and during procedures.', careers: ['Operation theatre technologist', 'Surgical services associate'], areas: ['Clinical & Allied Healthcare', 'Electronics & Robotics'], streams: H, eligibility: 'Usually a Biology-based science route; check institution, state and current programme recognition requirements.', verify: true },
  { id: 'optometry', name: 'Optometry', group: 'Allied Healthcare', description: 'Study vision and help people understand and care for their eyesight.', learn: 'Eye anatomy, vision assessment, optics and patient support.', work: 'Perform vision assessments and support eye-care services.', careers: ['Optometrist', 'Vision care professional', 'Optical services associate'], areas: ['Clinical & Allied Healthcare', 'Electronics & Robotics'], streams: H, eligibility: 'Science subject requirements vary by institution; confirm current admission and registration rules.', verify: true },
  { id: 'biotech', name: 'Biotechnology', group: 'Life Sciences', description: 'Use biology and technology to develop useful products and discoveries.', learn: 'Cell biology, genetics, laboratory methods and biotechnology.', work: 'Run experiments and support research or production in labs.', careers: ['Biotechnologist', 'Research assistant', 'Quality control analyst'], areas: ['Life Sciences & Research', 'Medicines & Health Science'], streams: [...H, ...S], eligibility: 'Typically open to Biology or science combinations; programme-specific subject and marks rules apply.', verify: true },
  { id: 'agriculture', name: 'B.Sc. Agriculture', group: 'Life Sciences & Agriculture', description: 'Explore crops, soil, food systems and ways to support farmers and communities.', learn: 'Crop science, soil, sustainable agriculture and farm systems.', work: 'Support farm planning, agricultural research or sustainable production.', careers: ['Agriculture officer', 'Agronomist', 'Farm systems specialist'], areas: ['Agriculture & Sustainability', 'Life Sciences & Research'], streams: H, eligibility: 'Shown for Biology-based combinations under the requested PCMB/PCB rule. Subject combinations and entrance routes vary by state and university; check current ICAR/state counselling rules.', verify: true },
  { id: 'bsc', name: 'Core Science – B.Sc.', group: 'Science & Research', description: 'Go deeper into a science subject and learn how evidence is built.', learn: 'Choose a major such as mathematics, physics, chemistry or biology.', work: 'Conduct experiments, analyse evidence or continue to advanced study.', careers: ['Research assistant', 'Science educator', 'Laboratory analyst'], areas: ['Life Sciences & Research', 'AI & Data'], streams: [...H, ...S], eligibility: 'Required PUC subjects depend on the selected B.Sc. major and institution.', verify: true },
  { id: 'bcom', name: 'B.Com', group: 'Commerce & Finance', description: 'Understand how organisations track money and make financial decisions.', learn: 'Accounting, business, tax, finance and commercial practice.', work: 'Analyse records, support accounts and help organisations plan finances.', careers: ['Accountant', 'Financial operations associate', 'Tax assistant'], areas: ['Finance & Markets', 'Business & Leadership'], streams: [...COM, ...ARTS, ...S, ...H], eligibility: 'Subject prerequisites vary by college; Arts and Science applicants may be accepted by some institutions. Verify current college eligibility.', verify: true },
  { id: 'bba', name: 'BBA', group: 'Management', description: 'Explore how teams, services and businesses are organised and improved.', learn: 'Management, marketing, operations, finance and communication.', work: 'Coordinate projects, study customer needs and support business decisions.', careers: ['Business associate', 'Marketing coordinator', 'Operations executive'], areas: ['Business & Leadership', 'Finance & Markets'], streams: [...COM, ...ARTS, ...S, ...H, 'Other'], eligibility: 'Generally open across streams, but minimum marks and entrance requirements vary by institution.', verify: true },
  { id: 'bca', name: 'BCA', group: 'Computer Applications', description: 'Learn how software and computer applications are designed and used.', learn: 'Programming, databases, computer systems and application development.', work: 'Build, test and support software applications and digital services.', careers: ['Application developer', 'QA tester', 'IT support analyst'], areas: ['Software & Coding', 'AI & Data'], streams: [...COM, ...ARTS, ...S, ...H, ...DIP, 'Other'], eligibility: 'Maths requirements vary by university; some accept non-mathematics students with bridge courses. Verify the current college prospectus.', verify: true },
  { id: 'ba', name: 'BA', group: 'Arts & Humanities', description: 'Explore people, ideas, language and the forces that shape society.', learn: 'Subjects such as psychology, history, economics, political science or literature.', work: 'Research, communicate, understand communities or prepare for further study.', careers: ['Research associate', 'Writer or communicator', 'Public service candidate'], areas: ['Humanities & Society', 'Business & Leadership'], streams: [...ARTS, ...COM, ...S, ...H, 'Other'], eligibility: 'Entry requirements depend on the selected subject combination and college; check specific programme rules.', verify: true },
  { id: 'ca', name: 'Chartered Accountancy (CA)', group: 'Professional Qualification', description: 'A professional pathway for people drawn to accounting, audit and financial rules.', learn: 'Accounting, audit, taxation, business law and financial reporting.', work: 'Review financial information, support audits and advise organisations.', careers: ['Chartered accountant', 'Auditor', 'Tax adviser'], areas: ['Finance & Markets', 'Cybersecurity & Logic'], streams: [...COM, ...ARTS, ...S, ...H], eligibility: 'Foundation-entry route is generally open after Class 12, with registration and staged examinations governed by ICAI. Confirm current rules.', verify: true },
  { id: 'cma', name: 'Cost & Management Accounting (CMA)', group: 'Professional Qualification', description: 'Focus on how organisations plan costs, budgets and business performance.', learn: 'Cost accounting, planning, analysis and management decisions.', work: 'Help teams understand costs and make better operating or financial plans.', careers: ['Cost accountant', 'Management accounting associate', 'Financial planner'], areas: ['Finance & Markets', 'Business & Leadership'], streams: [...COM, ...ARTS, ...S, ...H], eligibility: 'CMA foundation entry is generally after Class 12 under ICMAI rules; verify current registration and exam requirements.', verify: true },
  { id: 'cs', name: 'Company Secretary (CS)', group: 'Professional Qualification', description: 'Learn how companies follow rules, hold meetings and make accountable decisions.', learn: 'Company law, governance, compliance and corporate practice.', work: 'Help organisations meet legal requirements and maintain good governance.', careers: ['Company secretary', 'Governance associate', 'Compliance professional'], areas: ['Business & Leadership', 'Finance & Markets'], streams: [...COM, ...ARTS, ...S, ...H], eligibility: 'CSEET/Foundation entry routes and exemptions are governed by ICSI and can change; verify current requirements.', verify: true },
  { id: 'architecture', name: 'Architecture', group: 'Design & Built Environment', description: 'Design places and buildings that work well for people and communities.', learn: 'Design, drawing, structures, materials and spatial planning.', work: 'Develop building concepts and coordinate details with clients and technical teams.', careers: ['Architect after registration', 'Design associate', 'Urban design assistant'], areas: ['Architecture & Design', 'Process & Manufacturing'], streams: S, eligibility: 'Usually requires Physics and Mathematics plus the required additional subject(s); NATA/JEE and Council of Architecture rules may apply. Verify.', verify: true },
  { id: 'mba', name: 'MBA', group: 'Postgraduate', description: 'Build on a completed degree to explore management, strategy or a business specialisation.', learn: 'Choose a focus such as marketing, finance, operations, people or strategy.', work: 'Analyse business challenges, coordinate teams and support organisational decisions.', careers: ['Business manager', 'Consultant', 'Product or operations lead'], areas: ['Business & Leadership', 'Finance & Markets'], streams: UG, eligibility: 'Requires a recognised bachelor’s degree; entrance tests, marks and work experience depend on the school and programme.', verify: true },
  { id: 'mca', name: 'MCA', group: 'Postgraduate', description: 'Deepen computing skills after an undergraduate degree and prepare for advanced IT work.', learn: 'Software development, systems, data and advanced computing.', work: 'Design and build software systems or specialise in an IT area.', careers: ['Software engineer', 'Systems analyst', 'Application developer'], areas: ['Software & Coding', 'AI & Data'], streams: UG, eligibility: 'Requires a recognised bachelor’s degree. Mathematics requirements differ by institution and current AICTE/university rules.', verify: true },
  { id: 'msc-data', name: 'M.Sc. Data Science', group: 'Postgraduate', description: 'Specialise in data analysis and modelling after a relevant undergraduate degree.', learn: 'Statistics, data systems, programming and research methods.', work: 'Analyse complex datasets and communicate evidence-based findings.', careers: ['Data scientist', 'Research analyst', 'Data engineer'], areas: ['AI & Data', 'Cybersecurity & Logic'], streams: UG, eligibility: 'Usually requires a relevant bachelor’s degree and quantitative preparation; institution-specific subject rules apply.', verify: true },
  { id: 'msc-life', name: 'M.Sc. Life Sciences', group: 'Postgraduate', description: 'Continue into advanced study or research in biological and health-related sciences.', learn: 'Advanced biology, laboratory techniques and research methods.', work: 'Support scientific research, laboratory analysis or further doctoral study.', careers: ['Research associate', 'Lab scientist', 'Science educator'], areas: ['Life Sciences & Research', 'Medicines & Health Science'], streams: UG, eligibility: 'Usually requires a relevant life-science bachelor’s degree; subject-specific requirements apply.', verify: true },
  { id: 'btech-cse-ai-ds', name: 'B.E./B.Tech in Computer Science & Engineering (AI & Data Science)', group: 'Engineering', description: 'Combine computing, artificial intelligence and data analysis to build useful intelligent systems.', learn: 'Programming, statistics, data systems and machine-learning foundations.', work: 'Develop data-driven software and evaluate AI applications.', careers: ['Data engineer', 'AI developer', 'Analytics engineer'], areas: ['AI & Data', 'Software & Coding'], streams: S, eligibility: 'The supplied programme list includes this B.E./B.Tech option. Mathematics, entrance and institution-specific admission rules must be confirmed.', verify: true },
  { id: 'eee', name: 'B.E./B.Tech in Electrical & Electronics Engineering', group: 'Engineering', description: 'Study electrical power systems alongside electronics, control and automation.', learn: 'Electrical machines, circuits, power systems and control.', work: 'Design, test or maintain power and electronic systems.', careers: ['Electrical engineer', 'Control systems engineer', 'Power systems associate'], areas: ['Electronics & Robotics', 'Process & Manufacturing'], streams: S, eligibility: 'The supplied programme list includes this B.E./B.Tech option. Mathematics, entrance and institution-specific admission rules must be confirmed.', verify: true },
  { id: 'pharmeng', name: 'B.E./B.Tech in Pharmaceutical Engineering', group: 'Engineering', description: 'Explore the engineering systems used to develop and manufacture pharmaceutical products.', learn: 'Process engineering, pharmaceutical production, quality and safety.', work: 'Improve manufacturing processes and quality systems in regulated environments.', careers: ['Process engineer', 'Pharmaceutical manufacturing associate', 'Quality engineer'], areas: ['Process & Manufacturing', 'Medicines & Health Science'], streams: S, eligibility: 'The supplied programme list includes this option. Confirm its current approval, entry subjects and availability with admissions.', verify: true },
  { id: 'ai-robotics', name: 'B.E./B.Tech in Artificial Intelligence & Robotics', group: 'Engineering', description: 'Bring intelligent software and robotic systems together to solve practical problems.', learn: 'Programming, sensors, control, robotics and machine learning.', work: 'Prototype and test robotic systems that sense and respond to their surroundings.', careers: ['Robotics engineer', 'Automation developer', 'AI systems associate'], areas: ['Electronics & Robotics', 'AI & Data'], streams: S, eligibility: 'Marked as a new 2027–28 programme in the supplied concept list. Admissions must confirm approval and availability before relying on it.', verify: true },
  { id: 'cybersecurity', name: 'B.E./B.Tech in Cybersecurity', group: 'Engineering', description: 'Learn how to protect software, networks and information from digital threats.', learn: 'Computer systems, secure software, networks and risk management.', work: 'Assess security controls and help teams reduce technical risk.', careers: ['Security analyst', 'Cybersecurity engineer', 'Network security associate'], areas: ['Cybersecurity & Logic', 'Software & Coding'], streams: S, eligibility: 'Marked as a new 2027–28 programme in the supplied concept list. Admissions must confirm approval and availability before relying on it.', verify: true },
  { id: 'iot-blockchain', name: 'B.E./B.Tech in Internet of Things (IoT) & Blockchain Technology', group: 'Engineering', description: 'Connect physical devices to digital systems and explore secure ways to record their data.', learn: 'Embedded systems, connected devices, networks and distributed ledgers.', work: 'Build connected-device prototypes and support secure data workflows.', careers: ['IoT developer', 'Embedded systems engineer', 'Connected systems associate'], areas: ['Electronics & Robotics', 'Software & Coding'], streams: S, eligibility: 'Marked as a new 2027–28 programme in the supplied concept list. Admissions must confirm approval and availability before relying on it.', verify: true },
  { id: 'bcom-professional', name: 'B.Com Professional', group: 'Commerce & Finance', description: 'Build a broad foundation in accounting, finance and professional business practice.', learn: 'Accounting, taxation, financial reporting and business operations.', work: 'Support financial records, reporting and business administration.', careers: ['Accounts executive', 'Tax associate', 'Finance operations analyst'], areas: ['Finance & Markets', 'Business & Leadership'], streams: [...COM, ...ARTS, ...S, ...H, 'Other'], eligibility: 'The supplied programme list includes this course. Confirm current subject and admission requirements with the college.', verify: true },
  { id: 'bcom-investment-banking', name: 'B.Com Investment Banking', group: 'Commerce & Finance', description: 'Explore financial markets, investment analysis and how organisations raise capital.', learn: 'Accounting, corporate finance, valuation and market fundamentals.', work: 'Research financial information and support transaction or investment teams.', careers: ['Investment banking analyst', 'Financial research associate', 'Corporate finance analyst'], areas: ['Finance & Markets', 'AI & Data'], streams: [...COM, ...ARTS, ...S, ...H, 'Other'], eligibility: 'The supplied programme list includes this course. Confirm current subject and admission requirements with the college.', verify: true },
  { id: 'bcom-strategic-finance', name: 'B.Com Strategic Finance', group: 'Commerce & Finance', description: 'Use financial information to support planning and long-term business decisions.', learn: 'Financial analysis, planning, accounting and business strategy.', work: 'Prepare insights that help organisations budget and make financial decisions.', careers: ['Financial analyst', 'Planning associate', 'Corporate finance executive'], areas: ['Finance & Markets', 'Business & Leadership'], streams: [...COM, ...ARTS, ...S, ...H, 'Other'], eligibility: 'The supplied programme list includes this course. Confirm current subject and admission requirements with the college.', verify: true },
  { id: 'bcom-industry', name: 'B.Com Industry Integrated', group: 'Commerce & Finance', description: 'Study commerce with applied, industry-oriented learning and practical business context.', learn: 'Accounting, finance, business systems and applied projects.', work: 'Apply commerce knowledge in business operations and finance teams.', careers: ['Business operations associate', 'Accounts analyst', 'Finance executive'], areas: ['Finance & Markets', 'Business & Leadership'], streams: [...COM, ...ARTS, ...S, ...H, 'Other'], eligibility: 'The supplied programme list includes this course. Confirm current subject and admission requirements with the college.', verify: true },
  { id: 'bba-analytics', name: 'BBA Business Analytics', group: 'Management', description: 'Combine business fundamentals with data-informed decision making.', learn: 'Management, statistics, business intelligence and analytics tools.', work: 'Translate business data into insights for teams and organisations.', careers: ['Business analyst', 'Operations analyst', 'Marketing insights associate'], areas: ['Business & Leadership', 'AI & Data', 'Finance & Markets'], streams: [...COM, ...ARTS, ...S, ...H, 'Other'], eligibility: 'The supplied programme list includes this course. Confirm current subject and admission requirements with the college.', verify: true },
  { id: 'integrated-bba-mba', name: 'Integrated BBA–MBA', group: 'Management', description: 'A combined undergraduate and postgraduate management pathway listed in the supplied concept document.', learn: 'Business foundations, leadership, strategy and management practice.', work: 'Progress from foundational business learning into advanced management study.', careers: ['Business manager', 'Management consultant', 'Operations lead'], areas: ['Business & Leadership', 'Finance & Markets'], streams: [...COM, ...ARTS, ...S, ...H, 'Other'], eligibility: 'The supplied programme list includes this course. Confirm the integrated structure, duration and current admission requirements with the college.', verify: true },
  { id: 'veterinary', name: 'B.V.Sc. & A.H. Veterinary Science', group: 'Veterinary Sciences', description: 'Study animal health, veterinary medicine and the care of animals and livestock.', learn: 'Animal biology, diseases, diagnosis, treatment and veterinary practice.', work: 'Support animal health and welfare in clinics, farms or public services.', careers: ['Veterinary doctor', 'Animal health officer', 'Veterinary researcher'], areas: ['Clinical & Allied Healthcare', 'Life Sciences & Research'], streams: H, eligibility: 'Shown for Biology-based combinations under the requested PCMB/PCB rule. Entrance, subject and counselling requirements must be confirmed with the current veterinary admissions authority.', verify: true },
]

const ENGINEERING_PROGRAMME_IDS = ['cse', 'aiml', 'ai', 'datasci', 'mechanical', 'electrical', 'electronics', 'civil', 'btech-cse-ai-ds', 'eee', 'pharmeng', 'ai-robotics', 'cybersecurity', 'iot-blockchain']
const PHARMACY_PROGRAMME_IDS = ['bpharm', 'dpharm']
const BCOM_PROGRAMME_IDS = ['bcom', 'bcom-professional', 'bcom-investment-banking', 'bcom-strategic-finance', 'bcom-industry']
const PROGRAMMES_BY_SUBJECT: Record<string, Set<string>> = {
  PCMC: new Set([...ENGINEERING_PROGRAMME_IDS, 'architecture', ...PHARMACY_PROGRAMME_IDS, 'bsc', 'bba', ...BCOM_PROGRAMME_IDS]),
  PCMB: new Set([...ENGINEERING_PROGRAMME_IDS, 'mbbs', 'bds', 'nursing', ...PHARMACY_PROGRAMME_IDS, 'agriculture', 'biotech', 'bsc']),
  Commerce: new Set([...BCOM_PROGRAMME_IDS, 'bba', 'bca', 'ba', 'ca', 'cs', 'cma']),
  Arts: new Set(['ba', ...BCOM_PROGRAMME_IDS, 'bba', 'bca', 'ca']),
  Diploma: new Set(ENGINEERING_PROGRAMME_IDS),
}

export const careerFields = [
  { title: 'Engineering & making', area: 'Process & Manufacturing' as Area, icon: '⌘', note: 'Design the systems and things people rely on.' },
  { title: 'Medical science', area: 'Medicines & Health Science' as Area, icon: '✳', note: 'Understand medicines, treatments and health science.' },
  { title: 'Allied healthcare', area: 'Clinical & Allied Healthcare' as Area, icon: '＋', note: 'Put science and care into practice.' },
  { title: 'Finance & commerce', area: 'Finance & Markets' as Area, icon: '↗', note: 'Make sense of money and markets.' },
  { title: 'Business & management', area: 'Business & Leadership' as Area, icon: '◌', note: 'Bring people and ideas together.' },
  { title: 'Software & coding', area: 'Software & Coding' as Area, icon: '⌘', note: 'Create useful digital tools.' },
  { title: 'AI & data', area: 'AI & Data' as Area, icon: '◉', note: 'Find patterns and build intelligent tools.' },
  { title: 'Cybersecurity & logic', area: 'Cybersecurity & Logic' as Area, icon: '⌁', note: 'Solve puzzles and protect digital systems.' },
  { title: 'Electronics & robotics', area: 'Electronics & Robotics' as Area, icon: '＋', note: 'Build devices, circuits and smart machines.' },
  { title: 'Architecture & design', area: 'Architecture & Design' as Area, icon: '↗', note: 'Shape spaces and products for people.' },
  { title: 'Science & research', area: 'Life Sciences & Research' as Area, icon: '◉', note: 'Ask questions and test what is true.' },
  { title: 'Agriculture', area: 'Agriculture & Sustainability' as Area, icon: '⌁', note: 'Improve food and farming systems.' },
  { title: 'Arts & humanities', area: 'Humanities & Society' as Area, icon: '↝', note: 'Understand people, culture and ideas.' },
]

export type Question = {
  id: string
  text: string
  section: 'interests' | 'scenarios' | 'strengths' | 'followup'
  kind: 'scale' | 'choice'
  options?: { label: string; map: Partial<Record<Area, number>> }[]
  map?: Partial<Record<Area, number>>
  programmes?: string[]
  streams?: string[]
  explanation: string
  strengthKey?: string
  programmeId?: string
  programmeName?: string
}

const q = (id: string, text: string, map: Partial<Record<Area, number>>, explanation: string, programmes?: string[]): Question => ({ id, text, map, section: 'interests', kind: 'scale', programmes, explanation })
const scenario = (id: string, text: string, options: Question['options'], explanation: string): Question => ({ id, text, options, section: 'scenarios', kind: 'choice', explanation })
const strength = (id: string, text: string, strengthKey: string): Question => ({ id, text, section: 'strengths', kind: 'scale', strengthKey, explanation: 'This is shown as a separate strength snapshot; it does not change your interest ranking.' })

export const baseQuestions: Question[] = [
  q('q1', 'Creating an app or website that makes everyday tasks easier.', { 'Software & Coding': 1 }, 'This helps distinguish interest in building software.', ['cse', 'bca']),
  q('q2', 'Exploring how computers can recognise pictures, understand speech or give useful suggestions.', { 'AI & Data': 1, 'Software & Coding': 0.3 }, 'This explores curiosity about AI, rather than assuming all computing interest means AI.', ['aiml', 'ai', 'datasci']),
  q('q3', 'Finding out how online scams happen and how people can protect their accounts.', { 'Cybersecurity & Logic': 1, 'Software & Coding': 0.2 }, 'This looks for interest in digital safety and analytical thinking.', ['cse']),
  q('q4', 'Exploring how mobile phones, electronic gadgets and their components work.', { 'Electronics & Robotics': 1 }, 'This explores physical electronics and how devices work.', ['electronics', 'electrical']),
  q('q5', 'Building a robot or smart device that can perform tasks on its own.', { 'Electronics & Robotics': 0.7, 'AI & Data': 0.3 }, 'This separates hardware curiosity from intelligent software curiosity.', ['electronics', 'aiml', 'mechanical']),
  q('q6', 'Discovering how medicines work and how they help people recover from illness.', { 'Medicines & Health Science': 1, 'Clinical & Allied Healthcare': 0.3 }, 'This explores medicine and health-science interests.', ['mbbs', 'bpharm', 'dpharm']),
  q('q7', 'Performing experiments to understand things happening around us.', { 'Life Sciences & Research': 0.7, 'Medicines & Health Science': 0.3 }, 'This checks interest in discovery and evidence, not a specific job title.', ['bsc', 'biotech']),
  q('q8', 'Understanding how companies manage money, investments and financial decisions.', { 'Finance & Markets': 1 }, 'This explores finance and accounting interest.', ['bcom', 'ca', 'cma']),
  q('q9', 'Thinking of a business idea and finding ways to turn it into something people would use.', { 'Business & Leadership': 1, 'Finance & Markets': 0.2 }, 'This explores building a business and solving customer needs.', ['bba']),
  q('q10', 'Organising an event, bringing people together and making sure everything runs smoothly.', { 'Business & Leadership': 1, 'Humanities & Society': 0.25 }, 'This explores coordination, community and leadership interests.', ['bba', 'mba']),
  q('q11', 'Solving challenging puzzles, finding patterns and figuring out how things work.', { 'Cybersecurity & Logic': 0.6, 'AI & Data': 0.4 }, 'This explores reasoning and pattern-finding.', ['datasci', 'cse']),
  q('q12', 'Finding ways to make everyday products faster to produce, safer or less wasteful.', { 'Process & Manufacturing': 1, 'Agriculture & Sustainability': 0.2, 'Architecture & Design': 0.25 }, 'This explores improving processes, products, sustainable systems and design.', ['mechanical', 'civil', 'architecture']),
  scenario('q13', 'Your college is organising a cultural fest. Which responsibility would you enjoy?', [
    { label: 'Creating the website for registrations and updates.', map: { 'Software & Coding': 1 } },
    { label: 'Managing stage lights and sound equipment.', map: { 'Electronics & Robotics': 1 } },
    { label: 'Handling the budget and sponsors.', map: { 'Finance & Markets': 0.7, 'Business & Leadership': 0.3 } },
    { label: 'Managing first-aid and health arrangements.', map: { 'Clinical & Allied Healthcare': 1 } },
  ], 'A realistic choice shows the kind of contribution that feels engaging.'),
  scenario('q14', 'A local shop wants to improve its business. What would you prefer to work on?', [
    { label: 'Creating an online shopping page.', map: { 'Software & Coding': 1 } },
    { label: 'Studying products and customer sales.', map: { 'Finance & Markets': 0.7, 'AI & Data': 0.3 } },
    { label: 'Planning offers and promotions.', map: { 'Business & Leadership': 1 } },
    { label: 'Improving digital payment safety.', map: { 'Cybersecurity & Logic': 0.7, 'Finance & Markets': 0.3 } },
  ], 'This separates digital creation, analysis, marketing and digital safety.'),
  scenario('q15', 'You can attend one workshop. Which one would you choose?', [
    { label: 'Game or mobile application development.', map: { 'Software & Coding': 1 } },
    { label: 'Robotics or electronics project.', map: { 'Electronics & Robotics': 1 } },
    { label: 'Medicines and healthcare.', map: { 'Medicines & Health Science': 0.7, 'Clinical & Allied Healthcare': 0.3 } },
    { label: 'Starting and managing a business.', map: { 'Business & Leadership': 1 } },
  ], 'Workshop choice helps compare hands-on fields.'),
  scenario('q16', 'During a group project, which responsibility would you naturally take?', [
    { label: 'Researching information and analysing data.', map: { 'AI & Data': 0.7, 'Life Sciences & Research': 0.3 } },
    { label: 'Building and testing the model.', map: { 'Electronics & Robotics': 0.7, 'Process & Manufacturing': 0.3 } },
    { label: 'Planning and leading the team.', map: { 'Business & Leadership': 1 } },
    { label: 'Finding mistakes and debugging the work.', map: { 'Cybersecurity & Logic': 0.7, 'Software & Coding': 0.3 } },
  ], 'This explores your preferred way to contribute, not a fixed personality type.'),
  scenario('q17', 'Which hands-on activity would you most like to try?', [
    { label: 'Build and test a small electronics or robotics prototype.', map: { 'Electronics & Robotics': 1 } },
    { label: 'Study data to find patterns and explain what they reveal.', map: { 'AI & Data': 0.7, 'Cybersecurity & Logic': 0.3 } },
    { label: 'Plan a community health or support activity.', map: { 'Clinical & Allied Healthcare': 0.7, 'Humanities & Society': 0.3 } },
    { label: 'Improve how a product is designed or made.', map: { 'Process & Manufacturing': 0.7, 'Architecture & Design': 0.3 } },
  ], 'This compares the kinds of practical work you are curious to try.'),
  scenario('q18', 'If you could create something to help students, what would you build?', [
    { label: 'A smart study application.', map: { 'Software & Coding': 0.7, 'AI & Data': 0.3 } },
    { label: 'A helpful electronic device.', map: { 'Electronics & Robotics': 1 } },
    { label: 'A money-management platform.', map: { 'Finance & Markets': 0.7, 'Software & Coding': 0.3 } },
    { label: 'A service connecting students with opportunities.', map: { 'Business & Leadership': 0.7, 'Humanities & Society': 0.3 } },
  ], 'This reveals which problems you might want to solve for others.'),
  scenario('q19', 'You have a free day to explore something new. What interests you most?', [
    { label: 'Artificial Intelligence.', map: { 'AI & Data': 1 } },
    { label: 'Science and electronics laboratory experiments.', map: { 'Electronics & Robotics': 0.5, 'Life Sciences & Research': 0.5 } },
    { label: 'Medicines and healthcare research.', map: { 'Medicines & Health Science': 0.7, 'Life Sciences & Research': 0.3 } },
    { label: 'Business and management.', map: { 'Business & Leadership': 1 } },
  ], 'This checks whether curiosity extends beyond your current favourite option.'),
  scenario('q20', 'Imagine your working environment ten years from now. Which sounds most interesting?', [
    { label: 'Software and digital solutions.', map: { 'Software & Coding': 0.7, 'AI & Data': 0.3 } },
    { label: 'Machines, electronics and technology.', map: { 'Electronics & Robotics': 0.7, 'Process & Manufacturing': 0.3 } },
    { label: 'Healthcare, medicines and research.', map: { 'Clinical & Allied Healthcare': 0.4, 'Medicines & Health Science': 0.3, 'Life Sciences & Research': 0.3 } },
    { label: 'Business, finance and teamwork.', map: { 'Business & Leadership': 0.7, 'Finance & Markets': 0.3 } },
  ], 'This explores the kind of day-to-day environment you picture.'),
  strength('q21', 'How comfortable are you with Mathematics and numbers?', 'Mathematics & numbers'),
  strength('q22', 'How comfortable are you with Biology and Chemistry?', 'Biology & Chemistry'),
  strength('q23', 'How comfortable are you with patterns, puzzles and logical thinking?', 'Patterns & logical thinking'),
  strength('q24', 'How comfortable are you with computers and new digital tools?', 'Computers & digital tools'),
  strength('q25', 'How comfortable are you with speaking, explaining ideas and convincing others?', 'Communication & explaining ideas'),
  strength('q26', 'How comfortable are you with organising tasks, working with others and taking responsibility?', 'Organisation & teamwork'),
]

export const adaptiveQuestions: Record<string, Question[]> = {
  healthtech: [
    { id: 'fu-healthtech-day', text: 'Which activity sounds most interesting to spend a whole day doing?', section: 'followup', kind: 'choice', explanation: 'Your interests span health and technology. This helps distinguish patient-facing care, technical problem-solving and research.', options: [
      { label: 'Understanding health problems and supporting a patient’s recovery.', map: { 'Clinical & Allied Healthcare': 0.7, 'Medicines & Health Science': 0.3 } },
      { label: 'Designing technology that solves a practical problem.', map: { 'Software & Coding': 0.4, 'Electronics & Robotics': 0.6 } },
      { label: 'Investigating how biological systems work in a laboratory.', map: { 'Life Sciences & Research': 0.7, 'Medicines & Health Science': 0.3 } },
    ] },
    { id: 'fu-healthtech-motivation', text: 'What attracts you most to healthcare?', section: 'followup', kind: 'choice', explanation: 'This clarifies whether your health interest is mainly patient care, medicine or discovery.', options: [
      { label: 'Directly interacting with patients.', map: { 'Clinical & Allied Healthcare': 1 } },
      { label: 'Understanding medicines and treatments.', map: { 'Medicines & Health Science': 1 } },
      { label: 'Researching how health and disease work.', map: { 'Life Sciences & Research': 0.7, 'Medicines & Health Science': 0.3 } },
    ] },
  ],
  computing: [
    { id: 'fu-computing-build', text: 'Which part of a digital project would you most like to work on?', section: 'followup', kind: 'choice', explanation: 'Interest in computers can mean different things. This separates building software from analysing data or protecting systems.', options: [
      { label: 'Building an app or feature people can use.', map: { 'Software & Coding': 1 } },
      { label: 'Finding patterns in data and explaining what they mean.', map: { 'AI & Data': 1 } },
      { label: 'Finding weaknesses and making digital systems safer.', map: { 'Cybersecurity & Logic': 1 } },
    ] },
    { id: 'fu-computing-tools', text: 'Would you rather create software or design a physical machine or electronic device?', section: 'followup', kind: 'choice', explanation: 'This distinguishes computer-focused study from electronics and mechanical design.', options: [
      { label: 'Create software, websites or apps.', map: { 'Software & Coding': 1 } },
      { label: 'Design circuits, devices or machines.', map: { 'Electronics & Robotics': 0.6, 'Process & Manufacturing': 0.4 } },
      { label: 'I would like to work across both.', map: { 'Software & Coding': 0.5, 'Electronics & Robotics': 0.5 } },
    ] },
  ],
  commerce: [
    { id: 'fu-commerce-focus', text: 'Which kind of business question would you enjoy working on?', section: 'followup', kind: 'choice', explanation: 'Several commerce pathways share subjects but lead to different kinds of work. This clarifies the work that interests you.', options: [
      { label: 'Are the accounts and financial statements accurate?', map: { 'Finance & Markets': 1 } },
      { label: 'How can we plan costs and improve financial performance?', map: { 'Finance & Markets': 0.7, 'Business & Leadership': 0.3 } },
      { label: 'How can a company follow rules and make accountable decisions?', map: { 'Business & Leadership': 1 } },
      { label: 'How can we lead people and grow a useful business?', map: { 'Business & Leadership': 1 } },
    ] },
    { id: 'fu-commerce-exams', text: 'How do you feel about a professional pathway with staged examinations and long-term preparation?', section: 'followup', kind: 'choice', explanation: 'CA, CMA and CS have professional exam structures, so this checks whether that learning route suits your preferences.', options: [
      { label: 'I am comfortable planning for a structured, exam-led qualification.', map: { 'Finance & Markets': 0.7, 'Business & Leadership': 0.3 } },
      { label: 'I would prefer a broader degree with varied subjects first.', map: { 'Business & Leadership': 0.5, 'Finance & Markets': 0.5 } },
      { label: 'I am not sure yet; I would like to compare both routes.', map: { 'Finance & Markets': 0.5, 'Business & Leadership': 0.5 } },
    ] },
  ],
  arts: [
    { id: 'fu-arts-interest', text: 'Which subject area would you be most curious to explore further?', section: 'followup', kind: 'choice', explanation: 'Arts students can explore business, technology and finance too. This asks what specifically draws you to those choices.', options: [
      { label: 'People, society, history, language or human behaviour.', map: { 'Humanities & Society': 1 } },
      { label: 'How businesses work and how teams make decisions.', map: { 'Business & Leadership': 1 } },
      { label: 'How applications and digital tools are built.', map: { 'Software & Coding': 1 } },
      { label: 'How accounting and financial records work.', map: { 'Finance & Markets': 1 } },
    ] },
  ],
  diploma: [
    { id: 'fu-diploma-next', text: 'After your diploma, what would you most like to do next?', section: 'followup', kind: 'choice', explanation: 'Your diploma already gives you a practical foundation. This helps compare deeper specialisation, a new field and degree study.', options: [
      { label: 'Continue in a related engineering area through a lateral-entry degree.', map: { 'Process & Manufacturing': 0.5, 'Electronics & Robotics': 0.5 } },
      { label: 'Move toward software, data or applications.', map: { 'Software & Coding': 0.6, 'AI & Data': 0.4 } },
      { label: 'Explore a different degree pathway such as BCA.', map: { 'Software & Coding': 1 } },
    ] },
  ],
  postgraduate: [
    { id: 'fu-pg-goal', text: 'What do you hope a postgraduate qualification will help you do?', section: 'followup', kind: 'choice', explanation: 'MBA and MCA are different routes. Your goal, not just your prior degree, should guide the comparison.', options: [
      { label: 'Build skills to lead teams or solve business problems.', map: { 'Business & Leadership': 1 } },
      { label: 'Deepen my computing and software skills.', map: { 'Software & Coding': 1 } },
      { label: 'Build specialist research or analytical expertise.', map: { 'AI & Data': 0.5, 'Life Sciences & Research': 0.5 } },
      { label: 'I am still exploring what I want to specialise in.', map: { 'Business & Leadership': 0.3, 'Software & Coding': 0.3, 'Life Sciences & Research': 0.4 } },
    ] },
  ],
}

const programmeQuestionPrompts = [
  'Which activity would you be most curious to try first?',
  'Imagine you are given a beginner-level project in this field. Which task would you choose?',
  'When a problem appears in this area, which part would you most want to investigate?',
  'Which kind of practical or learning experience would keep you engaged?',
  'If you could spend a day observing a professional in this field, what would you most want to see?',
  'Which responsibility in this field sounds most meaningful to you?',
  'When a project does not work as expected, which task would you prefer to take on?',
  'Which topic would you voluntarily explore further, even outside class?',
  'Which contribution would make you feel that your work is useful to others?',
  'Looking ahead, which part of this profession would you most like to become skilled at?',
]

const programmeQuestionBanks: Record<string, { name: string; activities: string[] }> = {
  cse: {
    name: 'Computer Science Engineering',
    activities: [
      'Designing software applications and digital products',
      'Writing code and solving programming problems',
      'Building databases and connecting systems',
      'Testing, debugging and improving software quality',
    ],
  },
  aiml: {
    name: 'Artificial Intelligence & Machine Learning',
    activities: [
      'Teaching computers to recognise patterns from examples',
      'Designing systems that make predictions or recommendations',
      'Testing whether an AI model is accurate and fair',
      'Finding practical uses for intelligent systems',
    ],
  },
  ai: {
    name: 'Artificial Intelligence',
    activities: [
      'Teaching computers to recognise patterns from examples',
      'Designing systems that make predictions or recommendations',
      'Testing whether an AI model is accurate and fair',
      'Finding practical uses for intelligent systems',
    ],
  },
  datasci: {
    name: 'Data Science',
    activities: [
      'Finding patterns in large datasets',
      'Cleaning and organising information before analysis',
      'Using statistics and visualisations to explain trends',
      'Turning data findings into useful decisions',
    ],
  },
  mechanical: {
    name: 'Mechanical Engineering',
    activities: [
      'Designing machines, tools and mechanical components',
      'Understanding motion, force, heat and energy',
      'Building and testing physical prototypes',
      'Improving the performance and reliability of machines',
    ],
  },
  electrical: {
    name: 'Electrical Engineering',
    activities: [
      'Working with electrical power and energy systems',
      'Designing circuits and electrical equipment',
      'Understanding motors, generators and power distribution',
      'Testing electrical systems for safe and reliable operation',
    ],
  },
  electronics: {
    name: 'Electronics & Communication Engineering',
    activities: [
      'Designing electronic circuits and embedded devices',
      'Understanding signals, sensors and communication systems',
      'Connecting hardware with software',
      'Testing electronic products and communication equipment',
    ],
  },
  mbbs: {
    name: 'MBBS – Medicine',
    activities: [
      'Understanding symptoms and identifying possible diseases',
      'Examining patients and planning their treatment',
      'Explaining health conditions and care choices to patients',
      'Studying complex cases and keeping up with medical research',
    ],
  },
}

const stableSeed = (value: string) => {
  let hash = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

const seededShuffle = <T,>(items: T[], seed: string) => {
  const output = [...items]
  let state = stableSeed(seed) || 1
  for (let index = output.length - 1; index > 0; index -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    const swapIndex = state % (index + 1)
    ;[output[index], output[swapIndex]] = [output[swapIndex], output[index]]
  }
  return output
}

export const PROGRAMME_QUESTIONS_PER_SELECTED_PATH = 5

export function getProgrammeQuestionSet(selected: string[], assessmentSeed = 'assessment'): Question[] {
  return [...new Set(selected)].sort().flatMap((programmeId) => {
    const bank = programmeQuestionBanks[programmeId]
    if (!bank) return []
    const questions = programmeQuestionPrompts.map((text, index) => {
      const id = `programme-${programmeId}-${index + 1}`
      const options = seededShuffle(bank.activities, `${assessmentSeed}:${id}`).map((label) => ({ label, map: {} }))
      return {
        id,
        text,
        section: 'followup' as const,
        kind: 'choice' as const,
        options,
        explanation: `This question explores the kind of ${bank.name} work that interests you. There are no right or wrong answers.`,
        programmeId,
        programmeName: bank.name,
      }
    })
    return seededShuffle(questions, `${assessmentSeed}:${programmeId}:questions`).slice(0, PROGRAMME_QUESTIONS_PER_SELECTED_PATH)
  })
}

export function getProgrammeQuestionInsights(answers: Record<string, number | string>, selected: string[], assessmentSeed = 'assessment') {
  const questions = getProgrammeQuestionSet(selected, assessmentSeed)
  return [...new Set(selected)].sort().flatMap((programmeId) => {
    const programmeQuestions = questions.filter((question) => question.programmeId === programmeId)
    const activityCounts = new Map((programmeQuestionBanks[programmeId]?.activities || []).map((activity) => [activity, 0]))
    let answeredCount = 0
    for (const question of programmeQuestions) {
      const answer = answers[question.id]
      const option = question.options?.[Number(answer)]
      if (answer === undefined || !option) continue
      answeredCount += 1
      activityCounts.set(option.label, (activityCounts.get(option.label) || 0) + 1)
    }
    if (!answeredCount) return []
    return [{
      programmeId,
      programmeName: programmeQuestions[0]?.programmeName || programmeId,
      answeredCount,
      activities: [...activityCounts.entries()].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count),
    }]
  })
}

export const strengthsLabels = ['Mathematics & numbers', 'Biology & Chemistry', 'Patterns & logical thinking', 'Computers & digital tools', 'Communication & explaining ideas', 'Organisation & teamwork']

export function streamKey(profile: { stream: string; subject: string; level: string }) {
  if (profile.stream === 'Diploma') return profile.subject || 'Other Diploma Branch'
  return profile.subject || profile.stream
}

const exploreFieldGroups: Record<string, string[]> = {
  Engineering: ['Engineering', 'Engineering & Computing'],
  Medical: ['Medical', 'Medical & Care'],
  Veterinary: ['Veterinary Sciences'],
  'Allied Healthcare': ['Allied Healthcare'],
  Pharmacy: ['Pharmaceutical Sciences'],
  Biotechnology: ['Life Sciences'],
  Agriculture: ['Life Sciences & Agriculture'],
  'Core Science': ['Science & Research'],
  Finance: ['Commerce & Finance', 'Professional Qualification'],
  Management: ['Management'],
  Accounting: ['Commerce & Finance', 'Professional Qualification'],
  'Company Secretary': ['Professional Qualification'],
  'Computer Applications': ['Computer Applications'],
  Architecture: ['Design & Built Environment'],
  'Arts & Humanities': ['Arts & Humanities'],
  'Postgraduate study': ['Postgraduate'],
}

export function eligibleProgrammes(profile: { stream: string; subject: string; level: string; degree?: string; specialisation?: string; exploreFields?: string[] }) {
  const key = streamKey(profile)
  const allowedIds = PROGRAMMES_BY_SUBJECT[profile.stream === 'Diploma' ? 'Diploma' : key]
  const eligible = programmes.filter((item) => {
    const matchesStudyRoute = profile.stream === 'Diploma'
      ? item.streams.some((stream) => stream.startsWith('Diploma'))
      : item.streams.includes(key)
    return matchesStudyRoute && (!allowedIds || allowedIds.has(item.id))
  })
  const interests = profile.exploreFields || []
  if (interests.length === 0) return eligible
  return eligible.filter((item) => interests.includes(programmeCategoryLabel(key, item.id)))
}

export function programmeCategoryLabel(subject: string, programmeId: string) {
  if (ENGINEERING_PROGRAMME_IDS.includes(programmeId)) return 'Engineering'
  if (programmeId === 'architecture') return 'Architecture'
  if (PHARMACY_PROGRAMME_IDS.includes(programmeId)) return 'Pharmacy'
  if (programmeId === 'bsc') return 'B.Sc.'
  if (programmeId === 'mbbs') return 'Medical'
  if (programmeId === 'bds') return 'Dental'
  if (programmeId === 'nursing') return 'Nursing'
  if (programmeId === 'agriculture') return 'Agriculture'
  if (programmeId === 'biotech') return 'Biotechnology'
  if (BCOM_PROGRAMME_IDS.includes(programmeId)) return 'B.Com'
  if (programmeId === 'bba') return 'BBA'
  if (programmeId === 'bca') return 'BCA'
  if (programmeId === 'ba') return 'BA'
  if (programmeId === 'ca') return 'CA'
  if (programmeId === 'cs') return 'CS'
  if (programmeId === 'cma') return 'CMA'
  return programmes.find((item) => item.id === programmeId)?.group || subject
}

export function getAdaptiveSet(profile: { stream: string; subject: string; level: string }, selected: string[], answers: Record<string, number | string>) {
  const selectedPrograms = programmes.filter((item) => selected.includes(item.id))
  const areas = new Set(selectedPrograms.flatMap((item) => item.areas))
  const has = (area: Area) => areas.has(area)
  const isDiploma = profile.stream === 'Diploma'
  const isArts = profile.stream === 'Arts'
  const isCommerce = profile.stream === 'Commerce'
  const hasHealth = has('Clinical & Allied Healthcare') || has('Medicines & Health Science') || has('Life Sciences & Research')
  const hasTech = has('Software & Coding') || has('AI & Data') || has('Electronics & Robotics')
  const output: Question[] = []
  if (isDiploma) output.push(...adaptiveQuestions.diploma)
  if (isArts && selectedPrograms.some((p) => ['bca', 'bcom', 'bba'].includes(p.id))) output.push(...adaptiveQuestions.arts)
  if (isCommerce && selectedPrograms.some((p) => ['ca', 'cma', 'cs', 'bcom', 'bba'].includes(p.id))) output.push(...adaptiveQuestions.commerce)
  if (hasHealth && hasTech) output.push(...adaptiveQuestions.healthtech)
  if (hasTech && selectedPrograms.some((p) => ['cse', 'aiml', 'ai', 'datasci', 'bca'].includes(p.id))) output.push(...adaptiveQuestions.computing)
  const unique = [...new Map(output.map((item) => [item.id, item])).values()]
  return unique.filter((item) => answers[item.id] === undefined)
}

export function nextQuestion(answers: Record<string, number | string>, profile: { stream: string; subject: string; level: string }, selected: string[], assessmentSeed = 'assessment'): Question | null {
  const unansweredCore = baseQuestions.filter((item) => answers[item.id] === undefined)
  if (unansweredCore.length) return unansweredCore[0]
  const remainingAdaptive = getAdaptiveSet(profile, selected, answers)
  if (remainingAdaptive.length) return remainingAdaptive[0]
  const remainingProgramme = getProgrammeQuestionSet(selected, assessmentSeed).filter((item) => answers[item.id] === undefined)
  return remainingProgramme[0] || null
}

const scoreFromMaps = (questions: Question[], answers: Record<string, number | string>, section: 'interests' | 'scenarios') => {
  const totals: Partial<Record<Area, number>> = {}
  const possible: Partial<Record<Area, number>> = {}
  for (const item of questions.filter((question) => question.section === section)) {
    const answer = answers[item.id]
    if (answer === undefined) continue
    const maps = section === 'scenarios' ? item.options?.map((option) => option.map) || [] : [item.map || {}]
    const selectedMap = section === 'scenarios' ? item.options?.[Number(answer)]?.map : item.map
    if (!selectedMap) continue
    for (const [area, weight] of Object.entries(selectedMap) as [Area, number][]) {
      const responseScore = section === 'scenarios' ? 1 : (Number(answer) - 1) / 4
      totals[area] = (totals[area] || 0) + responseScore * weight
    }
    for (const area of new Set<Area>(maps.flatMap((map) => Object.keys(map) as Area[]))) {
      const maxWeight = Math.max(...maps.map((map) => map[area] || 0))
      possible[area] = (possible[area] || 0) + maxWeight
    }
  }
  return Object.fromEntries((Object.keys(possible) as Area[]).map((area) => [area, possible[area] ? Math.round((totals[area]! / possible[area]!) * 100) : 0])) as Record<Area, number>
}

export function scoreAssessment(answers: Record<string, number | string>, selected: string[], profile: { stream: string; subject: string; level: string; degree?: string; exploreFields?: string[] }, assessmentSeed = 'assessment') {
  const programmeQuestions = getProgrammeQuestionSet(selected, assessmentSeed)
  const programmeInsights = getProgrammeQuestionInsights(answers, selected, assessmentSeed)
  const allQuestions = [...baseQuestions, ...Object.values(adaptiveQuestions).flat().filter((item) => answers[item.id] !== undefined), ...programmeQuestions]
  const interestScores = scoreFromMaps(allQuestions, answers, 'interests')
  const scenarioScores = scoreFromMaps(allQuestions, answers, 'scenarios')
  const areas = [...new Set([...Object.keys(interestScores), ...Object.keys(scenarioScores)])] as Area[]
  const scores = Object.fromEntries(areas.map((area) => [area, Math.round(0.7 * (interestScores[area] || 0) + 0.3 * (scenarioScores[area] || 0))])) as Record<Area, number>
  const strengths = Object.fromEntries(strengthsLabels.map((label) => {
    const id = baseQuestions.find((item) => item.strengthKey === label)?.id
    return [label, Number(answers[id || ''] || 0)]
  })) as Record<string, number>
  const preferredGroups = new Set(profile.exploreFields?.flatMap((field) => exploreFieldGroups[field] || []))
  const ranked = eligibleProgrammes(profile)
    .map((item) => {
      const relevant = item.areas.map((area) => scores[area] || 0)
      const answerMatch = Math.round(relevant.reduce((sum, value) => sum + value, 0) / Math.max(1, relevant.length))
      const preferenceBoost = preferredGroups.has(item.group) ? 4 : 0
      const match = Math.min(100, answerMatch + preferenceBoost)
      const topArea = [...item.areas].sort((a, b) => (scores[b] || 0) - (scores[a] || 0))[0]
      const selectedByStudent = selected.includes(item.id)
      return {
        ...item,
        category: programmeCategoryLabel(profile.subject, item.id),
        match,
        topArea,
        selectedByStudent,
        confidence: match >= 65 && relevant.length > 0 ? 'Stronger signal' : match >= 40 ? 'Worth exploring' : 'Early possibility',
        reasons: [
          `Your answers showed ${match >= 55 ? 'a strong' : 'some'} interest in ${topArea.toLowerCase()}.`,
          preferenceBoost ? 'Your selected area adds a small preference nudge; answers remain the main signal.' : selectedByStudent ? 'You chose this programme to explore before the assessment.' : `This path connects with your interest in ${item.areas.map((area) => area.toLowerCase()).join(' and ')}.`,
        ],
      }
    })
    .sort((a, b) => b.match - a.match)
  const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1])
  const spread = sortedScores.length > 1 ? sortedScores[0][1] - sortedScores[1][1] : 100
  const confidence = Object.keys(answers).length < 20 ? 'Building' : spread < 8 ? 'Exploring multiple interests' : sortedScores[0]?.[1] >= 55 ? 'Clearer signals' : 'Still exploring'
  return { scores, interestScores, scenarioScores, strengths, ranked, confidence, exploredCount: Object.keys(answers).length, programmeInsights, formula: 'Broad interest-area signals use 70% mapped interest responses and 30% mapped scenario choices. Selected interest areas add at most four percentage points to matching programme groups; they do not filter other eligible pathways. Programme activity counts are exact answer frequencies within pathways the student selected and are not a career-fit score. Self-rated strengths are separate. The supplied draft question bank has no validated scoring key.' }
}
