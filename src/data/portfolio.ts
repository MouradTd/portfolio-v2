/**
 * All the content of the portfolio lives in this file.
 * Edit the values below and the whole site updates.
 * Wrap a word in *stars* inside a headline/title to show it in the accent style.
 */
import type {
  Education,
  Experience,
  Profile,
  Project,
  SectionConfig,
  SkillGroupData,
  Stat,
} from '@/types/portfolio'

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

export const profile: Profile = {
  name: 'Mourad Arejdal',
  initials: 'MA',
  role: 'Développeur Full-Stack',
  location: 'Rabat, Maroc',
  timeZone: 'Africa/Casablanca',
  headline: 'Je construis des applications d’entreprise *fiables*.',
  intro:
    'Développeur full-stack basé à Rabat. J’ai développé et maintenu des applications ERP et CRM avec Laravel et Vue.js, conçu des APIs robustes et mis en place des architectures microservices avec Spring Boot, Kafka et Eureka.',
  metaDescription:
    'Mourad Arejdal, développeur full-stack basé à Rabat, Maroc. Laravel, Vue.js, Spring Boot, microservices.',
  github: 'https://github.com/MouradTd',
  linkedin: 'https://www.linkedin.com/in/mourad-arejdal-216621226/',
  // email: 'you@example.com', // optional: uncomment and fill to show it in the contact section
  cv: {
    url: '/Mourad-Arejdal-CV.pdf', // put the PDF in /public with this exact name
    filename: 'Mourad-Arejdal-CV.pdf',
    label: 'mourad-arejdal-cv.pdf',
  },
  email: 'mourad.arejdal@gmail.com',
  phoneNumber: '+212 6 28 95 26 24', 
}

/* ------------------------------------------------------------------ */
/* Sections (order = order on the page, also drives nav and shortcuts) */
/* ------------------------------------------------------------------ */

export const sections = {
  work: {
    id: 'travaux',
    number: '01',
    label: 'Travaux',
    navLabel: 'Travaux',
    title: 'Projets sélectionnés',
    description:
      'Des applications web, mobiles et des architectures distribuées, avec le code source disponible sur GitHub.',
    icon: 'folder',
  },
  experience: {
    id: 'experience',
    number: '02',
    label: 'Expérience',
    navLabel: 'Expérience',
    title: 'Parcours professionnel',
    icon: 'briefcase',
  },
  projects: {
    id: 'projets',
    number: '03',
    label: 'Autres projets',
    navLabel: 'Projets',
    title: 'Projets professionnels',
    icon: 'grid',
  },
  skills: {
    id: 'competences',
    number: '04',
    label: 'Compétences',
    navLabel: 'Compétences',
    title: 'Boîte à outils',
    icon: 'code',
  },
  contact: {
    id: 'contact',
    number: '05',
    label: 'Contact',
    navLabel: 'Contact',
    title: 'Un projet, une *opportunité* ?',
    description:
      'Recruteurs, fondateurs, collègues ingénieurs : je lis chaque message et j’y réponds personnellement.',
    icon: 'user',
  },
} satisfies Record<string, SectionConfig>

export const sectionList: SectionConfig[] = Object.values(sections)

