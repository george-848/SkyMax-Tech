export type PageId = 'home' | 'about' | 'services' | 'training' | 'solutions' | 'projects' | 'contact';
export type SectionId =
  | 'hero'
  | 'about'
  | 'services'
  | 'training'
  | 'why-us'
  | 'projects'
  | 'process'
  | 'tech'
  | 'contact';
export type LanguageCode = 'en' | 'fr';

export interface LanguageOption {
  code: LanguageCode;
  shortLabel: string;
  label: string;
  regionNote: string;
}

export const DEFAULT_LANGUAGE: LanguageCode = 'en';

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'en',
    shortLabel: 'EN',
    label: 'English',
    regionNote: 'Ghana & Global',
  },
  {
    code: 'fr',
    shortLabel: 'FR',
    label: 'Français',
    regionNote: 'Afrique de l’Ouest',
  },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  callout?: string;
  summary: string;
  description: string;
  highlights: string[];
  capabilities: string[];
  deliverables: string[];
  iconName: 'code' | 'cloud' | 'server' | 'network' | 'shield' | 'briefcase';
}

export interface ProjectItem {
  id: string;
  title: string;
  category:
    | 'Full-Stack SaaS'
    | 'Cloud & DevOps'
    | 'IT Infrastructure'
    | 'Networking'
    | 'CCTV & Security';
  shortDescription: string;
  fullOverview: string;
  architectureHighlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  isDemo: true;
  demoScopeLabel: string;
}

export interface TechCategory {
  category: 'Cloud' | 'DevOps' | 'Systems' | 'Networking' | 'Development' | 'Security';
  summary: string;
  items: {
    name: string;
    role: string;
    code: string;
  }[];
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  outcome: string;
}

export interface SaasAppItem {
  id: string;
  name: string;
  category: string;
  description: string;
  targetCompanies: string[];
  url: string;
  iconName: 'pos' | 'assets';
}

export const SAAS_WEB_APPS: SaasAppItem[] = [
  {
    id: 'pos-system',
    name: 'Enterprise POS & Retail Management System',
    category: 'Point of Sale, Billing & Inventory',
    description:
      'Full-stack POS web platform for fast checkout, barcode billing, multi-branch stock control, supplier tracking, and daily profit reports.',
    targetCompanies: [
      'Retail Shops',
      'Supermarkets',
      'Grocery Stores',
      'Pharmacies',
      'Wholesale Depots',
    ],
    url: 'https://possystem-xi.vercel.app',
    iconName: 'pos',
  },
  {
    id: 'it-assets',
    name: 'IT Assets, Helpdesk & ITSM Platform',
    category: 'IT Asset Control, Helpdesk & ITSM',
    description:
      'Full-stack ITSM & asset SaaS to manage laptops, servers, software licenses, support tickets, SLAs, and staff equipment handovers.',
    targetCompanies: [
      'Corporate Offices',
      'Schools & Universities',
      'Hospitals & Clinics',
      'Banks & FinTech',
      'IT Teams',
    ],
    url: 'https://itassets-pi.vercel.app',
    iconName: 'assets',
  },
];

/**
 * Editable Company Configuration
 * Update company name, contact details, email, WhatsApp number, and social links here.
 */
export const COMPANY_INFO = {
  name: 'SkyMax Technology',
  shortMark: 'ST',
  logoUrl: 'https://i.imgur.com/qp4tkqX.png',
  tagline: 'Business IT, Cloud & SaaS Software',
  footerIntro:
    'Simple web software, cloud hosting, office Wi-Fi, and CCTV security from one team.',
  location: 'Ghana',
  locationDetail: 'On-site in Ghana · Remote support worldwide',
  whatsappDisplay: '0545452076',
  whatsappInternational: '+233 54 545 2076',
  whatsappLink: 'https://wa.me/233545452076',
  emailPlaceholder: 'info@skymaxtechnology.example',
  businessHours: 'Monday – Saturday · 08:00 – 18:00 GMT',
  socialLinks: [
    {label: 'LinkedIn', href: '#', handle: 'SkyMax Technology'},
    {label: 'X (Twitter)', href: '#', handle: '@skymaxtechnology'},
    {label: 'GitHub', href: '#', handle: 'skymax-technology'},
    {label: 'Facebook', href: '#', handle: 'SkyMax Technology'},
  ],
  copyrightYear: new Date().getFullYear(),
} as const;

export interface TrainingTrack {
  id: string;
  number: string;
  title: string;
  focus: string;
  summary: string;
  formatLabel: string;
  iconName: 'cloud' | 'network' | 'server' | 'code';
}

export const TRAINING_LINKS = {
  videosUrl: '#',
  instructorLedUrl: '#',
} as const;

export const TRAINING_TRACKS: TrainingTrack[] = [
  {
    id: 'cloud-devops-training',
    number: '01',
    title: 'Cloud & DevOps Basics',
    focus: 'AWS, Linux & Docker',
    summary: 'Learn how to launch cloud servers, set up SSL, and automate daily backups.',
    formatLabel: 'Self-Paced Videos · Live Labs',
    iconName: 'cloud',
  },
  {
    id: 'networking-mikrotik-training',
    number: '02',
    title: 'Office Networking & MikroTik',
    focus: 'Wi-Fi, VLANs & VPNs',
    summary: 'Configure business routers, separate guest Wi-Fi, and connect branch offices.',
    formatLabel: 'Self-Paced Videos · Live Labs',
    iconName: 'network',
  },
  {
    id: 'sysadmin-m365-training',
    number: '03',
    title: 'Windows Server & Microsoft 365',
    focus: 'Active Directory & Security',
    summary: 'Manage staff accounts, shared folders, permissions, and reliable server recovery.',
    formatLabel: 'Self-Paced Videos · Live Labs',
    iconName: 'server',
  },
  {
    id: 'saas-web-training',
    number: '04',
    title: 'Full-Stack Web & SaaS Apps',
    focus: 'React, Node.js & Cloud DB',
    summary: 'Build fast business portals, role-based logins, and live reporting dashboards.',
    formatLabel: 'Self-Paced Videos · Live Labs',
    iconName: 'code',
  },
];

export const HERO_MEDIA = {
  image: '/src/assets/images/african_hero_cloud_1795985296250.jpg',
  alt: 'Accra twilight skyline connected by glowing cyan, violet, and amber cloud computing circuit streams inspired by West African geometric motifs',
};

export const ABOUT_MEDIA = {
  image: '/src/assets/images/african_about_team_1795985297280.jpg',
  alt: 'African software and systems engineers collaborating in an Accra technology studio over cloud metrics and network architecture displays',
};

