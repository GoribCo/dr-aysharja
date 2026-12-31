// Shared domain, content and UI types. This module contains no runtime code.

export interface ContentLanguageContextValue {
  lang: ContentLanguage
  availableLangs: ContentLanguage[]
  setLang: (lang: ContentLanguage) => void
  content: DoctorContent | null
}

export type FontSize = 'small' | 'medium' | 'large'

export interface SpecialityConfiguration {
  specialities: Record<string, SpecialityTheme>
  defaultSpeciality: string
  /** Optional per-doctor colors from site.md. */
  override?: { brand?: string; accent?: string }
}

export interface SpecialityContextValue {
  configuration: SpecialityConfiguration
  speciality: string
  theme: SpecialityTheme
  setSpeciality: (speciality: string) => void
}



export type Theme = 'light' | 'dark'

export type ThemePreference = 'system' | Theme

export interface ThemeContextValue {
  theme: Theme
  preference: ThemePreference
  setPreference: (preference: ThemePreference) => void
  toggleTheme: () => void
}

export interface UiLangContextValue {
  lang: UiLang
  t: Translations
  setLang: (lang: UiLang) => void
}

export interface ProfileContent {
    doctorName: string
    designation: string
    affiliation: string
    role: string
    yearsOfExperience: string
    languages: string[]
    bio: string
    specializationSummary: string
    specializationTags: string[]
}

export type ReviewContent = Record<string, unknown>

export type PatientReview = {
  name: string
  rating: number
  date: string
  service?: string
  review: string
  status: string
}

/** One folder in contents/specialities/. Adding a folder adds a speciality; no code changes. */
export interface SpecialityTheme {
  brand: string
  accent: string
  icon: string
  problemFinder: 'body-map' | 'list'
  labels: Record<UiLang, string>
}

export type Weekday = 'sat' | 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri'

export type BodyPoint = 'shoulder' | 'spine' | 'wrist' | 'hip' | 'knee' | 'ankle'

export type ResourcePage = 'privacy' | 'terms' | 'faq' | 'help'

export interface ResourceSection {
  title: string
  body: string
  href?: string
}

export interface ResourceContent {
  intro: string
  sections: ResourceSection[]
}

export type ContentLanguage = 'bn' | 'hi' | 'en'

export interface DoctorSection {
  title: string;
  description: string;
  content: string;
  isVisible: boolean;
  chambers?: Chamber[];
}

export interface DoctorService {
  id: string;
  order?: number;
  title: string;
  shortDescription: string;
  /** Plain-language problem or body part, shown in the homepage finder. */
  problem?: string;
  /** What a patient would say, e.g. \"Knee pain\"; used by the signboard design. */
  complaint?: string
  bodyPoint?: BodyPoint;
  content: string;
  isVisible: boolean;
}

export interface WebsiteInquiryContent {
  heading: string
  description: string
  emailLabel: string
  emailAddress: string
  emailSubject: string
  emailBody: string
  phoneLabel: string
  phoneHref: string
}

export interface SiteSettings {
  url?: string
  defaultLanguage?: ContentLanguage
  speciality?: string
  repository?: string
  maker?: { name: string; url: string }
  photoPosition?: string
  design?: SiteDesign | 'dynamic'
  visitingDays?: Weekday[]
  websiteInquiry?: WebsiteInquiryContent
  profileImage?: string
  appointment?: { phone?: string; url?: string }
  contact?: { phone?: string; email?: string; whatsapp?: string; latitude?: number | null; longitude?: number | null }
  branding?: { shortName?: string; icon?: string }
  seo?: { defaultDescription?: string }
  analytics?: { measurementId?: string }
  theme?: { brand?: string; accent?: string }
}

export type DoctorSectionKey = 'profile' | 'qualifications' | 'experience' | 'memberships' | 'awards' | 'publications' | 'services' | 'appointment' | 'review' | 'home' | 'contact'

export type DoctorContent = Record<DoctorSectionKey, DoctorSection | null> & {
  site: SiteSettings
  resources: Record<ResourcePage, ResourceContent | null> & { settings: SettingsPageContent | null }
  servicesList: DoctorService[]
}

export type DoctorContentByLanguage = Partial<Record<ContentLanguage, DoctorContent>>

export interface AppointmentConfig {
  phone?: string | null
  url?: string | null
  instructions?: string | null
}

export interface AppointmentAction {
  type: 'none' | 'phone' | 'external' | 'mixed'
  primaryLabel: string
  primaryHref: string | null
  secondaryLabel: string | null
  secondaryHref: string | null
  phone: string | null
  url: string | null
}

export interface Chamber {
  name: string
  address: string
  visitingDays: string
  visitingHours: string
  phone: string
  googleMapsUrl: string
}

export interface DoctorNameParts {
  salutation: string
  firstName: string
  middleName: string
  lastName: string
}

export type UiLang = 'en' | 'bn' | 'hi'

export interface Translations {
  nav: {
    home: string
    reviews: string
    settings: string
    about: string
    profile: string
    qualifications: string
    experience: string
    awards: string
    memberships: string
    publications: string
    services: string
    appointment: string
    contact: string
    resources: string
    privacyShort: string
    termsShort: string
    faqShort: string
    privacy: string
    terms: string
    faq: string
    help: string
    more: string
    previousSections: string
    nextSections: string
  }
  settings: {
    panelTitle: string
    panelDescription: string
    allSettings: string
    appearance: string
    theme: string
    themeSystem: string
    themeLight: string
    themeDark: string
    switchToLight: string
    switchToDark: string
    fontSize: string
    fontSmall: string
    fontMedium: string
    fontLarge: string
    language: string
    languageDesc: string
    speciality: string
    specialityDesc: string
  }
  common: {
    back: string
    close: string
    home: string
    loading: string
    unavailable: string
    changeLanguage: string
  }
  doctor: {
    profileEyebrow: string
    profileBioLabel: string
    profileBioHeading: string
    profileFocusLabel: string
    profileFocusHeading: string
    viewServices: string
    profileDetailsLabel: string
    profileDetailsHeading: string
    currentPosition: string
    languagesSpoken: string
    nextStep: string
    bookAppointment: string
    servicesEyebrow: string
    availableServices: string
    consultationCtaHeading: string
    consultationCtaText: string
    onlineBooking: string
    onlineBookingText: string
    bookingUnavailable: string
    phoneBooking: string
    phoneBookingHeading: string
    phoneBookingText: string
    visitDetails: string
    address: string
    consultationDays: string
    hours: string
    beforeVisit: string
    readyToSchedule: string
    readyToScheduleText: string
    bookByPhone: string
    workplace: string
    speciality: string
    call: string
    email: string
    map: string
    mapMissing: string
    openMap: string
    discussHeading: string
    days: Record<Weekday, string>
  }
  notes: {
    title: string
    placeholder: string
    saved: string
  }
  quiz: {
    correct: string
    wrong: string
    score: string
    retry: string
    next: string
  }
  wotd: {
    title: string
    viewStage: string
  }
}

export interface NavigationItem {
  label: string
  path: string
  children?: NavigationItem[]
}

export interface SettingsPageContent {
  heading: string
  description: string
  emailLabel: string
  emailHref: string
  phoneLabel: string
  phoneHref: string
}

export type SiteDesign = 'classic' | 'signboard'