/* ------------------------------------------------------------------ */
/* Featured projects (shown with a screenshot)                         */
/* Screenshots go in /public, e.g. /public/elk.png → '/elk.png'        */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  {
    slug: 'java-microservices',
    name: 'Java Microservices',
    description:
      'Architecture microservices avec un service utilisateur, un service produit et un service de notification. Chacun a sa propre base de données et ses points d’accès REST.',
    start: '2024-10',
    tags: ['Java', 'Spring Boot', 'Spring Cloud', 'Docker', 'Eureka', 'Kafka', 'Keycloak'],
    links: [
      { label: 'Repository', url: 'https://github.com/MouradTd/spring-boot-microservices-eureka' },
    ],
    image: '/java-microservice.jpeg',
  },
  {
    slug: 'ismagi-hub',
    name: 'ISMAGI HUB',
    description:
      'Plateforme d’apprentissage où les enseignants partagent des ressources pédagogiques et où les étudiants accèdent aux cours. Les documents sont stockés avec Cloudinary.',
    start: '2024-06',
    end: '2024-08',
    tags: ['Vue.js', 'JavaScript', 'MongoDB', 'Mongoose', 'Bootstrap', 'Cloudinary', 'PrimeVue'],
    links: [{ label: 'Repository', url: 'https://github.com/MouradTd/ISMAGI-HUB' }],
    image: '/ismagi-hub.jpeg',
  },
  {
    slug: 'elk-monitoring',
    name: 'Elk Monitoring App',
    description:
      'Supervision des logs d’une application ERP avec la pile ELK : recherche et filtrage des logs, analyse des performances des microservices et détection d’anomalies en temps réel.',
    start: '2024-02',
    end: '2024-04',
    tags: ['Elasticsearch', 'Logstash', 'Kibana'],
    links: [{ label: 'Repository', url: 'https://github.com/MouradTd/monitoring-elk' }],
    image: '/elk.jpeg',
  },
]

/* ------------------------------------------------------------------ */
/* Other projects (cards, no screenshot)                               */
/* ------------------------------------------------------------------ */

export const otherProjects: Project[] = [
  {
    slug: 'NewEraErp',
    name: 'NewEra ERP',
    description:
      'Application ERP pour la gestion des ventes, des stocks et de la comptabilité, avec un tableau de bord pour les administrateurs et des fonctionnalités de reporting avancées.',
    start: '2024-06',
    end: '2025-09',
    tags: ['Laravel 11', 'PHP 8.3', 'Vuejs', 'MySQL', 'Docker', 'Redis', 'Elasticsearch'],
    links: [],
  },
  {
    slug: 'CRM ECG',
    name: 'CRM ECG',
    description:
      'Application CRM pour la gestion des clients et des ventes, avec un suivi des interactions, des opportunités et des rapports statistiques de performance commerciale.',
    start: '2025-09',
    end: 'present',
    tags: ['Laravel 12', 'PHP 8.4', 'Vuejs', 'MySQL','Aircall','Meilisearch','Redis'],
    links: [],
  },
]

/* ------------------------------------------------------------------ */
/* Experience (most recent first). Durations are computed from dates.  */
/* ------------------------------------------------------------------ */

