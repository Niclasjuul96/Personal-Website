export type SupportedLanguage = 'en' | 'da';

export type LocalizedText = {
  en: string;
  da: string;
};

export type DateRange = string | string[];

export interface CvSoftSkill {
  name: LocalizedText;
  level: number;
  text: LocalizedText;
}

export interface CvWorkExperienceItem {
  date: DateRange;
  company: string;
  description: LocalizedText;
}

export interface CvOtherExperienceItem {
  date: DateRange;
  name: string;
  description: LocalizedText;
}

export interface CvEducationItem {
  date: DateRange;
  name: LocalizedText;
  description: LocalizedText;
  legacyDetails?: string;
}

export interface CvTechnicalSkillGroup {
  label: LocalizedText;
  items: string[];
}

export interface CvRoleContent {
  title: string;
  quote: LocalizedText;
  info: LocalizedText;
  skillInfo: LocalizedText;
  /** Keyword list rendered under the Skill Profile — what recruiters scan for. */
  technicalSkills?: CvTechnicalSkillGroup[];
  /** Optional per-role rewrite of an experience entry, keyed by its `company` / `name` string. */
  experienceDescriptions?: Record<string, LocalizedText>;
  /** Optional per-role rewrite of an education entry, keyed by its English name. */
  educationDescriptions?: Record<string, LocalizedText>;
  /** Optional replacement for the shared soft-skills list. */
  softSkills?: CvSoftSkill[];
  /** Leave out the Spare Time section — used to keep job-targeted CVs to two pages. */
  hideSpareTime?: boolean;
}

export interface CvProfile {
  id: number;
  name: string;
  lastName: string;
  phone: string;
  email: string;
  license: string;
  webpage: string;
  linkedin: string;
  github: string;
  softSkills: CvSoftSkill[];
  workExperience: CvWorkExperienceItem[];
  education: CvEducationItem[];
  otherExperience: CvOtherExperienceItem[];
  spareTime: LocalizedText;
  spokenLanguages: LocalizedText[];
}

export type CvRole = 'developer' | 'it-support' | 'general';

/**
 * Shared CV content. Descriptions here are the neutral defaults every preset uses
 * (and the About page reads); presets in `roleContentByRole` override only what
 * they need to angle differently.
 */
