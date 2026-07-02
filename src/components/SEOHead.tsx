import { useEffect } from 'react'

type SEOHeadProps = {
  title: string
  description: string
}

export function SEOHead({ title, description }: SEOHeadProps) {
  useEffect(() => {
    document.title = `${title} | ApexTools AI`
    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', description)
    }
  }, [description, title])

  return null
}
