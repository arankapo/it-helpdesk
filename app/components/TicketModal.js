'use client'
import { useState } from 'react'
import { useTickets } from '../../lib/TicketContext'

const inputStyle = {
  width: '100%', fontSize: 13, padding: '8px 11px',
  border: '1px solid #e0e0db', borderRadius: 8,
  background: '#fff', color: '#1a1a18', outline: 'none',
  fontFamily: 'var(--font-main)',
}

export default function TicketModal({ onClose }) {
  const { addTicket } = useTickets()
  const [form, setForm] = useState({ name: '', dept: '', title: '', cat: 'Hardware', pri: 'Sedang', desc: '' })
  const [err, setErr] = useState('')

  function set(k, v) { setForm(f => ({ ...f, [k]: v })) }

  function submit() {
    if (!form.name.trim() || !form.title.trim()) { setErr('Nama pelapor dan keluhan wajib diisi.'); return }
    addTicket(form)
    onClose()
  }

  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
      zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: '#fff', borderRadius: 14, padding: '1.75rem',
        width: 460, maxWidth: '95vw', border: '1px solid #e8e8e4',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, margin: 0 }}>Tiket Baru</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#888', fontSize: 20, lineHeight: 1 }}>×</button>
        </div>

        {err && <div style={{ fontSize: 12, color: '#b94030', background: '#FEF2F0', border: '1px solid #fac4bc', borderRadius: 7, padding: '7px 11px', marginBottom: 12 }}>{err}</div>}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
          <div>
            <label style={{ fontSize: 12, color: '#666', display: 'block', marginBottom: 4 }}>Nama Pelapor *</label>
            <input style={inputStyle} placeholder="Nama lengkap" value={form.name} onChange={e => set('name', e.target.value)} />
          </div>
          <div>
            <label style={{ fontSize: 12, color: '#666', display: 'block', marginBottom: 4 }}>Departemen</label>
            <input style={inputStyle} placeholder="Contoh: Keuangan" value={form.dept} onChange={e => set('dept', e.target.value)} />
          </div>
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ fontSize: 12, color: '#666', display: 'block', marginBottom: 4 }}>Keluhan / Masalah *</label>
          <input style={inputStyle} placeholder="Deskripsikan masalah secara singkat" value={form.title} onChange={e => set('title', e.target.value)} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
          <div>
            <label style={{ fontSize: 12, color: '#666', display: 'block', marginBottom: 4 }}>Kategori</label>
            <select style={inputStyle} value={form.cat} onChange={e => set('cat', e.target.value)}>
              {['Hardware','Software','Jaringan','Printer','Akun / Password','Lainnya'].map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={{ fontSize: 12, color: '#666', display: 'block', marginBottom: 4 }}>Prioritas</label>
            <select style={inputStyle} value={form.pri} onChange={e => set('pri', e.target.value)}>
              {['Tinggi','Sedang','Rendah'].map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
        </div>

        <div style={{ marginBottom: '1.25rem' }}>
          <label style={{ fontSize: 12, color: '#666', display: 'block', marginBottom: 4 }}>Deskripsi (opsional)</label>
          <textarea style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }} placeholder="Detail tambahan tentang masalah..." value={form.desc} onChange={e => set('desc', e.target.value)} />
        </div>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <button onClick={onClose} style={{ fontSize: 13, padding: '8px 18px', borderRadius: 8, border: '1px solid #e0e0db', background: 'transparent', cursor: 'pointer', color: '#444' }}>Batal</button>
          <button onClick={submit} style={{ fontSize: 13, padding: '8px 18px', borderRadius: 8, border: 'none', background: '#1a1a18', color: '#fff', cursor: 'pointer', fontWeight: 500 }}>Simpan Tiket</button>
        </div>
      </div>
    </div>
  )
}
