import React from 'react'

const icons = {
  whatsapp: (
    <>
      <path d="M20.9 11.7a8.9 8.9 0 0 1-13.1 7.9L3 21l1.4-4.7a8.9 8.9 0 1 1 16.5-4.6Z" />
      <path d="M8.2 7.9c.5-.5 1.4-.2 1.7.3l.9 1.8c.1.3-.1.7-.5 1.1-.3.3.1 1.1 1 2 .8.8 1.6 1.3 1.9 1 .5-.5.8-.8 1.2-.6l1.9 1c.4.2.5.7.3 1.1-.3.7-1.1 1.2-2.1 1-3.9-.8-7.1-4-7.2-6.8 0-.7.3-1.4.9-1.9Z" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
    </>
  ),
}

export default function SocialIcon({ platform }) {
  return (
    <svg
      className="social-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={platform === 'instagram' ? 1.7 : 1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[platform]}
    </svg>
  )
}
