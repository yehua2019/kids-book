'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export default function SubscribePopup() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isHome) { setOpen(false); return }
    const onOpen = () => setOpen(true)
    window.addEventListener('kidsbook-open-subscribe', onOpen)
    let t: ReturnType<typeof setTimeout> | undefined
    try {
      if (!sessionStorage.getItem('kidsbook-subscribe-seen')) t = setTimeout(() => setOpen(true), 12000)
    } catch { t = setTimeout(() => setOpen(true), 12000) }
    return () => { window.removeEventListener('kidsbook-open-subscribe', onOpen); if (t) clearTimeout(t) }
  }, [isHome])

  const close = () => {
    setOpen(false)
    try { sessionStorage.setItem('kidsbook-subscribe-seen', '1') } catch {}
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { setError('Please enter a valid email.'); return }
    setError('')
    try {
      const body = new FormData()
      body.append('email_address', email)
      await fetch('https://app.kit.com/forms/10431665/subscriptions', { method: 'POST', mode: 'no-cors', body })
      setDone(true)
      try { sessionStorage.setItem('kidsbook-subscribe-seen', '1') } catch {}
      setTimeout(() => setOpen(false), 2500)
    } catch { setError('Something went wrong. Please try again.') }
  }

  return (
    <>
      {open && isHome && (
        <div onClick={close} style={{ position: 'fixed', inset: 0, zIndex: 70, background: 'rgba(0,0,0,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: '#FFF8E1', borderRadius: 20, padding: 24, maxWidth: 380, width: '100%', textAlign: 'center', boxShadow: '0 8px 30px rgba(0,0,0,.3)', position: 'relative' }}>
            <button onClick={close} aria-label="Close" style={{ position: 'absolute', top: 8, right: 12, background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: '#5D4037' }}>✕</button>
            <div style={{ fontSize: 22, fontWeight: 'bold', color: '#5D4037', marginBottom: 8 }}>✉️ Get new story alerts</div>
            <p style={{ color: '#795548', margin: '0 0 16px' }}>Be first to hear when a new Chinese idiom picture book arrives. No spam.</p>
            {done ? (
              <p style={{ color: '#2E7D32', fontWeight: 'bold' }}>Thanks! You are on the list for new story alerts.</p>
            ) : (
              <form action="https://app.kit.com/forms/10431665/subscriptions" method="post" data-uid="6560e33947" onSubmit={submit}>
                <input name="email_address" type="email" required placeholder="Your email address" value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ width: '100%', boxSizing: 'border-box', padding: '12px 14px', borderRadius: 999, border: '2px solid #D7CCC8', fontSize: 16, marginBottom: 10 }} />
                {error && <p style={{ color: '#C62828', margin: '0 0 10px' }}>{error}</p>}
                <button type="submit" data-goatcounter-click="kidsbook-subscribe"
                  style={{ width: '100%', background: '#FF8F00', color: '#fff', border: 'none', borderRadius: 999, padding: '12px 14px', fontSize: 16, fontWeight: 'bold', cursor: 'pointer' }}>
                  Notify me
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}
