import type { SiteDesign } from '../types'

/** Browser-safe list of page templates. Adding one: a home component, styles under [data-design], and its name here. */
export const DESIGNS: SiteDesign[] = ['classic', 'signboard']

/**
 * Inline script for `dynamic` sites: each page load shows the next template.
 * The site is static, so the browser chooses, before anything is painted.
 */
export function designPickerScript(storageKey: string): string {
  const [designs, key] = [DESIGNS, storageKey].map(value => JSON.stringify(value).replace(/</g, '\\u003c'))
  return `(function(){var d=${designs},i=Math.floor(Math.random()*d.length);`
    + `try{var p=d.indexOf(localStorage.getItem(${key}));if(p>=0)i=(p+1)%d.length;localStorage.setItem(${key},d[i])}catch(e){}`
    + `document.documentElement.setAttribute('data-design',d[i])})()`
}
