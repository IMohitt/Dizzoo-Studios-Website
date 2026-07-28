import { siteConfig } from '../data/siteConfig'

export function setPageMetadata({ title, description, path = '/', type = 'website', noIndex = false }) {
  const fullTitle = title ? `${title} | ${siteConfig.name}` : `${siteConfig.name} — Mobile Game Studio`
  const url = new URL(path, siteConfig.domain).toString()

  document.title = fullTitle
  setMeta('name', 'description', description || siteConfig.description)
  setMeta('property', 'og:title', fullTitle)
  setMeta('property', 'og:description', description || siteConfig.description)
  setMeta('property', 'og:type', type)
  setMeta('property', 'og:url', url)
  setMeta('name', 'twitter:card', 'summary_large_image')
  setMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow')

  let canonical = document.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.append(canonical)
  }
  canonical.href = url
}

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.append(element)
  }
  element.content = content
}
