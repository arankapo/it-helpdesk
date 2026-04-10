'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const nav = [
  { href: '/', label: 'Dashboard', icon: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
  )},
  { href: '/tiket', label: 'Tiket', icon: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
  )},
  { href: '/laporan', label: 'Laporan', icon: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9 17v-6M12 17v-3M15 17v-9M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
  )},
]

export default function Sidebar() {
  const path = usePathname()
  return (
    <aside style={{
      width: 220,
      background: '#fff',
      borderRight: '1px solid #e8e8e4',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
      minHeight: '100vh',
      position: 'sticky',
      top: 0,
    }}>
      <div style={{ padding: '1.5rem 1.25rem 1rem', borderBottom: '1px solid #e8e8e4' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: '#1a1a18', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#1a1a18', lineHeight: 1.2 }}>IT Helpdesk</div>
            <div style={{ fontSize: 11, color: '#888', marginTop: 1 }}>by Rian Rizki</div>
          </div>
        </div>
      </div>

      <nav style={{ padding: '0.75rem 0', flex: 1 }}>
        {nav.map(item => {
          const active = path === item.href
          return (
            <Link key={item.href} href={item.href} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '9px 1.25rem',
              fontSize: 13, fontWeight: active ? 600 : 400,
              color: active ? '#1a1a18' : '#666',
              background: active ? '#F5F5F0' : 'transparent',
              borderLeft: active ? '2px solid #1a1a18' : '2px solid transparent',
              textDecoration: 'none',
              transition: 'all 0.15s',
            }}>
              {item.icon}
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div style={{ padding: '1rem 1.25rem', borderTop: '1px solid #e8e8e4' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 30, height: 30, borderRadius: '50%',
            background: '#1a1a18', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 11, fontWeight: 600, color: '#fff',
          }}>RR</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#1a1a18' }}>Rian Rizki</div>
            <div style={{ fontSize: 11, color: '#888' }}>IT Staff</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
