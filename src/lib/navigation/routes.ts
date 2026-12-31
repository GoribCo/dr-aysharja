import type { DoctorContent, DoctorSectionKey, NavigationItem, Translations } from '../types'

export const navigation: { primary: NavigationItem[]; authenticatedOnly: NavigationItem[] } = {
  primary: [
    { label: 'Home', path: '/' },
    {
      label: 'About',
      path: '/about/',
      children: [
        { label: 'Profile', path: '/profile/' },
        { label: 'Qualifications', path: '/qualifications/' },
        { label: 'Experience', path: '/experience/' },
        { label: 'Awards', path: '/awards/' },
        { label: 'Memberships', path: '/memberships/' },
        { label: 'Publications', path: '/publications/' },
      ],
    },
    { label: 'Services', path: '/services/' },
    { label: 'Reviews', path: '/review/' },
    { label: 'Appointment', path: '/appointment/' },
    { label: 'Contact', path: '/contact/' },
    {
      label: 'Resources', path: '/resources/',
      children: [
        { label: 'FAQ', path: '/faq/' },
        { label: 'Help', path: '/help/' },
        { label: 'Privacy', path: '/privacy/' },
        { label: 'Terms', path: '/terms/' },
        { label: 'Settings', path: '/settings/' },
      ],
    },
  ],
  authenticatedOnly: [],
}

export function isNavigationItemActive(pathname: string, path: string) {
  if (path === '/') return pathname === '/'
  return pathname === path.replace(/\/$/, '') || pathname.startsWith(path)
}
/** Published sections only; an omitted/hidden section needs no navigation entry. */
export function visibleNavigation(content: DoctorContent | null): NavigationItem[] {
  if (!content) return navigation.primary
  const visible = (item: NavigationItem) => {
    const key = item.path.replace(/^\/|\/$/g, '')
    if (key === 'settings' || key === '') return true
    if (key in content.resources) return Boolean(content.resources[key as keyof typeof content.resources])
    const section = content[key as DoctorSectionKey]
    return Boolean(section?.isVisible)
  }
  return navigation.primary.map(item => item.children ? { ...item, children: item.children.filter(visible) } : item)
    .filter(item => item.children ? item.children.length > 0 : visible(item))
}

export function navigationLabel(item: NavigationItem, t: Translations): string {
  return t.nav[item.label.toLowerCase() as keyof Translations['nav']] || item.label
}

/** Main menu. Remaining pages are reached from the footer, page tabs and the phone's tab bar and "More" sheet. */
export function headerNavigation(content: DoctorContent | null, t: Translations): { path: string; label: string }[] {
  const pages = visibleNavigation(content).flatMap(item => item.children ?? [item]).map(item => item.path)
  return [
    { path: '/', label: t.nav.home },
    { path: '/profile/', label: t.nav.about },
    { path: '/services/', label: t.nav.services },
    { path: '/contact/', label: t.nav.contact },
  ].filter(item => pages.includes(item.path))
}

/** "About" stays marked while any of its pages is open. */
export function isGroupActive(pathname: string, path: string): boolean {
  const group = navigation.primary.find(item => item.children?.some(child => child.path === path))
  return (group && path === '/profile/' ? group.children! : [{ path }]).some(item => isNavigationItemActive(pathname, item.path))
}

/** Phone tab bar: the pages beside the call button. */
export function mobileTabs(content: DoctorContent | null, t: Translations) {
  return headerNavigation(content, t).filter(item => item.path !== '/contact/')
}

/** Phone "More" sheet: pages without a tab. The About pages are left out because they are linked from each other. */
export function mobileMoreNavigation(content: DoctorContent | null): NavigationItem[] {
  return visibleNavigation(content).filter(item => !['/', '/about/', '/services/'].includes(item.path)).flatMap(item => item.children ?? [item])
}

/** Phone app bar: the open page's name and where "back" leads; null on the home page. */
export function currentScreen(pathname: string, t: Translations): { title: string; parent: string | null } | null {
  if (pathname === '/') return null
  for (const group of navigation.primary) {
    const item = (group.children ?? [group]).find(({ path }) => isNavigationItemActive(pathname, path))
    if (!item) continue
    const hasTab = item.path === '/profile/' || item.path === '/services/'
    return { title: navigationLabel(item, t), parent: hasTab ? null : group.path === '/about/' ? '/profile/' : '/' }
  }
  return { title: '', parent: '/' }
}