export const cvProfile: CvProfile = {
  id: 0,
  name: 'Niclas',
  lastName: 'Juul Schæffer',
  phone: '+45 22 20 78 12',
  email: 'Niclasschaeffer96@gmail.com',
  license: 'AM, B',
  webpage: 'https://niclasjuul.dk',
  linkedin: 'https://www.linkedin.com/in/niclas-juul-schaeffer/',
  github: 'https://github.com/Niclasjuul96',
  // Default soft skills (used by the General preset); other presets supply their own three.
  softSkills: [
    {
      name: { en: 'Service-minded communication', da: 'Servicemindet kommunikation' },
      level: 5,
      text: {
        en: 'I meet people with patience and empathy, explain technical things in plain language and align expectations early.',
        da: 'Møder folk med tålmodighed og empati, forklarer tekniske ting i et enkelt sprog og afstemmer forventninger tidligt.'
      }
    },
    {
      name: { en: 'Structure & ownership', da: 'Struktur & ejerskab' },
      level: 5,
      text: {
        en: 'I follow tasks through to the end, document what I do and close loose ends, so nothing falls between two chairs.',
        da: 'Følger opgaver helt til dørs, dokumenterer det jeg gør og lukker løse ender, så intet falder mellem to stole.'
      }
    },
    {
      name: { en: 'Calm teamwork under pressure', da: 'Rolig under pres & godt teamarbejde' },
      level: 5,
      text: {
        en: 'I keep my head clear when things are busy, prioritise what matters most, and help create a good, collaborative atmosphere.',
        da: 'Bevarer overblikket, når det går stærkt, prioriterer det vigtigste og bidrager til en god stemning og et godt samarbejde.'
      }
    }
  ],
  workExperience: [
    {
      date: 'May. 2026 - Present',
      company: 'Customer Support Specialist - CCC Nordic',
      description: {
        en:
          'Customer-facing support in a high-volume contact centre, where much of the day is customer service by phone. ' +
          'I also handle technical 1st and 2nd line cases: narrowing down the issue, documenting it in the ticketing system and escalating to specialist teams when needed.',
        da:
          'Kundevendt support i et kontaktcenter med højt tempo, hvor en stor del af dagen er telefonisk kundeservice. ' +
          'Jeg håndterer også tekniske 1st og 2nd line-sager: indsnævrer problemet, dokumenterer det i sagssystemet og eskalerer til specialistteams, når det er nødvendigt.'
      }
    },
    {
      date: 'Mar. 2025 - December 2025',
      company: 'Developer - ITAGIL',
      description: {
        en:
          'Developed and maintained client solutions and the company\'s CMS, delivering new features and client websites. ' +
          'Diagnosed and fixed bugs across code, configuration and database, working closely with colleagues and clients.',
        da:
          'Udviklede og vedligeholdt kundeløsninger og virksomhedens CMS og leverede nye funktioner og kundewebsites. ' +
          'Fejlfandt og rettede fejl på tværs af kode, konfiguration og database i tæt samarbejde med kolleger og kunder.'
      }
    },
    {
      date: 'Jun. 2022 - Aug. 2023',
      company: 'Webshop Assistant - Alex Cykler (Part time)',
      description: {
        en: 'Part-time alongside my studies: set up and maintained the webshop and its product data, and helped with order fulfilment.',
        da: 'Deltid ved siden af studiet: etablerede og vedligeholdt webshoppen og dens produktdata og hjalp med ordrehåndtering.'
      }
    },
    {
      date: 'Aug. 2016 - May. 2022',
      company: 'IT Support Specialist - Technical Education Copenhagen',
      description: {
        en:
          '1st and 2nd line IT support for students, teachers and staff: troubleshooting hardware, software and network issues, deploying workstations, installing AV equipment, and managing users in Active Directory and Entra ID. ' +
          'Worked within ITIL-based processes for incidents, assets and documentation.',
        da:
          '1st og 2nd line IT-support til elever, undervisere og ansatte: fejlsøgning af hardware, software og netværk, klargøring af arbejdsstationer, opsætning af AV-udstyr og brugeradministration i Active Directory og Entra ID. ' +
          'Arbejdede i ITIL-baserede processer for incidents, assets og dokumentation.'
      }
    }
  ],
  education: [
    {
      date: 'Jun. 2022 - Feb. 2025',
      name: {
        en: 'Software Engineering at DTU',
        da: 'Software Engineering på DTU'
      },
      description: {
        en:
          'Studied software engineering at DTU, excelling in the software and development courses. ' +
          'Operating systems, computer systems, algorithms and distributed applications gave me a solid understanding of what happens beneath an application, and I used Python and Java throughout.',
        da:
          'Studerede software engineering på DTU, hvor jeg klarede mig særdeles godt i software- og udviklingsfagene. ' +
          'Operativsystemer, computersystemer, algoritmer og distribuerede applikationer gav mig en solid forståelse af, hvad der sker under en applikation, og jeg brugte Python og Java gennem hele studiet.'
      },
      legacyDetails:
        'Operating Systems, Algorithms and Data Structures, Computer Systems, Introduction to Coordination of Distributed Applications, UX Design and Prototype Development, Software Engineering, Project Management, Physics 1, Introductory Programming'
    },
    {
      date: 'Jan. 2016 - Jun. 2021',
      name: {
        en: 'Datatechnician specialized in Programming - EUX TEC Ballerup',
        da: 'Datatekniker med speciale i programmering - EUX TEC Ballerup'
      },
      description: {
        en:
          'IT education combining development and operations: Windows and Linux servers, virtualization, backup, databases, Java and C#, with a strong ITIL focus. ' +
          'Completed the Cisco Networking Academy CCNA courses 1–4 in networking, routing and switching.',
        da:
          'IT-uddannelse, der kombinerer udvikling og drift: Windows- og Linux-servere, virtualisering, backup, databaser, Java og C# med stort fokus på ITIL. ' +
          'Gennemførte Cisco Networking Academy CCNA-kurserne 1–4 i netværk, routing og switching.'
      },
      legacyDetails:
        'Information Technology, Technical Subjects, Advanced Operating Systems, Backup Technology, Computer Technology, Server Technology, Programming (Java), Programming (C#), Database Systems, IT Requirement Specification, System Development and Project Management, Virtualization, Embedded Controller, Programming of Mobile Applications, IT Service Management, Network Technology, Web Server Technology'
    }
  ],
  otherExperience: [
    {
      date: 'Jan. 2026 - Feb. 2026',
      name: 'Thansen',
      description: {
        en: 'Customer service and sales of automotive parts, quickly identifying what each customer needed.',
        da: 'Kundeservice og salg af reservedele med fokus på hurtigt at afdække kundens behov.'
      }
    },
    {
      date: ['Dec. 2019 - Mar. 2025', 'Dec. 2025 - Dec. 2025'],
      name: 'Bog og Ide',
      description: {
        en: 'Customer service and sales in a busy retail store.',
        da: 'Kundeservice og salg i en travl butik.'
      }
    },
    {
      date: 'Apr. 2017 - Jun. 2021',
      name: 'Beredskabets venner',
      description: {
        en: 'Volunteer work with communication and coordination in time-critical situations, building the ability to stay calm and act decisively.',
        da: 'Frivilligt arbejde med kommunikation og koordinering i tidskritiske situationer, som har lært mig at bevare roen og handle beslutsomt.'
      }
    }
  ],
  spareTime: {
    en:
      'I spend most of my spare time with my family, including my two kids. ' +
      'I also prioritise staying active by running and going to the gym, which keeps me in good physical and mental shape.',
    da:
      'Jeg bruger det meste af min fritid sammen med min familie, herunder mine to børn. ' +
      'Derudover prioriterer jeg at holde mig aktiv med løb og fitness, som holder mig i god fysisk og mental form.'
  },
  spokenLanguages: [
    { en: 'Danish - Native', da: 'Dansk - Modersmål' },
    { en: 'English - Fluent', da: 'Engelsk - Flydende' }
  ]
};