export const TRUST_PILLARS = [
  {
    index: '01',
    title: 'One Team',
    detail: 'Software, cloud, office Wi-Fi, Starlink, radio links, and CCTV handled together.',
  },
  {
    index: '02',
    title: 'Built-In Security',
    detail: 'Protected logins, separated networks, and daily backups.',
  },
  {
    index: '03',
    title: 'Room to Grow',
    detail: 'Works smoothly for one office or multiple branches.',
  },
  {
    index: '04',
    title: 'Plain-English Help',
    detail: 'Clear handover guides and fast technical support.',
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'saas-applications',
    number: '01',
    title: 'Full-Stack SaaS Web Applications',
    summary: 'Custom portals, billing, HR, inventory, and CRM web apps.',
    description:
      'Web software that manages clients, billing, stock, and team workflows in one place.',
    highlights: [
      'Custom SaaS web apps',
      'Client & staff portals',
      'Automated billing & invoices',
      'CRM, HR & inventory tools',
    ],
    capabilities: [
      'Full-stack SaaS web apps',
      'Multi-tenant client portals',
      'Subscription & invoice billing',
      'Inventory & stock tracking',
      'CRM & ERP business tools',
      'HR, payroll & attendance',
      'Clinic & hospital systems',
      'School & student portals',
      'Multi-branch dashboards',
      'IT asset tracking',
      'Third-party API links',
    ],
    deliverables: [
      'Mobile-ready web app for staff and clients',
      'User roles, login security, and cloud database',
      'Live launch, daily backups, and staff training',
    ],
    iconName: 'code',
  },
  {
    id: 'cloud-computing',
    number: '02',
    title: 'Cloud Hosting & Deployment',
    callout: 'Keep your business apps fast and online.',
    summary: 'AWS, Azure, and Google Cloud setup with daily backups.',
    description:
      'Cloud servers, automatic software updates, and daily backups to keep systems online.',
    highlights: [
      'AWS, Azure & Google Cloud',
      'Windows & Linux servers',
      'Docker & automated updates',
      'Monitoring & daily backups',
    ],
    capabilities: [
      'AWS cloud hosting',
      'Microsoft Azure setup',
      'Google Cloud hosting',
      'Cloud server provisioning',
      'Windows & Linux deployment',
      'Cloud migration',
      'SaaS app deployment',
      'Docker containers',
      'Automated CI/CD releases',
      'Jenkins & GitHub Actions',
      'Kubernetes auto-scaling',
      'Uptime monitoring',
      'Automated disaster backups',
    ],
    deliverables: [
      'Secure cloud servers with SSL certificates',
      'Zero-downtime automated software releases',
      'Daily off-site backups and recovery tests',
    ],
    iconName: 'cloud',
  },
  {
    id: 'system-administration',
    number: '03',
    title: 'System Administration & IT Support',
    summary: 'Office servers, Microsoft 365, staff logins, and fast IT help.',
    description:
      'Central staff logins, shared company files, Microsoft 365, and fast remote or on-site support.',
    highlights: [
      'Windows & Linux servers',
      'Active Directory & M365',
      'Shared files, DNS & DHCP',
      'Hyper-V & fast IT help',
    ],
    capabilities: [
      'Windows Server management',
      'Linux server management',
      'Active Directory & policies',
      'Microsoft 365 administration',
      'Staff access control',
      'DNS & DHCP setup',
      'Shared file servers',
      'Hyper-V virtual servers',
      'System backup & restore',
      'IT troubleshooting',
      'Remote & on-site help',
      'Routine IT maintenance',
    ],
    deliverables: [
      'Central staff logins and security rules',
      'Virtual servers with verified daily backups',
      'Fast remote help and scheduled check-ups',
    ],
    iconName: 'server',
  },
  {
    id: 'networking',
    number: '04',
    title: 'Business Networking & Wi-Fi',
    summary: 'Office cabling, MikroTik routers, UniFi Wi-Fi, and VPNs.',
    description:
      'Strong office Wi-Fi, separated staff and guest networks, and secure branch links.',
    highlights: [
      'Network design & cabling',
      'MikroTik & UniFi Wi-Fi',
      'Building wireless links',
      'Firewalls & office VPNs',
    ],
    capabilities: [
      'Office network setup',
      'LAN & WAN deployment',
      'Starlink business internet',
      'Point-to-point radio links',
      'MikroTik router setup',
      'Ubiquiti & UniFi Wi-Fi',
      'Separated VLAN networks',
      'Business firewalls',
      'Remote & branch VPNs',
      'Network security setup',
      'Wi-Fi dead-zone fixes',
      'Network troubleshooting',
      'Structured cabling',
    ],
    deliverables: [
      'Labelled cables and tidy server rack',
      'Separate networks for staff, guests, and cameras',
      'Firewall rules and secure remote VPN access',
    ],
    iconName: 'network',
  },
  {
    id: 'cctv-security',
    number: '05',
    title: 'CCTV & Physical Security',
    summary: 'HD cameras, video storage, phone viewing, and smart doors.',
    description:
      'Clear security cameras, mobile viewing, biometric attendance, and smart door access.',
    highlights: [
      'Hikvision & Dahua cameras',
      'NVR recording & mobile view',
      'Biometric attendance & doors',
      'Ongoing camera care',
    ],
    capabilities: [
      'IP CCTV camera setup',
      'Hikvision camera systems',
      'Dahua surveillance',
      'NVR & DVR setup',
      'Phone & PC remote view',
      'Biometric staff clock-in',
      'Smart door access control',
      'Camera maintenance',
      'Office & warehouse security',
    ],
    deliverables: [
      'Clean PoE camera wiring across key entrances',
      'Reliable NVR recording and private phone viewing',
      'Biometric attendance and controlled door access',
    ],
    iconName: 'shield',
  },
  {
    id: 'it-consulting',
    number: '06',
    title: 'IT Consulting & Managed Services',
    summary: 'IT audits, buying advice, security checks, and monthly care.',
    description:
      'Honest system reviews, smart hardware buying advice, and reliable monthly IT support.',
    highlights: [
      'IT & security checks',
      'Tech planning & audits',
      'Hardware buying advice',
      'Guides & monthly support',
    ],
    capabilities: [
      'IT setup reviews',
      'Technology consulting',
      'IT roadmap planning',
      'IT asset tracking',
      'Hardware & licence advice',
      'Scheduled maintenance',
      'Security risk checks',
      'Network speed audits',
      'Clear system guides',
      'Ongoing technical support',
    ],
    deliverables: [
      'Plain-English IT and security review report',
      'Right-sized hardware and licence advice',
      'Clear network maps and staff guides',
    ],
    iconName: 'briefcase',
  },
];

export const SOLUTIONS = [
  {
    index: '01',
    sector: 'Multi-Office Firms',
    title: 'Shared Software & Connected Branches',
    description:
      'Unite every branch with one operations portal, secure VPNs, strong Wi-Fi, and remote CCTV.',
    includedServices: ['SaaS Web App', 'Office Wi-Fi', 'CCTV Security'],
  },
  {
    index: '02',
    sector: 'Clinics & Schools',
    title: 'Patient, Student & Campus Systems',
    description:
      'Simple patient or student portals backed by reliable Wi-Fi, staff logins, and biometric doors.',
    includedServices: ['SaaS Portals', 'Staff Logins', 'Biometrics'],
  },
  {
    index: '03',
    sector: 'Startups & SaaS',
    title: 'SaaS Product Launch & Cloud Hosting',
    description:
      'Build and launch multi-client web software on AWS, Azure, or Google Cloud with daily backups.',
    includedServices: ['SaaS Web App', 'Cloud Hosting', 'Auto Updates'],
  },
  {
    index: '04',
    sector: 'Corporate Offices',
    title: 'Modern Office IT & Support',
    description:
      'Run daily work smoothly with Microsoft 365, central servers, separated Wi-Fi, and fast help.',
    includedServices: ['System Admin', 'Microsoft 365', 'IT Consulting'],
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: 'All-In-One Partner',
    description: 'Software, cloud, servers, Wi-Fi, and CCTV handled by one team.',
  },
  {
    title: 'Built for Business',
    description: 'Practical tools chosen to save time and cut manual work.',
  },
  {
    title: 'Reliable Cloud',
    description: 'Automated updates and backups keep your systems online.',
  },
  {
    title: 'Safe & Scalable',
    description: 'Protected networks and logins that grow with your team.',
  },
  {
    title: 'Plain-English Help',
    description: 'Fast remote and on-site support with zero tech jargon.',
  },
  {
    title: 'Fits Your Workflow',
    description: 'Setups tailored to your team size and office layout.',
  },
  {
    title: 'No Wasted Spend',
    description: 'Right-sized hardware and licences that fit your budget.',
  },
  {
    title: 'Long-Term Care',
    description: 'Clear guides and dependable support long after launch.',
  },
] as const;

export const ABOUT_DATA = {
  headline: 'Simple Technology That Works.',
  lead: 'We build practical web software, cloud servers, office networks, and security systems for growing organisations.',
  body: 'One accountable team replaces separate contractors for apps, servers, cabling, and CCTV.',
  mission: 'Deliver reliable software, cloud hosting, and networks that help teams work faster.',
  vision: 'Be the IT partner businesses trust for honest advice and clean execution.',
  approach: 'Listen first, build only what fits, test backups, and stay available to support.',
  values: [
    {
      name: 'Reliability',
      detail: 'Systems built for steady daily uptime.',
    },
    {
      name: 'Practical Tools',
      detail: 'Modern tech used only where it saves real time.',
    },
    {
      name: 'Security First',
      detail: 'Controlled staff access, safe networks, and daily backups.',
    },
    {
      name: 'Clean Delivery',
      detail: 'Tidy installations, clear timelines, and written guides.',
    },
    {
      name: 'Ongoing Care',
      detail: 'Regular updates and upgrades as you grow.',
    },
  ],
} as const;

export const TECH_EXPERTISE: TechCategory[] = [
  {
    category: 'Cloud',
    summary: 'Cloud hosting, migrations, and automated backups.',
    items: [
      {name: 'AWS', role: 'Cloud Servers, Storage & Databases', code: 'AWS'},
      {name: 'Microsoft Azure', role: 'Business Cloud & Microsoft Identity', code: 'AZR'},
      {name: 'Google Cloud', role: 'Scalable App Hosting & Storage', code: 'GCP'},
    ],
  },
  {
    category: 'DevOps',
    summary: 'Automated deployments, containers, and server setup.',
    items: [
      {name: 'Docker', role: 'Portable Application Packaging', code: 'DOC'},
      {name: 'Kubernetes', role: 'Auto-Scaling Cloud Containers', code: 'K8S'},
      {name: 'Jenkins', role: 'Automated Build & Test Pipelines', code: 'JNK'},
      {name: 'GitHub Actions', role: 'Zero-Downtime Code Releases', code: 'GHA'},
      {name: 'Terraform', role: 'Repeatable Cloud Setup', code: 'TRF'},
    ],
  },
  {
    category: 'Systems',
    summary: 'Staff access governance, virtual servers, and server care.',
    items: [
      {name: 'Windows Server', role: 'Company Logins, Shared Files & Roles', code: 'WIN'},
      {name: 'Linux', role: 'Reliable Ubuntu & Debian Cloud Hosts', code: 'LNX'},
      {name: 'Active Directory', role: 'Central Staff Accounts & Policies', code: 'AD'},
      {name: 'Hyper-V', role: 'Virtual Server Consolidation', code: 'HYP'},
    ],
  },
  {
    category: 'Networking',
    summary: 'Office routing, Starlink, radio bridges, business Wi-Fi, and VPNs.',
    items: [
      {name: 'Starlink', role: 'High-Speed Business Satellite Internet', code: 'STL'},
      {name: 'Radio Links', role: 'Point-to-Point Wireless Bridges', code: 'RAD'},
      {name: 'MikroTik & Cisco', role: 'Enterprise Routing, Switching & Failover', code: 'M&C'},
      {name: 'Ubiquiti', role: 'Business Switches & AirMAX Radios', code: 'UBQ'},
      {name: 'UniFi', role: 'Multi-Floor Office Wi-Fi Management', code: 'UFI'},
      {name: 'TCP/IP', role: 'Network Design, VLANs, DNS & DHCP', code: 'NET'},
      {name: 'VPN', role: 'Encrypted Remote & Branch Connections', code: 'VPN'},
    ],
  },
  {
    category: 'Development',
    summary: 'Full-stack SaaS interfaces, APIs, and cloud databases.',
    items: [
      {name: 'React', role: 'Fast SaaS Web Interfaces', code: 'RCT'},
      {name: 'Node.js', role: 'Backend APIs & Business Logic', code: 'NOD'},
      {name: 'JavaScript', role: 'Full-Stack Web Engineering', code: 'JS'},
      {name: 'Firebase', role: 'User Login, Hosting & App Services', code: 'FB'},
      {name: 'Firestore', role: 'Real-Time Cloud Data Storage', code: 'FST'},
    ],
  },
  {
    category: 'Security',
    summary: 'Firewalls, HD security cameras, recording, and door access.',
    items: [
      {name: 'Hikvision', role: 'HD Cameras, Recorders & Access Control', code: 'HIK'},
      {name: 'Dahua', role: 'Business Surveillance & Biometrics', code: 'DAH'},
      {name: 'CCTV', role: 'PoE Camera Setup & Remote Viewing', code: 'CAM'},
      {name: 'Firewalls', role: 'Network Protection & Traffic Control', code: 'FWL'},
    ],
  },
];

