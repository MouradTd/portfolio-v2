import type { IconName } from '@/data/icons'

export interface Cv {
  /** Path of the PDF inside /public */
  url: string
  /** File name proposed when downloading */
  filename: string
  /** Small line shown on the CV card */
  label: string
}

export interface Profile {
  name: string
  initials: string
  role: string
  location: string
  /** IANA time zone used for the live clock */
  timeZone: string
  /** Wrap a word in *stars* to show it in the accent style */
  headline: string
  intro: string
  metaDescription: string
  github: string
  linkedin: string
  /** Optional: shown in the contact section when set */
  email?: string
  cv: Cv,
  phoneNumber?: string
}

export interface Stat {
  value: string
  label: string
}

export interface SectionConfig {
  id: string
  number: string
  /** Label used in the command palette and eyebrow */
  label: string
  /** Shorter label used in the header navigation */
  navLabel: string
  /** Wrap a word in *stars* to show it in the accent style */
  title: string
  description?: string
  icon: IconName
}

export interface ExternalLink {
  label: string
  url: string
}

export interface Project {
  slug: string
  name: string
  description: string
  /** Format YYYY-MM */
  start: string
  /** Format YYYY-MM, leave out for an ongoing project */
  end?: string
  tags: string[]
  links: ExternalLink[]
  /** Screenshot path inside /public */
  image?: string
}

export interface Experience {
  company: string
  role: string
  /** Format YYYY-MM */
  start: string
  /** Format YYYY-MM, leave out for the current job */
  end?: string
  url: string
  bullets: string[]
  tags?: string[]
}

export interface SkillGroupData {
  title: string
  items: string[]
}

export interface Education {
  startYear: number
  endYear: number
  title: string
  school: string
  url: string
}