export const roleContentByRole: Record<CvRole, CvRoleContent> = {
  developer: {
    title: 'Full Stack Developer',
    quote: {
      en: 'Developer who builds web solutions end to end, with a support background that keeps the user in focus.',
      da: 'Udvikler, der bygger webløsninger fra start til slut, med en supportbaggrund der holder brugeren i fokus.'
    },
    info: {
      en:
        'Full stack developer with professional experience from ITAGIL, where I developed and maintained client solutions and the company\'s CMS. ' +
        'I build frontends with TypeScript, React and Angular, and backends with C# and ASP.NET on SQL Server. ' +
        'I am used to working in existing codebases and tracking bugs across code, configuration and database, and my years in IT support mean I build with the end user in mind.',
      da:
        'Full stack-udvikler med professionel erfaring fra ITAGIL, hvor jeg udviklede og vedligeholdt kundeløsninger og virksomhedens CMS. ' +
        'Jeg bygger frontends med TypeScript, React og Angular og backends med C# og ASP.NET på SQL Server. ' +
        'Jeg er vant til at arbejde i eksisterende kodebaser og finde fejl på tværs af kode, konfiguration og database, og mine år i IT-support betyder, at jeg altid bygger med slutbrugeren for øje.'
    },
    skillInfo: {
      en:
        'Software engineering studies at DTU gave me a solid grounding in algorithms, operating systems and distributed systems, and I keep my problem solving sharp in Python. ' +
        'I have also worked with WordPress customisation and XML/XSLT for data transformation. ' +
        'I value clean, maintainable code that the next developer can understand, and version control with Git.',
      da:
        'Studier i software engineering på DTU gav mig et solidt fundament i algoritmer, operativsystemer og distribuerede systemer, og jeg holder min problemløsning skarp i Python. ' +
        'Jeg har også arbejdet med tilpasning af WordPress og XML/XSLT til datatransformation. ' +
        'Jeg værdsætter ren, vedligeholdelig kode, som den næste udvikler kan forstå, og versionsstyring med Git.'
    },
    technicalSkills: [
      {
        label: { en: 'Frontend', da: 'Frontend' },
        items: ['TypeScript', 'JavaScript', 'React', 'Angular', 'HTML', 'CSS / SCSS']
      },
      {
        label: { en: 'Backend', da: 'Backend' },
        items: ['C#', 'ASP.NET', 'Node.js', 'Java', 'Python']
      },
      {
        label: { en: 'Data', da: 'Data' },
        items: ['SQL', 'SQL Server', 'MongoDB', 'Firebase / Firestore', 'XML / XSLT']
      },
      {
        label: { en: 'Tools & practice', da: 'Værktøjer & praksis' },
        items: ['Git', 'WordPress', 'CMS development', 'Debugging', 'Code in existing codebases']
      }
    ],
    experienceDescriptions: {
      'Developer - ITAGIL': {
        en:
          'Developed and maintained tailored client solutions and the company\'s CMS, building new features and client websites. ' +
          'Worked daily in an existing codebase, diagnosing bugs across code, configuration and database and using SQL to trace data, in close collaboration with colleagues and clients.',
        da:
          'Udviklede og vedligeholdt skræddersyede kundeløsninger og virksomhedens CMS og byggede nye funktioner og kundewebsites. ' +
          'Arbejdede dagligt i en eksisterende kodebase, fejlfandt på tværs af kode, konfiguration og database og brugte SQL til at spore data, i tæt samarbejde med kolleger og kunder.'
      }
    },
    softSkills: [
      {
        name: { en: 'Problem solving & debugging', da: 'Problemløsning & fejlfinding' },
        level: 5,
        text: {
          en: 'I break problems down methodically and trace bugs to their root cause instead of patching symptoms.',
          da: 'Bryder problemer metodisk ned og finder den egentlige årsag til fejl i stedet for at lappe på symptomerne.'
        }
      },
      {
        name: { en: 'Collaboration & communication', da: 'Samarbejde & kommunikation' },
        level: 5,
        text: {
          en: 'I work closely with colleagues and clients, ask when something is unclear and explain technical trade-offs in plain language.',
          da: 'Arbejder tæt sammen med kolleger og kunder, spørger når noget er uklart og forklarer tekniske afvejninger i et enkelt sprog.'
        }
      },
      {
        name: { en: 'User focus', da: 'Brugerfokus' },
        level: 5,
        text: {
          en: 'Years of supporting end users taught me what makes software frustrating, and I build to avoid it.',
          da: 'Mange år med support af slutbrugere har lært mig, hvad der gør software frustrerende, og jeg bygger for at undgå det.'
        }
      }
    ]
  },
  'it-support': {
    title: 'IT Support Specialist | Service Desk | 1st & 2nd Line',
    quote: {
      en: 'Service-minded IT supporter with structured case handling and a calm approach under pressure.',
      da: 'Servicemindet IT-supporter med struktureret sagsbehandling og ro under pres.'
    },
    info: {
      en:
        'Service-minded IT supporter with 1st and 2nd line experience from Technical Education Copenhagen and customer-facing support at CCC Nordic. ' +
        'I take ownership of cases from first contact to resolution, communicate clearly under pressure and document thoroughly. ' +
        'My software development background helps me understand complex errors and give specialist teams exactly what they need when a case is escalated.',
      da:
        'Servicemindet IT-supporter med erfaring fra 1st og 2nd line support på Technical Education Copenhagen og kundevendt support hos CCC Nordic. ' +
        'Jeg tager ejerskab over sager fra første kontakt til løsning, kommunikerer klart under pres og dokumenterer grundigt. ' +
        'Min baggrund i softwareudvikling hjælper mig med at forstå komplekse fejl og give specialistteams præcis det, de har brug for, når en sag eskaleres.'
    },
    skillInfo: {
      en:
        'I work in a structured, ITIL-based way with incident handling, documentation and knowledge sharing. ' +
        'I have hands-on experience with Microsoft 365 support, case handling in ServiceNow, user and permission management in Active Directory and Entra ID, workstation deployment, and hardware, software and network troubleshooting, ' +
        'backed by a Data Technician education and the Cisco Networking Academy CCNA courses 1–4.',
      da:
        'Jeg arbejder struktureret og ITIL-baseret med incidenthåndtering, dokumentation og vidensdeling. ' +
        'Jeg har praktisk erfaring med support af Microsoft 365, sagsbehandling i ServiceNow, bruger- og rettighedsstyring i Active Directory og Entra ID, klargøring af arbejdsstationer samt fejlsøgning af hardware, software og netværk, ' +
        'understøttet af en datatekniker-uddannelse og Cisco Networking Academy CCNA-kurserne 1–4.'
    },
    technicalSkills: [
      {
        label: { en: 'Support & ITSM', da: 'Support & ITSM' },
        items: ['ITIL', 'Incident management', 'ServiceNow', 'ITSM ticketing', 'Knowledge base articles', 'Escalation']
      },
      {
        label: { en: 'Microsoft', da: 'Microsoft' },
        items: ['Microsoft 365', 'Windows', 'Windows Server', 'Active Directory', 'Entra ID']
      },
      {
        label: { en: 'Hardware & network', da: 'Hardware & netværk' },
        items: ['Workstation deployment', 'Hardware troubleshooting', 'Networking (Cisco CCNA 1–4 courses)', 'AV equipment']
      },
      {
        label: { en: 'Technical', da: 'Teknisk' },
        items: ['SQL', 'Python', 'Java', 'C#', 'Git']
      }
    ],
    softSkills: [
      {
        name: { en: 'User-centric service & empathy', da: 'Brugercentreret service & empati' },
        level: 5,
        text: {
          en: 'I meet users with patience, translate technical needs into simple instructions and align expectations early in the call.',
          da: 'Møder brugere med tålmodighed, oversætter tekniske behov til enkle instruktioner og afstemmer forventninger tidligt i opkaldet.'
        }
      },
      {
        name: { en: 'Calm & structured under pressure', da: 'Rolig & struktureret under pres' },
        level: 5,
        text: {
          en: 'Used to high-volume shifts. I keep the overview, prioritise by impact and keep a calm tone for both users and the team.',
          da: 'Vant til travle vagter. Bevarer overblikket, prioriterer efter konsekvens og holder en rolig tone over for både brugere og team.'
        }
      },
      {
        name: { en: 'Ownership & knowledge sharing', da: 'Ejerskab & vidensdeling' },
        level: 5,
        text: {
          en: 'I follow cases through to the end, document thoroughly and update knowledge base articles so the whole team benefits.',
          da: 'Følger sager helt til dørs, dokumenterer grundigt og opdaterer vidensartikler, så hele teamet får gavn af det.'
        }
      }
    ]
  },
  general: {
    title: 'IT Support & Software Development',
    quote: {
      en: 'IT professional combining technical depth with a calm, service-minded way of working.',
      da: 'IT-profil, der kombinerer teknisk dybde med en rolig og servicemindet arbejdsform.'
    },
    info: {
      en:
        'IT professional with experience across IT support, software development and customer service. ' +
        'I combine technical depth from software engineering studies at DTU and a Data Technician education with a calm, service-minded way of working, ' +
        'and I am at my best bridging the gap between technical problems and the people who depend on the solution.',
      da:
        'IT-profil med erfaring fra IT-support, softwareudvikling og kundeservice. ' +
        'Jeg kombinerer teknisk dybde fra studier i software engineering på DTU og en datatekniker-uddannelse med en rolig og servicemindet arbejdsform, ' +
        'og jeg er bedst, når jeg kan bygge bro mellem tekniske problemer og de mennesker, der er afhængige af løsningen.'
    },
    skillInfo: {
      en:
        'On the development side I work with TypeScript, React, C#, SQL and Python; on the support side with Windows, Active Directory and Entra ID in a structured, ITIL-based way. ' +
        'Alongside this I bring clear communication, structured problem solving and years of customer-facing experience.',
      da:
        'På udviklingssiden arbejder jeg med TypeScript, React, C#, SQL og Python, og på supportsiden med Windows, Active Directory og Entra ID på en struktureret, ITIL-baseret måde. ' +
        'Derudover bidrager jeg med klar kommunikation, struktureret problemløsning og mange års kundevendt erfaring.'
    },
    technicalSkills: [
      {
        label: { en: 'Development', da: 'Udvikling' },
        items: ['TypeScript', 'React', 'Angular', 'C#', 'Java', 'Python', 'SQL']
      },
      {
        label: { en: 'IT & infrastructure', da: 'IT & infrastruktur' },
        items: ['Windows Server', 'Active Directory', 'Entra ID', 'Networking (Cisco CCNA 1–4 courses)', 'ITIL']
      },
      {
        label: { en: 'Tools', da: 'Værktøjer' },
        items: ['Git', 'ITSM ticketing', 'WordPress']
      }
    ]
  }
};