export const DEMO_PROJECTS: ProjectItem[] = [
  {
    id: 'demo-saas-platform',
    title: 'SaaS Operations & Client Portal',
    category: 'Full-Stack SaaS',
    shortDescription:
      'All-in-one web portal for client accounts, team tasks, billing, and live reports.',
    fullOverview:
      'Sample web app showing how businesses manage client workspaces, invoices, and daily tasks from any browser.',
    architectureHighlights: [
      'Separate client workspaces with private data',
      'Role access for admins, staff, and clients',
      'Automated invoices and live sales dashboards',
      'Encrypted cloud database with daily backups',
    ],
    technologies: ['React', 'Node.js', 'JavaScript', 'Firebase', 'Firestore'],
    image: '/src/assets/images/african_saas_workspace_1795985297242.jpg',
    imageAlt: 'African software architect building a full-stack SaaS analytics dashboard in a contemporary West African tech hub',
    isDemo: true,
    demoScopeLabel: 'Sample · SaaS Web Application',
  },
  {
    id: 'demo-cloud-cicd',
    title: 'Automated Cloud Hosting Setup',
    category: 'Cloud & DevOps',
    shortDescription:
      'Reliable cloud servers using Docker, Kubernetes, GitHub Actions, and daily backups.',
    fullOverview:
      'Sample cloud setup built for zero-downtime updates, automatic scaling, and fast recovery on AWS and Linux.',
    architectureHighlights: [
      'Docker containers scaled automatically via Kubernetes',
      'Automated testing and updates via GitHub Actions',
      'Consistent cloud servers built with Terraform',
      'Off-site daily backups, SSL, and uptime alerts',
    ],
    technologies: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'Terraform', 'Linux'],
    image: '/src/assets/images/african_cloud_datacenter_1795985297661.jpg',
    imageAlt: 'African cloud engineer inspecting illuminated fiber-optic server rack blades in a modern enterprise data center',
    isDemo: true,
    demoScopeLabel: 'Sample · Cloud Hosting Blueprint',
  },
  {
    id: 'demo-hybrid-ad',
    title: 'Central Office Server & Microsoft 365',
    category: 'IT Infrastructure',
    shortDescription:
      'Central staff logins, Microsoft 365 sync, shared folders, and virtual servers.',
    fullOverview:
      'Sample office setup replacing scattered PCs with central staff accounts, security rules, and backed-up servers.',
    architectureHighlights: [
      'Windows Server logins with department rules',
      'Hyper-V virtual servers separating apps and files',
      'Protected shared folders by department',
      'Daily image backups synced with Microsoft 365',
    ],
    technologies: ['Windows Server', 'Active Directory', 'Hyper-V', 'Microsoft Azure', 'Linux'],
    image: '/src/assets/images/african_about_team_1795985297280.jpg',
    imageAlt: 'African IT engineers reviewing centralised office server and Microsoft 365 health metrics in Accra',
    isDemo: true,
    demoScopeLabel: 'Sample · Office Server Blueprint',
  },
  {
    id: 'demo-unifi-network',
    title: 'Office Network, MikroTik & UniFi Wi-Fi',
    category: 'Networking',
    shortDescription:
      'Multi-floor Wi-Fi with automatic backup internet and separated guest networks.',
    fullOverview:
      'Sample network setup with dual-internet failover, tidy racks, and separate VLANs for staff, guests, and cameras.',
    architectureHighlights: [
      'MikroTik router with automatic dual-ISP failover',
      'Separate VLANs for Staff, Guests, Phones, and CCTV',
      'Ceiling UniFi access points for whole-office Wi-Fi',
      'Encrypted VPN for branch offices and remote staff',
    ],
    technologies: ['MikroTik', 'Ubiquiti', 'UniFi', 'TCP/IP', 'VPN', 'Firewalls'],
    image: '/src/assets/images/african_office_network_1795985299280.jpg',
    imageAlt: 'African network engineer configuring structured switching racks and ceiling-mounted business Wi-Fi access points',
    isDemo: true,
    demoScopeLabel: 'Sample · Office Network Blueprint',
  },
  {
    id: 'demo-cctv-access',
    title: 'HD CCTV & Biometric Door Entry',
    category: 'CCTV & Security',
    shortDescription:
      'Hikvision and Dahua cameras, NVR storage, phone view, and biometric door control.',
    fullOverview:
      'Sample security setup combining HD entrance cameras, an isolated camera network, biometric clock-in, and smart doors.',
    architectureHighlights: [
      'Hikvision & Dahua PoE cameras across key entries',
      'Private camera network isolated from guest Wi-Fi',
      'Biometric attendance clock-in with HR export',
      'Encrypted live camera viewing on phone and PC',
    ],
    technologies: ['Hikvision', 'Dahua', 'CCTV', 'Firewalls', 'TCP/IP'],
    image: '/src/assets/images/african_security_cctv_1795985299140.jpg',
    imageAlt: 'Commercial HD IP dome security camera, biometric access terminal, and African security operations desk',
    isDemo: true,
    demoScopeLabel: 'Sample · Security Blueprint',
  },
  {
    id: 'demo-starlink-radio',
    title: 'Starlink & Point-to-Point Radio Setup',
    category: 'Networking',
    shortDescription:
      'Starlink business internet paired with long-range wireless radio links across buildings.',
    fullOverview:
      'Sample connectivity setup combining rooftop Starlink satellite internet, Ubiquiti point-to-point radio bridges, and MikroTik failover routing.',
    architectureHighlights: [
      'Weatherproof rooftop Starlink mounting with Ethernet bypass',
      'Point-to-point radio links connecting remote warehouses and branches',
      'MikroTik router balancing Starlink and local fiber internet',
      'Clean surge protection, grounded masts, and indoor Wi-Fi distribution',
    ],
    technologies: ['Starlink', 'Radio Links', 'MikroTik', 'Ubiquiti', 'UniFi'],
    image: '/src/assets/images/african_starlink_radio_1796026736753.jpg',
    imageAlt: 'African network engineer installing a commercial rooftop Starlink dish and point-to-point wireless radio antenna in Accra',
    isDemo: true,
    demoScopeLabel: 'Sample · Starlink & Radio Link Setup',
  },
];

export const WORKING_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Initial Call',
    description: 'Tell us your goals and budget via call, WhatsApp, or site visit.',
    outcome: 'Clear shared goals',
  },
  {
    step: '02',
    title: 'System Check',
    description: 'We inspect your software, servers, Wi-Fi, or camera needs.',
    outcome: 'Verified scope',
  },
  {
    step: '03',
    title: 'Clear Plan',
    description: 'Get a simple feature or gear list, timeline, and fixed quote.',
    outcome: 'Approved quote',
  },
  {
    step: '04',
    title: 'Build & Install',
    description: 'We build your web app, set up cloud servers, or fit cabling and CCTV.',
    outcome: 'Working system',
  },
  {
    step: '05',
    title: 'Test & Train',
    description: 'We verify backups and security, then train your team with clear guides.',
    outcome: 'Ready team',
  },
  {
    step: '06',
    title: 'Ongoing Care',
    description: 'We handle updates, fixes, and upgrades as your business grows.',
    outcome: 'Reliable uptime',
  },
];

