import { Fragment } from 'react'

// Renders ™ small and raised, the way trademark marks are set, instead of full-size in big headlines.
export function tm(text) {
  if (typeof text !== 'string' || !text.includes('™')) return text
  return text.split('™').map((part, i, all) => (
    <Fragment key={i}>{part}{i < all.length - 1 && <span className="tm">™</span>}</Fragment>
  ))
}