export interface SiteService {
  id: number;
  name: string;
  img: string;
  description: string;
  link: string;
}

export interface SiteTechnology {
  name: string;
  icon: string;
}

export const siteServices: SiteService[] = [
  {
    id: 1,
    name: 'Web Development',
    img: 'assets/webdevelopment.png',
    description: 'I like to code things from scratch, and enjoy bringing ideas to life in the browser.',
    link: '/about'
  },
  {
    id: 2,
    name: 'UI/UX Design',
    img: 'assets/UIUXDesign.png',
    description: 'I value simple content structure, clean design patterns, and thoughtful interactions.',
    link: '/about'
  },
  {
    id: 3,
    name: 'FreeLancing',
    img: 'assets/Freelancing.jpg',
    description: 'I want to set my self free and work on multiple projects and bringing my ideas to life.',
    link: '/about'
  }
];

export const siteTechstack: SiteTechnology[] = [
  { name: 'JavaScript', icon: 'assets/langLogo/javascript.svg' },
  { name: 'React', icon: 'assets/langLogo/react.svg' },
  { name: 'Node.js', icon: 'assets/langLogo/node-js.svg' },
  { name: 'HTML', icon: 'assets/langLogo/html.svg' },
  { name: 'CSS', icon: 'assets/langLogo/css.svg' },
  { name: 'MongoDB', icon: 'assets/langLogo/mongodb.svg' },
  { name: 'Java', icon: 'assets/langLogo/java.svg' },
  { name: 'Python', icon: 'assets/langLogo/python.svg' },
  { name: 'Typescript', icon: 'assets/langLogo/typescript.svg' },
  { name: 'C#', icon: 'assets/langLogo/csharp.svg' }
];