export interface LocalizedSiteContent {
  metaTitle: string;
  nav: Record<SectionId, string> & {
    cta: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    whatsappPrefix: string;
  };
  hero: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    audiences: [string, string, string];
    cloudEngineLabel: string;
    cloudComputeLabel: string;
    floatingProducts: [string, string, string, string, string];
  };
  trustPillars: {
    index: string;
    title: string;
    detail: string;
  }[];
  about: {
    eyebrow: string;
    heading: string;
    photoTag: string;
    missionTitle: string;
    visionTitle: string;
    showValuesLabel: string;
    hideValuesLabel: string;
    scheduleCta: string;
    lead: string;
    body: string;
    mission: string;
    vision: string;
    approach: string;
    values: {name: string; detail: string}[];
  };
  servicesSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    whatYouGet: string;
    viewDeliverables: string;
    hideDetails: string;
    seeAllPrefix: string;
    seeAllSuffix: string;
    requestQuote: string;
  };
  services: ServiceItem[];
  trainingSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    videosCta: string;
    videosCaption: string;
    instructorCta: string;
    instructorCaption: string;
    bookTeamCta: string;
    watchTrackVideos: string;
    joinLiveSite: string;
    tracks: TrainingTrack[];
  };
  whySection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    ownershipTitle: string;
    ownershipDetail: string;
    solutionsEyebrow: string;
    solutionsHeading: string;
    solutionsCta: string;
    discussBtn: string;
    integratedOptionLabel: string;
  };
  whyChooseUs: {title: string; description: string}[];
  solutions: {
    index: string;
    sector: string;
    title: string;
    description: string;
    includedServices: string[];
  }[];
  projectsSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    sampleSetupBadge: string;
    viewDetails: string;
    categoryLabels: Record<'All' | ProjectItem['category'], string>;
  };
  projects: ProjectItem[];
  processSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    stepWord: string;
    ofWord: string;
    keyOutcomeLabel: string;
  };
  workingProcess: ProcessStep[];
  techSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    tabLabels: Record<'All' | TechCategory['category'], string>;
    roleOverrides?: Record<string, string>;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    whatsappCardTitle: string;
    phoneLabel: string;
    emailLabel: string;
    coverageLabel: string;
    location: string;
    locationDetail: string;
    businessHours: string;
    formTitle: string;
    formSubtitlePrefix: string;
    formSubtitleSuffix: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    businessNameLabel: string;
    optionalTag: string;
    businessNamePlaceholder: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    phoneFieldLabel: string;
    serviceFieldLabel: string;
    extraServiceOptions: {
      training: string;
      integrated: string;
      general: string;
    };
    summaryLabel: string;
    summaryPlaceholder: string;
    submitBtn: string;
    submitHint: string;
    errors: {
      fullName: string;
      email: string;
      phone: string;
      service: string;
      description: string;
    };
    readyTitle: string;
    readySubtitlePrefix: string;
    readySubtitleSuffix: string;
    summaryServiceLabel: string;
    sendWhatsAppBtn: string;
    sendEmailBtn: string;
    editDetailsBtn: string;
    startAnotherBtn: string;
  };
  footer: {
    intro: string;
    stayUpdated: string;
    subscribedMessage: string;
    emailInputLabel: string;
    subscribeAria: string;
    coreServicesTitle: string;
    navigationTitle: string;
    contactScopeTitle: string;
    serviceRegionLabel: string;
    locationDetail: string;
    whatsappDirectLabel: string;
    bookConsultation: string;
    howWeDeliver: string;
    steps: [string, string, string];
    emailUs: string;
    privacy: string;
    terms: string;
  };
  modals: {
    servicePrefix: string;
    closeServiceAria: string;
    whatIsIncluded: string;
    whatYouReceive: string;
    requestQuote: string;
    discussWhatsApp: string;
    whatsappEnquiryPrefix: string;
    closeProjectAria: string;
    sampleSetupTag: string;
    keyFeatures: string;
    toolsUsed: string;
    requestSimilar: string;
    closeBtn: string;
    privacyTitle: string;
    termsTitle: string;
    closeLegalAria: string;
    privacyParagraphs: string[];
    termsParagraphs: string[];
    saasAppsEyebrow: string;
    saasAppsTitle: string;
    saasAppsSubtitle: string;
    builtForLabel: string;
    openAppSite: string;
    requestCustomApp: string;
    closeSaasAppsAria: string;
  };
  saasApps: SaasAppItem[];
  controls: {
    themeButtonPrefix: string;
    themeEyebrow: string;
    themeTitle: string;
    closeThemeAria: string;
    modeLabels: Record<'Dark' | 'Light', string>;
    themes: Record<
      string,
      {name: string; description: string}
    >;
    languageLabel: string;
    switchLanguageAria: string;
  };
}

