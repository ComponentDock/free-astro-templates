import { useState } from 'react'
import Navbar from './Navbar'
import AuthModal from './AuthModal'

/**
 * Header island — the sticky navbar plus the auth modal it opens. The React
 * reference keeps `modalOpen` state in its App shell; Astro islands cannot
 * share state across separate islands, so the Sign in button and the modal
 * it triggers ship in ONE island (documented in the spec's island budget).
 */
export default function Header() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <Navbar onSignIn={() => setModalOpen(true)} />
      <AuthModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
