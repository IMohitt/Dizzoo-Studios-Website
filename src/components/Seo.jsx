import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { siteConfig } from '../data/siteConfig'
import { setPageMetadata } from '../utils/seo'

export default function Seo({ title, description, structuredData, noIndex = false }) {
  const { pathname } = useLocation()

  useEffect(() => {
    setPageMetadata({ title, description, path: pathname, noIndex })

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.dizzooSchema = 'organization'
    const organization = {
      '@type': 'Organization',
      '@id': `${siteConfig.domain}/#organization`,
      name: siteConfig.name,
      url: siteConfig.domain,
      description: siteConfig.description,
      address: { '@type': 'PostalAddress', addressLocality: 'New Delhi', addressCountry: 'IN' },
    }
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': structuredData ? [organization, structuredData] : [organization],
    })
    document.head.querySelector('script[data-dizzoo-schema]')?.remove()
    document.head.append(script)
    return () => script.remove()
  }, [description, noIndex, pathname, structuredData, title])

  return null
}
