export interface NavLink {
  to: string
  label: string
}

export interface Social {
  linkedin: string
  github: string
}

export interface Location {
  city: string
  region: string
}

export interface Value {
  title: string
  text: string
}

export interface Stat {
  value: string
  label: string
}

export interface TimelineItem {
  year: string
  title: string
  text: string
}

export interface Education {
  school: string
  period: string
  detail: string
}

export interface Interest {
  icon: string
  title: string
  text: string
}

export interface SiteData {
  name: string
  role: string
  description: string
  intro: string
  beyondCode: string
  location: Location
  languages: string[]
  social: Social
  values: Value[]
  stats: Stat[]
  skills: Record<string, string[]>
  timeline: TimelineItem[]
  education: Education[]
  interests: Interest[]
}

export const site: SiteData = {
  name: 'Guillaume Carrouge',
  role: 'Développeur Full Stack',
  description:
    "Développeur Full Stack basé en Île-de-France, actuellement chez Leetchi. Vue / Nuxt, .NET Core et Azure — j'aime construire des applications web solides, du composant front à l'infrastructure cloud.",
  intro:
    "Développeur Full Stack avec plus de 10 ans d'expérience, je travaille aujourd'hui chez Leetchi. Je conçois des applications web modernes autour de Vue / Nuxt côté front et .NET Core côté back, déployées sur Microsoft Azure, avec une vraie attention portée à l'infrastructure (Terraform, CI/CD) et à la qualité du code.",
  beyondCode:
    "En dehors du code, j'aime apprendre, bricoler des projets perso et passer du temps avec mes proches. Toujours curieux d'explorer de nouvelles technos et de comprendre comment les choses fonctionnent sous le capot.",
  location: { city: 'Le Plessis-Robinson', region: 'Île-de-France' },
  languages: ['Français (langue maternelle)', 'Anglais (professionnel)'],
  social: {
    linkedin: 'https://www.linkedin.com/in/guillaume-carrouge/',
    github: 'https://github.com/carrou'
  },
  values: [
    {
      title: 'Polyvalence',
      text: 'Front, back, cloud, DevOps — une vraie culture full stack pour comprendre un projet de bout en bout.'
    },
    {
      title: 'Pragmatisme',
      text: "Des choix techniques alignés avec le métier et le contexte, sans sur-ingénierie."
    },
    {
      title: 'Qualité',
      text: 'Migrations propres, CI/CD, Infrastructure as Code et code maintenable sur la durée.'
    }
  ],
  stats: [
    { value: '10+', label: "Ans d'expérience" },
    { value: '7', label: 'Entreprises' },
    { value: '2', label: 'Langues' },
    { value: '∞', label: 'Curiosité' }
  ],
  skills: {
    Frontend: ['Vue 3', 'React', 'Nuxt.js', 'TypeScript', 'HTML / CSS / JS'],
    Backend: ['.NET Core', 'C#', 'SQL Server'],
    Cloud: ['Microsoft Azure', 'Service Bus', 'Azure Functions', 'Kusto (KQL)', 'ACA'],
    DevOps: ['Terraform', 'Pipelines CI/CD (YAML)', 'Monitoring & logs']
  },
  timeline: [
    {
      year: 'Nov. 2024',
      title: 'Leetchi — Développeur Full Stack',
      text: 'Paris. Développement de la plateforme de cagnotte en ligne.'
    },
    {
      year: '2020 – 2024',
      title: 'EXPACEO — Full Stack / DevOps (Clasquin)',
      text:
        "Saint-Cloud. Équipe de 3 à 8 personnes. Portail client Vue.js (migration 2 → 3) + API .NET Core (3.1 → 6). Architecture EDI sur Azure (Service Bus, Functions). Outils internes intégrés à Teams. Infrastructure as Code Terraform (0.14 → 1.x), pipelines CI/CD YAML, supervision & analyse de logs."
    },
    {
      year: '2016 – 2020',
      title: 'EXPACEO — Ingénieur Consultant (Bolloré Transport & Logistics)',
      text:
        "Meudon puis Puteaux. Équipes de 7-8 personnes. Applications web ASP MVC pour répondre aux appels d'offres (Tender) puis aux devis (Quotation). Stack C#, TypeScript, KnockoutJS (MVVM), procédures stockées SQL Server."
    },
    {
      year: '2014 – 2016',
      title: 'Groupe SII — Développeur logiciels',
      text:
        "Missions chez Dassault Aviation (framework graphique WPF complet, lanceur d'applications autonome), MBDA (logiciels de test embarqués en C) et Meudon (application C#/WPF tactile avec Unity3D pour l'affichage 3D)."
    },
    {
      year: '2012',
      title: 'Survision — Développeur C++',
      text: "Rueil-Malmaison. Outil interne d'automatisation de configuration (Qt / C++)."
    },
    {
      year: '2010',
      title: 'Schneider Electric — Développeur C',
      text: "Rueil-Malmaison. Programme d'analyse de trames TCP/IP en C avec GTK."
    }
  ],
  education: [
    { school: 'EPITECH — European Institute of Technology', period: '2009 – 2014', detail: "Expert en technologies de l'information" },
    { school: 'Griffith College Dublin', period: '2012 – 2013', detail: 'Computer Science (échange international)' },
  ],
  interests: [
    { icon: '💻', title: 'Tech & veille', text: "Vue, Nuxt, .NET, Azure — j'aime suivre l'écosystème, et j'expérimente aussi pas mal de hardware et de réseau à la maison (homelab, self-hosting, équipements réseau, domotique)." },
    { icon: '🧪', title: 'Projets perso', text: "Petits sides-projects pour tester des idées et des outils." }
  ]
}

export const navLinks: readonly NavLink[] = [
  { to: '/', label: 'Accueil' },
  { to: '/about', label: 'À propos' }
]