export const experiences: Experience[] = [
  {
    company: 'ECG Pereire Assurances',
    role: 'Développeur Full Stack',
    start: '2025-09',
    url: 'https://ecg-pereire-assurances.com/',
    bullets: [
      'Développement et maintenance d’un système CRM existant avec Laravel et Vue.js.',
      'Amélioration de la gestion client, optimisation des processus de vente et de suivi commercial.',
      'Nouvelles fonctionnalités de reporting et d’analyse.',
      'Tests unitaires et d’intégration, respect des normes de sécurité pour les données clients.',
    ],
    tags: ['Laravel', 'Vue.js'],
  },
  {
    company: 'NewEraCom',
    role: 'Développeur Full Stack',
    start: '2023-11',
    end: '2025-08',
    url: 'https://neweracom.ma/',
    bullets: [
      'Développement et maintenance d’une application ERP avec Laravel et Vue.js.',
      'Création de points d’accès API robustes.',
      'Tests approfondis pour la fiabilité, conformité aux normes de codage et de sécurité.',
    ],
    tags: ['Laravel', 'Vue.js', 'REST API'],
  },
  {
    company: 'Proxisoft',
    role: 'Stagiaire Développeur Full Stack',
    start: '2023-05',
    end: '2023-08',
    url: 'https://www.proxisoft.ma/',
    bullets: [
      'Développement d’une application avec Symfony et AngularJS au sein de l’équipe.',
      'Collaboration étroite avec l’équipe pour atteindre les objectifs du projet.',
    ],
    tags: ['Symfony', 'AngularJS'],
  },
  {
    company: 'ONSSA',
    role: 'Stagiaire Développeur Full Stack',
    start: '2022-04',
    end: '2022-05',
    url: 'https://www.onssa.gov.ma/',
    bullets: [
      'Conception d’une application de gestion de stock pour suivre les produits et automatiser les actions de la chaîne logistique, dont les transferts entre magasins.',
      'Suivi des emplacements des produits et de leur statut de consommation.',
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Skills and education                                                */
/* ------------------------------------------------------------------ */

export const skillGroups: SkillGroupData[] = [
  {
    title: 'Back end',
    items: ['PHP', 'Laravel', 'Symfony', 'Node.js', 'Java', 'Spring Boot', 'Spring Cloud', 'Python', 'REST APIs'],
  },
  { title: 'Front end', items: ['Vue.js', 'React.js', 'Angular.js', 'TypeScript', 'Ionic'] },
  { title: 'Données', items: ['MySQL', 'SQL Server', 'MongoDB', 'Redis', 'Elasticsearch'] },
  { title: 'Outils', items: ['Docker', 'Git', 'Postman', 'Bash', 'Kafka', 'Eureka', 'Keycloak'] },
]

export const education: Education[] = [
  {
    startYear: 2023,
    endYear: 2025,
    title: 'Ingénieur d’état en Informatique',
    school: 'Ismagi',
    url: 'https://ismagi.ma',
  },
  {
    startYear: 2022,
    endYear: 2023,
    title: 'Licence en développement web et mobile',
    school: 'Ismagi',
    url: 'https://ismagi.ma',
  },
  {
    startYear: 2020,
    endYear: 2022,
    title: 'Technicien Spécialisé en Développement Informatique',
    school: 'ISTA',
    url: 'https://www.ofppt.ma/',
  },
]

/* ------------------------------------------------------------------ */
/* Hero stats (counts follow the data above)                           */
/* ------------------------------------------------------------------ */

export const stats: Stat[] = [
  { value: '4+', label: 'années d’expérience' },
  { value: String(experiences.length), label: 'entreprises' },
  { value: '5+', label: 'projets réalisés' },
]

/* ------------------------------------------------------------------ */
/* Keyboard shortcuts (single key, outside text fields)                */
/* Sections use 1, 2, 3… in the order of `sections` above.             */
/* ------------------------------------------------------------------ */

export const shortcuts = {
  cv: 'D',
  github: 'G',
  linkedin: 'L',
  theme: 'T',
}

/* ------------------------------------------------------------------ */
/* Interface texts                                                     */
/* ------------------------------------------------------------------ */

export const ui = {
  localTime: 'Heure locale',
  contactCta: 'Me contacter →',
  cvCta: 'Ouvrir mon CV →',
  download: 'Ouvrir →',
  shortcut: 'Raccourci',
  education: 'Formations',
  goTo: 'Aller à',
  openPalette: 'Ouvrir la palette de commandes',
  toggleTheme: 'Changer de thème',
  paletteLabel: 'Palette de commandes',
  palettePlaceholder: 'Aller à une section ou un lien…',
  paletteNoResult: 'Aucun résultat',
  paletteNavigate: 'naviguer',
  paletteChoose: 'choisir',
  paletteClose: 'fermer',
  footerHintBefore: 'Appuyez sur',
  footerHintAfter: 'pour naviguer',
  groupGoTo: 'Aller à',
  groupActions: 'Actions',
  actionCv: 'Ouvrir le CV',
  actionGithub: 'Ouvrir GitHub',
  actionLinkedin: 'Ouvrir LinkedIn',
  actionTheme: 'Changer de thème',
  closeMenu: 'Fermer le menu',
  openMenu: 'Ouvrir le menu',
  search: 'Rechercher',
  mobileMenuLabel: 'Menu mobile',
}