export const I18N: Record<LanguageCode, LocalizedSiteContent> = {
  en: {
    metaTitle: `${COMPANY_INFO.name} | Business IT, Cloud & Full-Stack SaaS Solutions`,
    nav: {
      hero: 'Home',
      about: 'About',
      services: 'Services',
      training: 'Training',
      'why-us': 'Why Us',
      projects: 'Projects',
      process: 'Process',
      tech: 'Tools',
      contact: 'Contact',
      cta: 'Get Consultation',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
      whatsappPrefix: 'WhatsApp',
    },
    hero: {
      eyebrow: 'Business IT, Cloud & SaaS',
      titlePrefix: 'Simple Tech That Runs',
      titleHighlight: 'Your Business Smoothly',
      subtitle:
        'Custom SaaS web apps, cloud hosting, Starlink & radio links, office Wi-Fi, and CCTV security—built and supported by one team.',
      primaryCta: 'Start Your Project',
      secondaryCta: 'Explore SaaS Apps',
      audiences: ['Companies & Startups', 'Schools & Clinics', 'Ghana & Remote Support'],
      cloudEngineLabel: 'Cloud Engine',
      cloudComputeLabel: 'Cloud Compute',
      floatingProducts: [
        'Full-Stack SaaS',
        'Cloud Hosting',
        'Office Networks',
        'CCTV & Security',
        'Starlink & Radio',
      ],
    },
    trustPillars: TRUST_PILLARS.map((p) => ({...p})),
    about: {
      eyebrow: 'Who We Are',
      heading: 'About SkyMax Technology',
      photoTag: 'How We Work',
      missionTitle: 'Our Mission',
      visionTitle: 'Our Vision',
      showValuesLabel: 'Our Core Values',
      hideValuesLabel: 'Hide Core Values',
      scheduleCta: 'Book a Call',
      lead: ABOUT_DATA.lead,
      body: ABOUT_DATA.body,
      mission: ABOUT_DATA.mission,
      vision: ABOUT_DATA.vision,
      approach: ABOUT_DATA.approach,
      values: ABOUT_DATA.values.map((v) => ({...v})),
    },
    servicesSection: {
      eyebrow: 'What We Do',
      heading: 'Business IT & Software Services',
      subtitle:
        'Clear solutions for web software, cloud servers, office networks, CCTV, and daily IT support.',
      whatYouGet: 'What You Get',
      viewDeliverables: 'See Deliverables',
      hideDetails: 'Hide Details',
      seeAllPrefix: 'See all',
      seeAllSuffix: 'features',
      requestQuote: 'Get a Quote',
    },
    services: SERVICES,
    trainingSection: {
      eyebrow: 'IT Training',
      heading: 'Practical IT Training',
      subtitle:
        'Step-by-step video lessons and live instructor-led classes for staff, students, and IT teams.',
      videosCta: 'Watch Training Videos',
      videosCaption: 'On-demand lessons & walkthroughs',
      instructorCta: 'Instructor-Led Site',
      instructorCaption: 'Live cohorts, Q&A & guided labs',
      bookTeamCta: 'Book Team Training',
      watchTrackVideos: 'Watch Videos',
      joinLiveSite: 'Instructor-Led',
      tracks: TRAINING_TRACKS,
    },
    whySection: {
      eyebrow: 'Why SkyMax',
      heading: 'Why Businesses Work With Us',
      subtitle:
        'One accountable team for your software, cloud hosting, office Wi-Fi, and security.',
      ownershipTitle: 'Full Ownership',
      ownershipDetail:
        'You own your code, cloud accounts, and hardware with clear handover guides.',
      solutionsEyebrow: 'Industry Setups',
      solutionsHeading: 'Complete Packages For Your Industry',
      solutionsCta: 'Request Custom Setup',
      discussBtn: 'Discuss',
      integratedOptionLabel: 'Combined Business Setup',
    },
    whyChooseUs: WHY_CHOOSE_US.map((w) => ({...w})),
    solutions: SOLUTIONS.map((s) => ({
      ...s,
      includedServices: [...s.includedServices],
    })),
    projectsSection: {
      eyebrow: 'Sample Work',
      heading: 'Example Business Setups',
      subtitle:
        'Explore sample blueprints for SaaS apps, cloud servers, office networks, and CCTV.',
      sampleSetupBadge: 'Sample Setup',
      viewDetails: 'View Details',
      categoryLabels: {
        All: 'All Setups',
        'Full-Stack SaaS': 'Full-Stack SaaS',
        'Cloud & DevOps': 'Cloud & DevOps',
        'IT Infrastructure': 'Office Servers',
        Networking: 'Office Wi-Fi',
        'CCTV & Security': 'CCTV & Security',
      },
    },
    projects: DEMO_PROJECTS,
    processSection: {
      eyebrow: 'How We Work',
      heading: 'Simple 6-Step Delivery',
      subtitle: 'Six clear steps from first call to launch, training, and ongoing care.',
      stepWord: 'Step',
      ofWord: 'of',
      keyOutcomeLabel: 'Outcome',
    },
    workingProcess: WORKING_PROCESS,
    techSection: {
      eyebrow: 'Trusted Tools',
      heading: 'Platforms We Work With',
      subtitle: 'Proven software, cloud, network, and security tools built for uptime.',
      tabLabels: {
        All: 'All Tech',
        Cloud: 'Cloud',
        DevOps: 'DevOps',
        Systems: 'Systems',
        Networking: 'Networking',
        Development: 'Development',
        Security: 'Security',
      },
    },
    contact: {
      eyebrow: 'Get In Touch',
      heading: 'Discuss Your Project',
      subtitle: 'Message us for SaaS web apps, IT checks, office Wi-Fi, or CCTV quotes.',
      whatsappCardTitle: 'WhatsApp Direct Chat',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      coverageLabel: 'Coverage',
      location: COMPANY_INFO.location,
      locationDetail: COMPANY_INFO.locationDetail,
      businessHours: COMPANY_INFO.businessHours,
      formTitle: 'Request a Consultation',
      formSubtitlePrefix: 'Tell us what you need. Fields marked',
      formSubtitleSuffix: 'are required.',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Kwame Mensah',
      businessNameLabel: 'Business Name',
      optionalTag: '(Optional)',
      businessNamePlaceholder: 'Accra Logistics Ltd',
      emailFieldLabel: 'Email Address',
      emailPlaceholder: 'you@company.com',
      phoneFieldLabel: 'Phone / WhatsApp',
      serviceFieldLabel: 'Service Needed',
      extraServiceOptions: {
        training: 'IT Training & Workshops',
        integrated: 'Multiple / Integrated Solution',
        general: 'General IT Consultation',
      },
      summaryLabel: 'Project Summary',
      summaryPlaceholder: 'Briefly describe what you need, team size, or timeline...',
      submitBtn: 'Review & Send Message',
      submitHint: 'Send directly via WhatsApp or email after checking your details.',
      errors: {
        fullName: 'Please enter your full name.',
        email: 'Please enter a valid email address.',
        phone: 'Please enter a valid phone or WhatsApp number.',
        service: 'Please choose a service.',
        description: 'Please enter at least 10 characters about your project.',
      },
      readyTitle: 'Ready to Send',
      readySubtitlePrefix: 'Thank you,',
      readySubtitleSuffix: '. Choose how to send your enquiry to our team:',
      summaryServiceLabel: 'Service:',
      sendWhatsAppBtn: 'Send via WhatsApp',
      sendEmailBtn: 'Send via Email',
      editDetailsBtn: 'Edit Details',
      startAnotherBtn: 'New Enquiry',
    },
    footer: {
      intro: COMPANY_INFO.footerIntro,
      stayUpdated: 'Stay Updated',
      subscribedMessage: 'Subscribed to SkyMax updates.',
      emailInputLabel: 'Email address for updates',
      subscribeAria: 'Subscribe for updates',
      coreServicesTitle: 'Core Services',
      navigationTitle: 'Navigation',
      contactScopeTitle: 'Contact & Coverage',
      serviceRegionLabel: 'Service Area',
      locationDetail: COMPANY_INFO.locationDetail,
      whatsappDirectLabel: 'WhatsApp Direct',
      bookConsultation: 'Book a Free Call',
      howWeDeliver: 'How We Deliver',
      steps: ['1. Plan', '2. Build', '3. Support'],
      emailUs: 'Email Us',
      privacy: 'Privacy',
      terms: 'Terms',
    },
    modals: {
      servicePrefix: 'Service',
      closeServiceAria: 'Close service details',
      whatIsIncluded: 'Included Features',
      whatYouReceive: 'What You Get',
      requestQuote: 'Get a Quote',
      discussWhatsApp: 'Chat on WhatsApp',
      whatsappEnquiryPrefix: 'Hello, I would like to ask about',
      closeProjectAria: 'Close project details',
      sampleSetupTag: 'Sample Setup',
      keyFeatures: 'Key Features',
      toolsUsed: 'Tools Used',
      requestSimilar: 'Request Similar Setup',
      closeBtn: 'Close',
      privacyTitle: 'Privacy Policy',
      termsTitle: 'Terms & Conditions',
      closeLegalAria: 'Close legal notice',
      privacyParagraphs: [
        `${COMPANY_INFO.name} respects your privacy. Enquiry forms are not saved to any background database or shared with third parties.`,
        'Your details are checked locally in your browser so you can send them directly via WhatsApp or your email app.',
        `Questions? Reach us at ${COMPANY_INFO.emailPlaceholder} or ${COMPANY_INFO.whatsappInternational}.`,
      ],
      termsParagraphs: [
        `Information on this site outlines the IT, SaaS software, cloud, networking, and security services offered by ${COMPANY_INFO.name}.`,
        'Sample setups in the Projects section are examples for planning. Final pricing, timelines, and support terms are agreed in writing.',
      ],
      saasAppsEyebrow: 'Full-Stack SaaS Web Apps',
      saasAppsTitle: 'Live SaaS Applications',
      saasAppsSubtitle: 'Explore our live web applications below and open any app directly.',
      builtForLabel: 'Built For',
      openAppSite: 'Open Web App',
      requestCustomApp: 'Build Custom SaaS App',
      closeSaasAppsAria: 'Close SaaS web apps list',
    },
    saasApps: SAAS_WEB_APPS,
    controls: {
      themeButtonPrefix: 'Theme',
      themeEyebrow: 'Theme Selector',
      themeTitle: 'Choose Your Style',
      closeThemeAria: 'Close theme selector',
      modeLabels: {Dark: 'Dark', Light: 'Light'},
      themes: {
        'cobalt-slate': {
          name: 'Console Dark',
          description: 'Midnight navy #121a2d with cobalt blue & emerald mint',
        },
        'nordic-daylight': {
          name: 'Console Light',
          description: 'Clean #f3f4f6 slate & white cards with royal cobalt #3454d1',
        },
        'graphite-amber': {
          name: 'Graphite Amber',
          description: 'Carbon charcoal paired with precision amber gold',
        },
        'alabaster-teal': {
          name: 'Alabaster Teal',
          description: 'Clean mineral off-white with deep ocean teal',
        },
      },
      languageLabel: 'Language',
      switchLanguageAria: 'Switch site language between English and French',
    },
  },

  fr: {
    metaTitle: `${COMPANY_INFO.name} | Solutions IT, Cloud & Applications SaaS Full-Stack`,
    nav: {
      hero: 'Accueil',
      about: 'À propos',
      services: 'Services',
      training: 'Formations',
      'why-us': 'Atouts',
      projects: 'Projets',
      process: 'Méthode',
      tech: 'Outils',
      contact: 'Contact',
      cta: 'Devis Gratuit',
      openMenuLabel: 'Ouvrir le menu de navigation',
      closeMenuLabel: 'Fermer le menu de navigation',
      whatsappPrefix: 'WhatsApp',
    },
    hero: {
      eyebrow: 'IT d’Entreprise, Cloud & SaaS',
      titlePrefix: 'Des Outils Simples Pour',
      titleHighlight: 'Piloter Votre Activité',
      subtitle:
        'Applications web SaaS, hébergement cloud, Starlink & liaisons radio, Wi-Fi de bureau et vidéosurveillance CCTV—gérés par une seule équipe.',
      primaryCta: 'Lancer Votre Projet',
      secondaryCta: 'Voir Nos Applis SaaS',
      audiences: ['Entreprises & Startups', 'Écoles & Cliniques', 'Ghana & Afrique de l’Ouest'],
      cloudEngineLabel: 'Moteur Cloud',
      cloudComputeLabel: 'Calcul Cloud',
      floatingProducts: [
        'SaaS Full-Stack',
        'Hébergement Cloud',
        'Réseaux de Bureau',
        'CCTV & Sécurité',
        'Starlink & Radio',
      ],
    },
    trustPillars: [
      {
        index: '01',
        title: 'Une Seule Équipe',
        detail: 'Logiciels, cloud, Wi-Fi, Starlink, liaisons radio et caméras gérés ensemble.',
      },
      {
        index: '02',
        title: 'Sécurité Intégrée',
        detail: 'Accès protégés, réseaux séparés et sauvegardes quotidiennes.',
      },
      {
        index: '03',
        title: 'Prêt à Grandir',
        detail: 'Adapté à un seul bureau comme à plusieurs agences.',
      },
      {
        index: '04',
        title: 'Aide En Termes Simples',
        detail: 'Guides clairs à la remise et support technique rapide.',
      },
    ],
    about: {
      eyebrow: 'Qui Sommes-Nous',
      heading: 'À Propos de SkyMax Technology',
      photoTag: 'Notre Méthode',
      missionTitle: 'Notre Mission',
      visionTitle: 'Notre Vision',
      showValuesLabel: 'Nos Valeurs Clés',
      hideValuesLabel: 'Masquer Nos Valeurs',
      scheduleCta: 'Réserver un Appel',
      lead: 'Nous créons des logiciels web pratiques, serveurs cloud, réseaux de bureau et systèmes de sécurité.',
      body: 'Une seule équipe fiable remplace plusieurs prestataires pour vos applis, serveurs, câblages et caméras.',
      mission: 'Fournir des logiciels, du cloud et des réseaux fiables pour travailler plus vite.',
      vision: 'Être le partenaire IT reconnu pour ses conseils honnêtes et son travail soigné.',
      approach: 'Écouter d’abord, proposer l’essentiel, tester les sauvegardes et rester disponible.',
      values: [
        {
          name: 'Fiabilité',
          detail: 'Des systèmes pensés pour rester en ligne chaque jour.',
        },
        {
          name: 'Outils Pratiques',
          detail: 'Des technologies choisies uniquement si elles font gagner du temps.',
        },
        {
          name: 'Sécurité Prioritaire',
          detail: 'Accès contrôlés, réseaux sûrs et sauvegardes quotidiennes.',
        },
        {
          name: 'Livraison Propre',
          detail: 'Installations soignées, délais clairs et guides écrits.',
        },
        {
          name: 'Suivi Continu',
          detail: 'Mises à jour et évolutions au rythme de votre croissance.',
        },
      ],
    },
    servicesSection: {
      eyebrow: 'Nos Domaines',
      heading: 'Services IT & Logiciels d’Entreprise',
      subtitle:
        'Solutions claires pour logiciels web, serveurs cloud, réseaux de bureau, CCTV et support quotidien.',
      whatYouGet: 'Ce Que Vous Obtenez',
      viewDeliverables: 'Voir les Livrables',
      hideDetails: 'Masquer les Détails',
      seeAllPrefix: 'Voir les',
      seeAllSuffix: 'fonctions',
      requestQuote: 'Demander un Devis',
    },
    services: [
      {
        id: 'saas-applications',
        number: '01',
        title: 'Applications Web SaaS Full-Stack',
        summary: 'Portails clients, facturation, RH, stocks et outils CRM.',
        description:
          'Logiciels web pour gérer clients, factures, stocks et tâches d’équipe au même endroit.',
        highlights: [
          'Applis web SaaS sur mesure',
          'Portails clients & équipes',
          'Facturation automatisée',
          'Outils CRM, RH & stocks',
        ],
        capabilities: [
          'Applications web SaaS',
          'Portails clients multi-espaces',
          'Abonnements & facturation',
          'Suivi des stocks & ventes',
          'Outils CRM & ERP métier',
          'RH, paie & présence',
          'Gestion cliniques & hôpitaux',
          'Portails scolaires & étudiants',
          'Tableaux de bord multi-sites',
          'Suivi du parc matériel',
          'Connexions API tierces',
        ],
        deliverables: [
          'Appli web fluide sur PC et mobile pour staff et clients',
          'Rôles utilisateurs, connexions sûres et base cloud',
          'Mise en ligne, sauvegardes quotidiennes et formation',
        ],
        iconName: 'code',
      },
      {
        id: 'cloud-computing',
        number: '02',
        title: 'Hébergement & Déploiement Cloud',
        callout: 'Gardez vos outils rapides et toujours accessibles.',
        summary: 'Configuration AWS, Azure et Google Cloud avec sauvegardes.',
        description:
          'Serveurs cloud rapides, mises à jour automatiques et sauvegardes quotidiennes fiables.',
        highlights: [
          'AWS, Azure & Google Cloud',
          'Serveurs Windows & Linux',
          'Docker & mises à jour auto',
          'Supervision & sauvegardes',
        ],
        capabilities: [
          'Hébergement cloud AWS',
          'Configuration Microsoft Azure',
          'Hébergement Google Cloud',
          'Création de serveurs cloud',
          'Serveurs Windows & Linux',
          'Migration vers le cloud',
          'Déploiement d’applis SaaS',
          'Conteneurs Docker',
          'Mises en ligne auto CI/CD',
          'Jenkins & GitHub Actions',
          'Montée en charge Kubernetes',
          'Suivi de disponibilité 24/7',
          'Sauvegardes de secours auto',
        ],
        deliverables: [
          'Serveurs cloud sécurisés avec certificats SSL',
          'Mises à jour automatiques sans coupure de service',
          'Sauvegardes quotidiennes hors site et tests de reprise',
        ],
        iconName: 'cloud',
      },
      {
        id: 'system-administration',
        number: '03',
        title: 'Administration Systèmes & Support IT',
        summary: 'Serveurs de bureau, Microsoft 365, accès et dépannage.',
        description:
          'Comptes employés centralisés, fichiers partagés, Microsoft 365 et assistance rapide.',
        highlights: [
          'Serveurs Windows & Linux',
          'Active Directory & M365',
          'Fichiers partagés, DNS & DHCP',
          'Hyper-V & support IT rapide',
        ],
        capabilities: [
          'Gestion Windows Server',
          'Gestion serveurs Linux',
          'Active Directory & règles',
          'Administration Microsoft 365',
          'Contrôle d’accès employés',
          'Configuration DNS & DHCP',
          'Serveurs de fichiers partagés',
          'Serveurs virtuels Hyper-V',
          'Sauvegarde & restauration',
          'Dépannage informatique',
          'Aide à distance et sur site',
          'Maintenance IT régulière',
        ],
        deliverables: [
          'Connexions centralisées et règles de sécurité claires',
          'Serveurs virtuels avec sauvegardes quotidiennes vérifiées',
          'Intervention rapide à distance et suivi mensuel',
        ],
        iconName: 'server',
      },
      {
        id: 'networking',
        number: '04',
        title: 'Réseaux d’Entreprise & Wi-Fi',
        summary: 'Câblage, routeurs MikroTik, Wi-Fi UniFi et VPN sécurisés.',
        description:
          'Wi-Fi de bureau stable, réseaux employés/invités séparés et liens sécurisés inter-agences.',
        highlights: [
          'Conception & câblage réseau',
          'MikroTik & Wi-Fi UniFi',
          'Liaisons sans fil inter-bâtiments',
          'Pare-feu & VPN d’entreprise',
        ],
        capabilities: [
          'Installation réseau de bureau',
          'Déploiement LAN & WAN',
          'Routeurs MikroTik',
          'Wi-Fi pro Ubiquiti & UniFi',
          'Liaisons sans fil dédiées',
          'Réseaux VLAN séparés',
          'Pare-feu professionnels',
          'VPN agences & télétravail',
          'Sécurisation du réseau',
          'Correction zones sans Wi-Fi',
          'Dépannage réseau',
          'Câblage structuré étiqueté',
        ],
        deliverables: [
          'Câblage étiqueté et baie réseau proprement rangée',
          'Réseaux séparés pour staff, invités et caméras',
          'Règles pare-feu et accès VPN distant chiffré',
        ],
        iconName: 'network',
      },
      {
        id: 'cctv-security',
        number: '05',
        title: 'Vidéosurveillance CCTV & Sécurité',
        summary: 'Caméras HD, enregistrement, vue mobile et portes biométriques.',
        description:
          'Caméras nettes, visionnage sur téléphone, pointage biométrique et contrôle des portes.',
        highlights: [
          'Caméras Hikvision & Dahua',
          'Enregistrement NVR & vue mobile',
          'Pointage & portes biométriques',
          'Maintenance continue',
        ],
        capabilities: [
          'Installation caméras IP CCTV',
          'Systèmes Hikvision',
          'Vidéosurveillance Dahua',
          'Enregistreurs NVR & DVR',
          'Vue à distance sur mobile/PC',
          'Pointage biométrique staff',
          'Contrôle d’ouverture des portes',
          'Entretien des caméras',
          'Sécurité bureaux & entrepôts',
        ],
        deliverables: [
          'Pose soignée des caméras PoE aux entrées clés',
          'Enregistrement NVR fiable et accès mobile chiffré',
          'Pointage biométrique et contrôle d’accès configurés',
        ],
        iconName: 'shield',
      },
      {
        id: 'it-consulting',
        number: '06',
        title: 'Conseil IT & Services Gérés',
        summary: 'Audits IT, conseil d’achat, bilans sécurité et suivi mensuel.',
        description:
          'Bilans clairs de votre matériel, conseils d’achat adaptés et assistance continue fiable.',
        highlights: [
          'Audits IT & sécurité',
          'Planification & tests réseau',
          'Conseil matériel & licences',
          'Guides & suivi mensuel',
        ],
        capabilities: [
          'Revue d’infrastructure IT',
          'Conseil technologique',
          'Planification informatique',
          'Suivi du parc matériel',
          'Conseils d’achat adaptés',
          'Maintenance planifiée',
          'Vérification risques sécurité',
          'Audit de vitesse réseau',
          'Guides système clairs',
          'Support technique continu',
        ],
        deliverables: [
          'Rapport clair d’audit IT et de sécurité',
          'Recommandations précises de matériel et licences',
          'Plans réseau à jour et guides pour votre équipe',
        ],
        iconName: 'briefcase',
      },
    ],
    trainingSection: {
      eyebrow: 'Formation IT',
      heading: 'Formations IT Pratiques',
      subtitle:
        'Cours vidéo à votre rythme et sessions en direct avec formateur pour équipes, étudiants et techniciens.',
      videosCta: 'Voir les Vidéos',
      videosCaption: 'Leçons vidéo à la demande',
      instructorCta: 'Site Cours en Direct',
      instructorCaption: 'Classes guidées avec formateur',
      bookTeamCta: 'Former Votre Équipe',
      watchTrackVideos: 'Vidéos',
      joinLiveSite: 'Cours en Direct',
      tracks: [
        {
          id: 'cloud-devops-training',
          number: '01',
          title: 'Bases Cloud & DevOps',
          focus: 'AWS, Linux & Docker',
          summary: 'Déployez des serveurs cloud, activez le SSL et automatisez vos sauvegardes.',
          formatLabel: 'Vidéos à la demande · Ateliers en direct',
          iconName: 'cloud',
        },
        {
          id: 'networking-mikrotik-training',
          number: '02',
          title: 'Réseaux de Bureau & MikroTik',
          focus: 'Wi-Fi, VLAN & VPN',
          summary: 'Configurez routeurs pro, Wi-Fi invités séparé et liens entre agences.',
          formatLabel: 'Vidéos à la demande · Ateliers en direct',
          iconName: 'network',
        },
        {
          id: 'sysadmin-m365-training',
          number: '03',
          title: 'Windows Server & Microsoft 365',
          focus: 'Active Directory & Sécurité',
          summary: 'Gérez comptes staff, dossiers partagés, droits et restauration serveur.',
          formatLabel: 'Vidéos à la demande · Ateliers en direct',
          iconName: 'server',
        },
        {
          id: 'saas-web-training',
          number: '04',
          title: 'Développement Web & SaaS',
          focus: 'React, Node.js & Base Cloud',
          summary: 'Créez des portails web rapides, connexions par rôle et tableaux de bord.',
          formatLabel: 'Vidéos à la demande · Ateliers en direct',
          iconName: 'code',
        },
      ],
    },
    whySection: {
      eyebrow: 'Pourquoi SkyMax',
      heading: 'Pourquoi Les Entreprises Nous Choisissent',
      subtitle:
        'Une seule équipe responsable pour vos logiciels, le cloud, le Wi-Fi et la sécurité.',
      ownershipTitle: 'Propriété Totale',
      ownershipDetail:
        'Vous restez propriétaire de votre code, vos comptes cloud et votre matériel.',
      solutionsEyebrow: 'Packs Sectoriels',
      solutionsHeading: 'Solutions Complètes Selon Votre Activité',
      solutionsCta: 'Demander un Pack',
      discussBtn: 'Échanger',
      integratedOptionLabel: 'Solution Entreprise Combinée',
    },
    whyChooseUs: [
      {
        title: 'Partenaire Tout-en-Un',
        description: 'Logiciels, cloud, serveurs, Wi-Fi et caméras gérés par une équipe.',
      },
      {
        title: 'Pensé Pour l’Activité',
        description: 'Des outils choisis pour gagner du temps et réduire la saisie manuelle.',
      },
      {
        title: 'Cloud Fiable',
        description: 'Mises à jour et sauvegardes automatiques pour rester en ligne.',
      },
      {
        title: 'Sûr & Évolutif',
        description: 'Réseaux protégés et accès qui suivent la taille de votre équipe.',
      },
      {
        title: 'Aide Sans Jargon',
        description: 'Support rapide à distance ou sur site expliqué en termes simples.',
      },
      {
        title: 'Adapté à Vos Locaux',
        description: 'Installations dimensionnées selon votre équipe et vos bureaux.',
      },
      {
        title: 'Budget Maîtrisé',
        description: 'Matériel et licences adaptés sans aucune dépense inutile.',
      },
      {
        title: 'Suivi Long Terme',
        description: 'Guides clairs et assistance fiable bien après le lancement.',
      },
    ],
    solutions: [
      {
        index: '01',
        sector: 'Entreprises Multi-Sites',
        title: 'Logiciel Partagé & Agences Connectées',
        description:
          'Reliez chaque agence via un portail commun, des VPN sûrs, un Wi-Fi solide et la CCTV.',
        includedServices: ['Appli Web SaaS', 'Wi-Fi Bureau', 'Sécurité CCTV'],
      },
      {
        index: '02',
        sector: 'Cliniques & Écoles',
        title: 'Portails Patients, Élèves & Campus',
        description:
          'Portails simples soutenus par un Wi-Fi fiable, accès staff contrôlés et portes biométriques.',
        includedServices: ['Portails SaaS', 'Accès Staff', 'Biométrie'],
      },
      {
        index: '03',
        sector: 'Startups & SaaS',
        title: 'Lancement SaaS & Hébergement Cloud',
        description:
          'Créez et lancez votre appli multi-clients sur AWS, Azure ou Google Cloud avec sauvegardes.',
        includedServices: ['Appli SaaS', 'Cloud', 'Mises à Jour Auto'],
      },
      {
        index: '04',
        sector: 'Bureaux Corporatifs',
        title: 'IT de Bureau Moderne & Support',
        description:
          'Travaillez sereinement avec Microsoft 365, serveurs centralisés, Wi-Fi séparé et aide rapide.',
        includedServices: ['Admin Systèmes', 'Microsoft 365', 'Conseil IT'],
      },
    ],
    projectsSection: {
      eyebrow: 'Exemples',
      heading: 'Modèles d’Installations Business',
      subtitle:
        'Découvrez des exemples concrets d’applis SaaS, serveurs cloud, réseaux et caméras.',
      sampleSetupBadge: 'Exemple Type',
      viewDetails: 'Voir les Détails',
      categoryLabels: {
        All: 'Tous les Modèles',
        'Full-Stack SaaS': 'SaaS Full-Stack',
        'Cloud & DevOps': 'Cloud & DevOps',
        'IT Infrastructure': 'Serveurs Bureau',
        Networking: 'Wi-Fi & Réseau',
        'CCTV & Security': 'CCTV & Sécurité',
      },
    },
    projects: [
      {
        ...DEMO_PROJECTS[0],
        title: 'Portail SaaS Opérations & Clients',
        shortDescription:
          'Portail web tout-en-un pour comptes clients, tâches d’équipe, facturation et rapports.',
        fullOverview:
          'Exemple d’application web montrant comment gérer clients, factures et tâches depuis un navigateur.',
        architectureHighlights: [
          'Espaces clients séparés avec données privées',
          'Droits d’accès pour admins, équipes et clients',
          'Factures automatisées et tableaux de bord en direct',
          'Base de données cloud chiffrée et sauvegardée chaque jour',
        ],
        demoScopeLabel: 'Exemple · Application Web SaaS',
      },
      {
        ...DEMO_PROJECTS[1],
        title: 'Hébergement Cloud Automatisé',
        shortDescription:
          'Serveurs cloud fiables sous Docker, Kubernetes, GitHub Actions et sauvegardes quotidiennes.',
        fullOverview:
          'Exemple d’hébergement conçu pour des mises à jour sans coupure et une reprise rapide sur AWS et Linux.',
        architectureHighlights: [
          'Conteneurs Docker ajustés automatiquement via Kubernetes',
          'Tests et mises en ligne automatisés via GitHub Actions',
          'Serveurs cloud reproductibles déployés avec Terraform',
          'Sauvegardes hors site, SSL et alertes de disponibilité',
        ],
        demoScopeLabel: 'Exemple · Architecture Cloud',
      },
      {
        ...DEMO_PROJECTS[2],
        title: 'Serveur de Bureau & Microsoft 365',
        shortDescription:
          'Connexions centralisées, synchronisation Microsoft 365, dossiers partagés et serveurs virtuels.',
        fullOverview:
          'Exemple d’infrastructure remplaçant les postes isolés par des comptes staff centralisés et sauvegardés.',
        architectureHighlights: [
          'Connexions Windows Server avec règles par service',
          'Serveurs virtuels Hyper-V séparant applis et fichiers',
          'Dossiers d’équipe protégés par service',
          'Sauvegardes quotidiennes synchronisées avec Microsoft 365',
        ],
        demoScopeLabel: 'Exemple · Serveur de Bureau',
      },
      {
        ...DEMO_PROJECTS[3],
        title: 'Réseau Bureau, MikroTik & Wi-Fi UniFi',
        shortDescription:
          'Wi-Fi multi-étages avec secours internet automatique et réseau invités séparé.',
        fullOverview:
          'Exemple de réseau avec double connexion internet, baie rangée et VLAN distincts pour staff, invités et caméras.',
        architectureHighlights: [
          'Routeur MikroTik avec bascule automatique double FAI',
          'VLAN séparés pour Staff, Invités, Téléphones et CCTV',
          'Bornes UniFi au plafond pour un Wi-Fi uniforme',
          'VPN chiffré pour agences et collaborateurs distants',
        ],
        demoScopeLabel: 'Exemple · Réseau de Bureau',
      },
      {
        ...DEMO_PROJECTS[4],
        title: 'CCTV HD & Accès Biométrique',
        shortDescription:
          'Caméras Hikvision et Dahua, stockage NVR, vue mobile et contrôle de porte biométrique.',
        fullOverview:
          'Exemple de sécurité associant caméras HD aux entrées, réseau vidéo isolé, pointage et portes intelligentes.',
        architectureHighlights: [
          'Caméras PoE Hikvision & Dahua sur les accès clés',
          'Réseau caméras privé isolé du Wi-Fi public',
          'Pointage biométrique avec export vers les RH',
          'Visionnage chiffré en direct sur téléphone et PC',
        ],
        demoScopeLabel: 'Exemple · Sécurité Physique',
      },
      {
        ...DEMO_PROJECTS[5],
        title: 'Installation Starlink & Liaison Radio',
        shortDescription:
          'Internet professionnel Starlink couplé à des ponts radio longue portée entre bâtiments.',
        fullOverview:
          'Exemple de connectivité réunissant antenne Starlink en toiture, ponts radio point à point et bascule automatique MikroTik.',
        architectureHighlights: [
          'Pose étanche de Starlink en toiture avec mode pont Ethernet',
          'Ponts radio longue portée reliant entrepôts et agences',
          'Routeur MikroTik équilibrant Starlink et fibre locale',
          'Parafoudre, mât mis à la terre et diffusion Wi-Fi interne',
        ],
        demoScopeLabel: 'Exemple · Starlink & Pont Radio',
      },
    ],
    processSection: {
      eyebrow: 'Notre Méthode',
      heading: 'Livraison En 6 Étapes Simples',
      subtitle: 'Six étapes claires du premier appel jusqu’au lancement, à la formation et au suivi.',
      stepWord: 'Étape',
      ofWord: 'sur',
      keyOutcomeLabel: 'Résultat',
    },
    workingProcess: [
      {
        step: '01',
        title: 'Premier Appel',
        description: 'Partagez vos besoins et votre budget par appel, WhatsApp ou visite.',
        outcome: 'Objectifs clairs',
      },
      {
        step: '02',
        title: 'Vérification',
        description: 'Nous vérifions vos logiciels, serveurs, Wi-Fi ou besoins caméras.',
        outcome: 'Périmètre validé',
      },
      {
        step: '03',
        title: 'Plan Clair',
        description: 'Recevez une liste simple d’outils ou fonctions, délais et devis fixe.',
        outcome: 'Devis approuvé',
      },
      {
        step: '04',
        title: 'Création & Pose',
        description: 'Nous créons votre appli, configurons le cloud ou posons câbles et CCTV.',
        outcome: 'Système prêt',
      },
      {
        step: '05',
        title: 'Tests & Formation',
        description: 'Nous testons sauvegardes et sécurité puis formons votre équipe avec guides.',
        outcome: 'Équipe formée',
      },
      {
        step: '06',
        title: 'Suivi Continu',
        description: 'Nous gérons mises à jour, dépannage et évolutions au fil de la croissance.',
        outcome: 'Disponibilité durable',
      },
    ],
    techSection: {
      eyebrow: 'Outils Éprouvés',
      heading: 'Plateformes Utilisées',
      subtitle: 'Outils logiciels, cloud, réseau et sécurité choisis pour leur fiabilité.',
      tabLabels: {
        All: 'Tout Voir',
        Cloud: 'Cloud',
        DevOps: 'DevOps',
        Systems: 'Systèmes',
        Networking: 'Réseaux',
        Development: 'Développement',
        Security: 'Sécurité',
      },
      roleOverrides: {
        AWS: 'Serveurs cloud, stockage & bases de données',
        'Microsoft Azure': 'Cloud pro & identités Microsoft',
        'Google Cloud': 'Hébergement applicatif & stockage',
        Docker: 'Empaquetage portable d’applis',
        Kubernetes: 'Conteneurs cloud à mise à l’échelle auto',
        Jenkins: 'Chaînes auto de test & compilation',
        'GitHub Actions': 'Mises en ligne sans coupure',
        Terraform: 'Déploiement cloud reproductible',
        'Windows Server': 'Connexions d’entreprise & fichiers',
        Linux: 'Serveurs cloud Ubuntu & Debian',
        'Active Directory': 'Comptes employés & règles d’accès',
        'Hyper-V': 'Serveurs virtuels consolidés',
        Starlink: 'Internet satellite haut débit d’entreprise',
        'Radio Links': 'Ponts radio sans fil point à point',
        'MikroTik & Cisco': 'Routage pro, commutation & secours FAI',
        Ubiquiti: 'Commutateurs pro & radios AirMAX',
        UniFi: 'Wi-Fi professionnel multi-étages',
        'TCP/IP': 'Architecture réseau, VLAN, DNS & DHCP',
        VPN: 'Liens distants & agences chiffrés',
        React: 'Interfaces web SaaS rapides',
        'Node.js': 'APIs backend & logique métier',
        JavaScript: 'Développement web full-stack',
        Firebase: 'Connexion utilisateur & hébergement',
        Firestore: 'Base de données cloud temps réel',
        Hikvision: 'Caméras HD, NVR & contrôle d’accès',
        Dahua: 'Vidéosurveillance pro & biométrie',
        CCTV: 'Caméras PoE & vue à distance',
        Firewalls: 'Protection réseau & filtrage',
      },
    },
    contact: {
      eyebrow: 'Contact',
      heading: 'Parlons de Votre Projet',
      subtitle: 'Écrivez-nous pour une appli SaaS, un audit IT, un Wi-Fi pro ou un devis CCTV.',
      whatsappCardTitle: 'Discussion Directe WhatsApp',
      phoneLabel: 'Téléphone',
      emailLabel: 'E-mail',
      coverageLabel: 'Zone',
      location: 'Ghana & Afrique de l’Ouest',
      locationDetail: 'Sur site au Ghana & Afrique de l’Ouest · Support à distance',
      businessHours: 'Lundi – Samedi · 08h00 – 18h00 GMT',
      formTitle: 'Demander une Consultation',
      formSubtitlePrefix: 'Indiquez votre besoin. Les champs marqués',
      formSubtitleSuffix: 'sont requis.',
      fullNameLabel: 'Nom Complet',
      fullNamePlaceholder: 'Kwame Mensah',
      businessNameLabel: 'Entreprise',
      optionalTag: '(Optionnel)',
      businessNamePlaceholder: 'Accra Logistics SARL',
      emailFieldLabel: 'Adresse E-mail',
      emailPlaceholder: 'vous@entreprise.com',
      phoneFieldLabel: 'Téléphone / WhatsApp',
      serviceFieldLabel: 'Service Souhaité',
      extraServiceOptions: {
        training: 'Formation IT & Ateliers',
        integrated: 'Solution Multiple / Intégrée',
        general: 'Consultation IT Générale',
      },
      summaryLabel: 'Résumé du Projet',
      summaryPlaceholder: 'Décrivez brièvement votre besoin, équipe ou délai...',
      submitBtn: 'Vérifier & Envoyer',
      submitHint: 'Envoyez directement par WhatsApp ou e-mail après vérification.',
      errors: {
        fullName: 'Veuillez saisir votre nom complet.',
        email: 'Veuillez saisir un e-mail valide.',
        phone: 'Veuillez saisir un numéro valide.',
        service: 'Veuillez choisir un service.',
        description: 'Veuillez saisir au moins 10 caractères sur votre projet.',
      },
      readyTitle: 'Prêt à Envoyer',
      readySubtitlePrefix: 'Merci,',
      readySubtitleSuffix: '. Choisissez comment envoyer votre demande :',
      summaryServiceLabel: 'Service :',
      sendWhatsAppBtn: 'Envoyer sur WhatsApp',
      sendEmailBtn: 'Envoyer par E-mail',
      editDetailsBtn: 'Modifier',
      startAnotherBtn: 'Nouvelle Demande',
    },
    footer: {
      intro:
        'Logiciels web simples, hébergement cloud, Wi-Fi de bureau et sécurité CCTV par une seule équipe.',
      stayUpdated: 'Restez Informé',
      subscribedMessage: 'Inscrit aux actualités SkyMax.',
      emailInputLabel: 'Adresse e-mail pour les actualités',
      subscribeAria: 'S’inscrire aux actualités',
      coreServicesTitle: 'Services Clés',
      navigationTitle: 'Navigation',
      contactScopeTitle: 'Contact & Portée',
      serviceRegionLabel: 'Zone Desservie',
      locationDetail: 'Sur site au Ghana & Afrique de l’Ouest · Support à distance',
      whatsappDirectLabel: 'WhatsApp Direct',
      bookConsultation: 'Réserver un Appel',
      howWeDeliver: 'Notre Démarche',
      steps: ['1. Planifier', '2. Construire', '3. Suivre'],
      emailUs: 'Écrivez-Nous',
      privacy: 'Confidentialité',
      terms: 'Conditions',
    },
    modals: {
      servicePrefix: 'Service',
      closeServiceAria: 'Fermer les détails du service',
      whatIsIncluded: 'Fonctions Incluses',
      whatYouReceive: 'Ce Que Vous Obtenez',
      requestQuote: 'Demander un Devis',
      discussWhatsApp: 'Discuter sur WhatsApp',
      whatsappEnquiryPrefix: 'Bonjour, je souhaite me renseigner sur',
      closeProjectAria: 'Fermer les détails du projet',
      sampleSetupTag: 'Exemple Type',
      keyFeatures: 'Points Clés',
      toolsUsed: 'Outils Utilisés',
      requestSimilar: 'Demander un Modèle Similaire',
      closeBtn: 'Fermer',
      privacyTitle: 'Politique de Confidentialité',
      termsTitle: 'Conditions Générales',
      closeLegalAria: 'Fermer la notice légale',
      privacyParagraphs: [
        `${COMPANY_INFO.name} respecte votre vie privée. Le formulaire ne sauvegarde ni ne partage vos données avec des tiers.`,
        'Vos infos sont vérifiées localement pour être envoyées directement par WhatsApp ou e-mail.',
        `Questions ? Écrivez à ${COMPANY_INFO.emailPlaceholder} ou au ${COMPANY_INFO.whatsappInternational}.`,
      ],
      termsParagraphs: [
        `Ce site présente les services IT, SaaS, cloud, réseaux et sécurité proposés par ${COMPANY_INFO.name}.`,
        'Les exemples présentés servent de base de discussion. Tarifs, délais et garanties finaux sont confirmés par écrit.',
      ],
      saasAppsEyebrow: 'Applications Web SaaS Full-Stack',
      saasAppsTitle: 'Nos Applications SaaS en Ligne',
      saasAppsSubtitle: 'Découvrez nos applications web ci-dessous et ouvrez chaque site directement.',
      builtForLabel: 'Idéal Pour',
      openAppSite: 'Ouvrir l’Application',
      requestCustomApp: 'Créer une Appli SaaS',
      closeSaasAppsAria: 'Fermer la liste des applications SaaS',
    },
    saasApps: [
      {
        id: 'pos-system',
        name: 'Système Enterprise POS & Gestion Retail',
        category: 'Caisse, Facturation & Stocks',
        description:
          'Plateforme POS full-stack pour encaissement rapide, facturation codes-barres, gestion multi-agences et rapports de ventes.',
        targetCompanies: [
          'Boutiques',
          'Supermarchés',
          'Épiceries',
          'Pharmacies',
          'Dépôts & Grossistes',
        ],
        url: 'https://possystem-xi.vercel.app',
        iconName: 'pos',
      },
      {
        id: 'it-assets',
        name: 'Plateforme Actifs IT, Helpdesk & ITSM',
        category: 'Actifs IT, Support & ITSM',
        description:
          'Suite SaaS ITSM pour suivre ordinateurs, serveurs, licences logicielles, tickets support, SLA et affectations matériel.',
        targetCompanies: [
          'Entreprises',
          'Écoles & Universités',
          'Cliniques & Hôpitaux',
          'Banques & FinTech',
          'Équipes IT',
        ],
        url: 'https://itassets-pi.vercel.app',
        iconName: 'assets',
      },
    ],
    controls: {
      themeButtonPrefix: 'Thème',
      themeEyebrow: 'Sélecteur de Thème',
      themeTitle: 'Choisir Votre Style',
      closeThemeAria: 'Fermer le sélecteur de thème',
      modeLabels: {Dark: 'Sombre', Light: 'Clair'},
      themes: {
        'cobalt-slate': {
          name: 'Console Sombre',
          description: 'Bleu nuit #121a2d avec bleu cobalt & vert menthe',
        },
        'nordic-daylight': {
          name: 'Console Claire',
          description: 'Gris clair #f3f4f6 & cartes blanches avec cobalt #3454d1',
        },
        'graphite-amber': {
          name: 'Graphite Ambre',
          description: 'Charbon sombre associé à l’ambre doré',
        },
        'alabaster-teal': {
          name: 'Albâtre Sarcelle',
          description: 'Blanc minéral avec sarcelle océan profond',
        },
      },
      languageLabel: 'Langue',
      switchLanguageAria: 'Changer la langue du site entre anglais et français',
    },
  },
};
