'use client'
import { useState } from 'react'
import Sidebar from './components/Sidebar'
import TicketModal from './components/TicketModal'
import { StatusBadge, PriBadge } from './components/Badges'
import { useTickets } from '../lib/TicketContext'

function MetricCard({ label, value, color, sub }) {
  return (
    <div style={{ background: '#fff', border: '1px solid #e8e8e4', borderRadius: 12, padding: '1rem 1.25rem' }}>
      <div style={{ fontSize: 12, color: '#888', marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 26, fontWeight: 600, color: color || '#1a1a18' }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: '#aaa', marginTop: 4 }}>{sub}</div>}
    </div>
  )
}

export default function Home() {
  const { tickets } = useTickets()
  const [showModal, setShowModal] = useState(false)

  const open = tickets.filter(t => t.status === 'Terbuka').length
  const prog = tickets.filter(t => t.status === 'Dalam Proses').length
  const done = tickets.filter(t => t.status === 'Selesai').length
  const pct = tickets.length ? Math.round(done / tickets.length * 100) : 0

  const cats = {}
  tickets.forEach(t => cats[t.cat] = (cats[t.cat] || 0) + 1)
  const maxCat = Math.max(...Object.values(cats), 1)
  const catColors = ['#1a1a18', '#378ADD', '#1D9E75', '#D85A30', '#BA7517', '#D4537E']

  const recent = [...tickets].slice(0, 7)

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '1.75rem', overflowX: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 600, color: '#1a1a18', margin: 0 }}>Dashboard</h1>
            <p style={{ fontSize: 13, color: '#888', margin: '2px 0 0' }}>Ringkasan aktivitas IT Support</p>
          </div>
          <button onClick={() => setShowModal(true)} style={{
            fontSize: 13, fontWeight: 500, padding: '9px 18px',
            background: '#1a1a18', color: '#fff', border: 'none',
            borderRadius: 9, cursor: 'pointer',
          }}>+ Tiket Baru</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: '1.5rem' }}>
          <MetricCard label="Total Tiket" value={tickets.length} sub="Semua tiket" />
          <MetricCard label="Terbuka" value={open} color="#b94030" sub={open > 0 ? 'Perlu ditangani' : 'Semua tertangani'} />
          <MetricCard label="Dalam Proses" value={prog} color="#92620a" sub="Sedang ditangani" />
          <MetricCard label="Selesai" value={done} color="#166534" sub={`${pct}% dari total`} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '1rem' }}>
          <div style={{ background: '#fff', border: '1px solid #e8e8e4', borderRadius: 12, padding: '1.25rem' }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: '1rem' }}>Tiket Terkini</div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr>
                  {['ID','Keluhan','Pelapor','Prioritas','Status'].map(h => (
                    <th key={h} style={{ textAlign: 'left', color: '#888', fontWeight: 400, fontSize: 12, paddingBottom: 10, borderBottom: '1px solid #e8e8e4', paddingRight: 8 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recent.map(t => (
                  <tr key={t.id}>
                    <td style={{ padding: '10px 8px 10px 0', borderBottom: '1px solid #f2f2ee', fontSize: 11, color: '#aaa', fontFamily: 'var(--font-mono)' }}>{t.id}</td>
                    <td style={{ padding: '10px 8px 10px 0', borderBottom: '1px solid #f2f2ee', maxWidth: 160, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.title}</td>
                    <td style={{ padding: '10px 8px 10px 0', borderBottom: '1px solid #f2f2ee', color: '#666' }}>{t.name}</td>
                    <td style={{ padding: '10px 8px 10px 0', borderBottom: '1px solid #f2f2ee' }}><PriBadge pri={t.pri} /></td>
                    <td style={{ padding: '10px 0 10px 0', borderBottom: '1px solid #f2f2ee' }}><StatusBadge status={t.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ background: '#fff', border: '1px solid #e8e8e4', borderRadius: 12, padding: '1.25rem' }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: '1rem' }}>Kategori Keluhan</div>
            {Object.entries(cats).sort((a,b) => b[1]-a[1]).map(([k, v], i) => (
              <div key={k} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#666', marginBottom: 5 }}>
                  <span>{k}</span><span style={{ fontWeight: 500, color: '#1a1a18' }}>{v}</span>
                </div>
                <div style={{ background: '#F5F5F0', borderRadius: 999, height: 7, overflow: 'hidden' }}>
                  <div style={{ width: `${Math.round(v/maxCat*100)}%`, height: '100%', background: catColors[i % catColors.length], borderRadius: 999, transition: 'width 0.4s' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      {showModal && <TicketModal onClose={() => setShowModal(false)} />}
    </div>
  )
}
