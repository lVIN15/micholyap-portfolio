import certVaGoogleWorkspace from '../assets/certificates/cert-va-google-workspace.jpg';
import certVaTrainingCore from '../assets/certificates/cert-va-training-core.jpg';
import certKoreanEpsTopik from '../assets/certificates/cert-korean-language-eps-topik.jpg';
import certVaScholarship from '../assets/certificates/cert-va-scholarship-enrollment.jpg';

export const personalInfo = {
  name: 'Michol Yap',
  currentRole: 'Photogrammetric Correction Specialist',
  eyebrow: 'PORTFOLIO',
  headline: 'I make complicated work run smoothly.',
  heroSubtitle:
    'System operations, customer service, healthcare support, and photogrammetric correction. 13+ years of accurate, careful work.',
  heroMeta: ['13+ years', '6 roles', '5 companies'],
  phone: '0976-483-1878',
  phoneHref: 'tel:+639764831878',
  email: 'micholyap@gmail.com',
  address: '400 Visitacion St., Sambag 2, Cebu City',
  locationShort: 'Cebu City, Philippines',
  availability: 'Open to on-site, hybrid or remote',
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Route', href: '#route' },
  { label: 'Specialties', href: '#specialties' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export const aboutContent = {
  eyebrow: 'ABOUT ME',
  pullQuote: 'Clear communication, careful work, and genuine care.',
  paragraphs: [
    'I am a results-driven professional who thrives in fast-paced, high-accuracy environments. I started in data processing, moved into healthcare and air logistics, progressed into regional system support and customer service, and now specialize in photogrammetric correction.',
    'What ties it all together is the same strength: clear communication, careful execution, and genuine care for both the customer and the team — contributing to efficient operations and accurate, high-quality outputs.',
  ],
};

export const routeStops = [
  {
    id: 'data-processing',
    title: 'Data processing',
    period: '2013 – 2017',
    description: 'High-volume data entry, auditing, and verification',
    position: 'high',
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    period: '2018',
    description: 'Claims, eligibility, and HIPAA-safe documentation',
    position: 'low',
  },
  {
    id: 'logistics',
    title: 'Logistics',
    period: '2018 – 2022',
    description: 'Air freight bookings, AWB e-filing, and shipment tracking',
    position: 'high',
  },
  {
    id: 'regional-support',
    title: 'System & customer support',
    period: '2022 – 2026',
    description: 'Regional air logistics systems and multi-channel customer care',
    position: 'low',
  },
  {
    id: 'photogrammetry',
    title: 'Photogrammetric correction',
    period: '2026 – Present',
    description: 'Imagery, 3D models, and geospatial data accuracy',
    position: 'high',
    isCurrent: true,
  },
];

export const specialtyDomains = [
  {
    id: 'customer-service',
    eyebrow: 'CUSTOMER SERVICE',
    heading: 'Non-voice & voice support that sounds human',
    illustration: 'customerService',
    layout: 'image-left',
    bullets: [
      'Inbound phone, chat, and email support for high-volume accounts',
      'Account access, payment schedules, extensions, refunds, and declined transactions',
      'Explaining policies, fees, and billing disputes clearly and with empathy',
    ],
  },
  {
    id: 'healthcare-support',
    eyebrow: 'HEALTHCARE SUPPORT',
    heading: "Accurate, private, and on the member's side",
    illustration: 'healthcare',
    layout: 'image-right',
    bullets: [
      'Health plan benefits, eligibility, copays, deductibles, claims, and prior authorizations',
      'HIPAA-compliant verification and accurate documentation of sensitive health records',
      'Coordinating seamlessly between members, healthcare providers, and pharmacies',
    ],
  },
  {
    id: 'system-operations',
    eyebrow: 'SYSTEM & OPERATIONS',
    heading: 'Finding the fault and fixing it across regions',
    illustration: 'systemOperations',
    layout: 'image-left',
    bullets: [
      'Enterprise air logistics tools: SALOG, THS/ATLAS, QTAir, BPA, Zebraxx, MDM, and Status Engine',
      'Troubleshooting system errors, access management, AWB creation, cancellations, and deletions',
      'Supporting international teams and escalating complex cases to Level 2 engineering',
    ],
  },
  {
    id: 'photogrammetry-data',
    eyebrow: 'DATA & PHOTOGRAMMETRIC CORRECTION',
    heading: 'Quality checks before anything ships',
    illustration: 'photogrammetry',
    layout: 'image-right',
    bullets: [
      'Correcting and refining photogrammetric data, aerial imagery, and 3D models',
      'Validating measurements, alignments, and geospatial accuracy prior to client delivery',
      'High-volume document auditing and data validation with strict integrity standards',
    ],
  },
];

export const workExperience = [
  {
    id: 'microsourcing',
    role: 'Photogrammetric Correction Specialist',
    company: 'Microsourcing Philippines',
    period: 'April 2026 – Present',
    current: true,
    highlights: [
      'Correct and refine photogrammetric data, imagery, and 3D models to ensure high accuracy and consistency.',
      'Review aerial and image-based outputs, identify distortions and errors, and apply precise corrections to meet quality standards.',
      'Validate measurements, alignments, and geospatial accuracy prior to final client delivery.',
      'Collaborate closely with cross-functional team members to meet project deadlines while maintaining absolute data integrity.',
    ],
  },
  {
    id: 'concentrix',
    role: 'Customer Service Representative (Afterpay Account)',
    company: 'Concentrix',
    period: 'October 2025 – March 2026',
    current: false,
    highlights: [
      'Handled inbound customer inquiries via phone, chat, and email for the Afterpay account.',
      'Assisted customers with account access, payment schedules, extensions, refunds, and declined transaction troubleshooting.',
      'Explained Afterpay policies, fees, spending limits, and repayment options clearly and professionally.',
      'Resolved complex billing disputes and account concerns while maintaining high empathy, accuracy, and customer satisfaction.',
      'Documented interactions accurately within CRM systems and escalated complex cases to senior support tiers.',
      'Consistently met quality, average handling-time, and customer satisfaction targets in a high-volume environment.',
    ],
  },
  {
    id: 'kn-regional',
    role: 'Regional Air Logistics System Support Specialist',
    company: 'Kuehne + Nagel Global Services Inc.',
    period: 'October 2022 – September 2025',
    current: false,
    highlights: [
      'Provided regional system support for air logistics operations across multiple countries and international teams.',
      'Processed and resolved operational requests across enterprise systems including SALOG, THS/ATLAS, QTAir, BPA, Zebraxx, MDM, and Status Engine.',
      'Supported regional users with system errors, access management, shipment cancellations, deletions, and Air Waybill (AWB) creation.',
      'Investigated and troubleshot critical system issues, coordinating with regional and global engineering teams to restore operational workflows.',
      'Escalated out-of-scope or complex technical requests to Level 2 engineering teams with detailed diagnostic documentation.',
      'Maintained accurate case records and achieved response-time, accuracy, and service-quality SLAs.',
    ],
  },
  {
    id: 'kn-air-logistics',
    role: 'Air Logistics Specialist',
    company: 'Kuehne + Nagel Global Services Inc.',
    period: 'September 2018 – October 2022',
    current: false,
    highlights: [
      'Processed air freight transactions quickly and accurately, including bookings, shipments, and documentation.',
      'Prepared and e-filed shipping documentation such as Commercial Invoices, Packing Lists, Dangerous Goods declarations, and Airwaybills.',
      'Verified shipment details, weights, dimensions, and charges to ensure compliance and accuracy.',
      'Coordinated with airlines, agents, and internal operational teams to track active shipments and resolve delays.',
      'Managed automated email workflows and document filing to ensure timely and precise distribution.',
      'Maintained strict record-keeping standards while meeting productivity, accuracy, and turnaround-time targets.',
    ],
  },
  {
    id: 'omega-healthcare',
    role: 'Healthcare Support',
    company: 'Omega Healthcare Management Services',
    period: 'January 2018 – May 2018',
    current: false,
    highlights: [
      'Assisted healthcare plan members and providers with inquiries via phone, chat, and email support channels.',
      'Educated callers on health plan benefits, eligibility, coverage, copays, deductibles, and out-of-pocket limits.',
      'Managed claims inquiries, billing questions, claim status updates, and prior authorization requests.',
      'Verified member eligibility and updated sensitive health records while adhering strictly to HIPAA privacy standards.',
      'Coordinated between healthcare providers, pharmacies, and internal teams to facilitate seamless patient care.',
      'Documented case details accurately, achieving top-tier quality, performance, and customer satisfaction metrics.',
    ],
  },
  {
    id: 'conduent',
    role: 'Transaction Processor',
    company: 'Conduent',
    period: 'February 2013 – October 2017',
    current: false,
    highlights: [
      'Processed and verified high volumes of data from scanned documents with high speed and precision.',
      'Handled medical, HECFA, health insurance, and billing paperwork, ensuring full compliance and data completeness.',
      'Validated and corrected complex data entries, including vehicle registrations, plate numbers, and driver licensing details.',
      'Audited documentation for errors, missing information, and formatting inconsistencies prior to final system entry.',
    ],
  },
];

export const education = [
  {
    id: 'ctu',
    degree: 'BS Technology Management',
    institution: 'Cebu Technological University',
    period: '2025 – Present',
    note: 'Evening Program',
  },
  {
    id: 'act',
    degree: 'BS Computer Science',
    institution: 'Asian College of Technology',
    period: '2009 – 2010',
    note: null,
  },
];

export const skillGroups = [
  {
    id: 'core',
    title: 'Core',
    items: [
      'Customer Service',
      'Healthcare Support',
      'System Support',
      'Data Entry & Processing',
      'Problem Solving',
    ],
  },
  {
    id: 'working-style',
    title: 'Working style',
    items: [
      'Professional Communication',
      'Leadership',
      'Team Collaboration',
      'SLA & Quality Focus',
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Systems',
    items: [
      'Google Workspace',
      'Photo Editing',
      'Calendar & Meeting Organization',
      'SALOG, THS/ATLAS, QTAir, BPA, Zebraxx, MDM',
    ],
  },
  {
    id: 'craft',
    title: 'Craft',
    items: [
      'Photogrammetric Correction',
      'HIPAA & Logistics Documentation',
      'CRM & Case Escalation',
      'Virtual Assistant Operations',
    ],
  },
];

export const certificates = [
  {
    id: 'va-google-workspace',
    title: 'Certificate of Training — Virtual Assistant Training (Google Workspace)',
    shortTitle: 'Virtual Assistant Training (Google Workspace)',
    issuer: 'Clairvoyance',
    date: 'February 17, 2024',
    details: 'Completed the 1-week Virtual Assistant Training focused on Google Workspace.',
    credentialId: 'CV-VA-WS001847',
    category: 'Virtual Assistant Training',
    image: certVaGoogleWorkspace,
  },
  {
    id: 'va-training-core',
    title: 'Certificate of Training — Virtual Assistant Training',
    shortTitle: 'Virtual Assistant Core Training',
    issuer: 'Clairvoyance',
    date: 'February 13, 2024',
    details:
      'Completed the 2-week Virtual Assistant Training covering Appointment Setter, Social Media Manager, and Administrative Assistant.',
    credentialId: 'CV-VA-BC010362',
    category: 'Virtual Assistant Training',
    image: certVaTrainingCore,
  },
  {
    id: 'korean-eps-topik',
    title: 'Certificate of Completion — Korean Language Tutorial Program (EPS-TOPIK)',
    shortTitle: 'Korean Language Program (EPS-TOPIK)',
    issuer: 'Roland Flores Korean Language Training and Review Center Inc.',
    date: 'May 27, 2023',
    details:
      'Completed 60 hours of Korean Language Tutorial Program designed for EPS-TOPIK (Employment Permit System – Test of Proficiency in Korean) in Cebu City, Philippines.',
    credentialId: 'SN-AC-23-000965',
    category: 'Language Proficiency',
    image: certKoreanEpsTopik,
  },
  {
    id: 'va-scholarship-enrollment',
    title: 'Certificate of Enrollment & Scholarship Award — Virtual Assistant Training',
    shortTitle: 'VA Training Scholarship & Enrollment',
    issuer: 'Clairvoyance',
    date: 'January 26, 2024',
    details:
      'Awarded a company-sponsored Training Scholarship and official enrollment in Online Virtual Assistant Training at Clairvoyance.',
    credentialId: 'Scholarship Award',
    category: 'Scholarship & Recognition',
    image: certVaScholarship,
  },
];
