'use client'
import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import TicketModal from '../components/TicketModal'
import { StatusBadge, PriBadge } from '../components/Badges'
import { useTickets } from '../../lib/TicketContext'

export default function TiketPage() {
  const { tickets, updateStatus } = useTickets()
  const [showModal, setShowModal] = useState(false)
  const [filterStatus, setFilterStatus] = useState('Semua')
  const [filterPri, setFilterPri] = useState('Semua')
  const [search, setSearch] = useState('')
  const [detail, setDetail] = useState(null)

  const filtered = tickets.filter(t => {
    const matchStatus = filterStatus === 'Semua' || t.status === filterStatus
    const matchPri = filterPri === 'Semua' || t.pri === filterPri
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase())
    return matchStatus && matchPri && matchSearch
  })

  const inputStyle = {
    fontSize: 13, padding: '7px 11px', border: '1px solid #e0e0db',
    borderRadius: 8, background: '#fff', color: '#1a1a18', outline: 'none',
    fontFamily: 'inherit',
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '1.75rem', overflowX: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 600, color: '#1a1a18', margin: 0 }}>Tiket</h1>
            <p style={{ fontSize: 13, color: '#888', margin: '2px 0 0' }}>{filtered.length} tiket ditemukan</p>
          </div>
          <button onClick={() => setShowModal(true)} style={{
            fontSize: 13, fontWeight: 500, padding: '9px 18px',
            background: '#1a1a18', color: '#fff', border: 'none', borderRadius: 9, cursor: 'pointer',
          }}>+ Tiket Baru</button>
        </div>

        <div style={{ display: 'flex', gap: 10, marginBottom: '1.25rem', flexWrap: 'wrap' }}>
          <input style={{ ...inputStyle, width: 220 }} placeholder="Cari tiket, nama, ID..." value={search} onChange={e => setSearch(e.target.value)} />
          <select style={inputStyle} value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            {['Semua','Terbuka','Dalam Proses','Selesai'].map(s => <option key={s}>{s}</option>)}
          </select>
          <select style={inputStyle} value={filterPri} onChange={e => setFilterPri(e.target.value)}>
            {['Semua','Tinggi','Sedang','Rendah'].map(p => <option key={p}>{p}</option>)}
          </select>
        </div>

        <div style={{ background: '#fff', border: '1px solid #e8e8e4', borderRadius: 12, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#FAFAF8' }}>
                {['ID','Tanggal','Keluhan','Pelapor','Dept','Kategori','Prioritas','Status','Aksi'].map(h => (
                  <th key={h} style={{ textAlign: 'left', color: '#888', fontWeight: 500, fontSize: 11, padding: '10px 12px', borderBottom: '1px solid #e8e8e4', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={9} style={{ padding: '2rem', textAlign: 'center', color: '#aaa', fontSize: 13 }}>Tidak ada tiket yang cocok.</td></tr>
              )}
              {filtered.map(t => (
                <tr key={t.id} style={{ borderBottom: '1px solid #f2f2ee' }}>
                  <td style={{ padding: '10px 12px', fontSize: 11, color: '#aaa', fontFamily: 'monospace' }}>{t.id}</td>
                  <td style={{ padding: '10px 12px', color: '#888', whiteSpace: 'nowrap' }}>{t.date}</td>
                  <td style={{ padding: '10px 12px', maxWidth: 180, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    <button onClick={() => setDetail(t)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 13, color: '#1a1a18', textAlign: 'left', fontFamily: 'inherit', padding: 0 }}>{t.title}</button>
                  </td>
                  <td style={{ padding: '10px 12px', color: '#444' }}>{t.name}</td>
                  <td style={{ padding: '10px 12px', color: '#888' }}>{t.dept || '-'}</td>
                  <td style={{ padding: '10px 12px', color: '#666' }}>{t.cat}</td>
                  <td style={{ padding: '10px 12px' }}><PriBadge pri={t.pri} /></td>
                  <td style={{ padding: '10px 12px' }}><StatusBadge status={t.status} /></td>
                  <td style={{ padding: '10px 12px' }}>
                    <select value={t.status} onChange={e => updateStatus(t.id, e.target.value)} style={{ fontSize: 11, padding: '3px 6px', border: '1px solid #e0e0db', borderRadius: 6, background: '#fff', color: '#444', cursor: 'pointer' }}>
                      {['Terbuka','Dalam Proses','Selesai'].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {showModal && <TicketModal onClose={() => setShowModal(false)} />}

      {detail && (
        <div onClick={() => setDetail(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 14, padding: '1.75rem', width: 440, maxWidth: '95vw', border: '1px solid #e8e8e4' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span style={{ fontSize: 11, color: '#aaa', fontFamily: 'monospace' }}>{detail.id}</span>
              <button onClick={() => setDetail(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#888', fontSize: 20 }}>×</button>
            </div>
            <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: '1rem' }}>{detail.title}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: '1rem' }}>
              {[['Pelapor', detail.name], ['Departemen', detail.dept || '-'], ['Kategori', detail.cat], ['Tanggal', detail.date]].map(([k,v]) => (
                <div key={k} style={{ background: '#FAFAF8', borderRadius: 8, padding: '8px 12px' }}>
                  <div style={{ fontSize: 11, color: '#888', marginBottom: 3 }}>{k}</div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: '1rem' }}>
              <PriBadge pri={detail.pri} />
              <StatusBadge status={detail.status} />
            </div>
            {detail.desc && (
              <div style={{ fontSize: 13, color: '#555', background: '#FAFAF8', borderRadius: 8, padding: '10px 12px', lineHeight: 1.6 }}>{detail.desc}</div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
