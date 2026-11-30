import { useEffect } from 'react'
import { site } from '../data/site.js'

/** Sets the tab title for a page, e.g. "Services | Murphy AC". */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : `${site.name} | Air conditioning sales, installation and maintenance`
  }, [title])
}
