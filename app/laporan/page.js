'use client'
import Sidebar from '../components/Sidebar'
import { useTickets } from '../../lib/TicketContext'

export default function LaporanPage() {
  const { tickets } = useTickets()

  const open = tickets.filter(t => t.status === 'Terbuka').length
  const prog = tickets.filter(t => t.status === 'Dalam Proses').length
  const done = tickets.filter(t => t.status === 'Selesai').length
  const pct = tickets.length ? Math.round(done / tickets.length * 100) : 0

  const cats = {}
  tickets.forEach(t => cats[t.cat] = (cats[t.cat] || 0) + 1)

  const pris = { Tinggi: 0, Sedang: 0, Rendah: 0 }
  tickets.forEach(t => pris[t.pri] = (pris[t.pri] || 0) + 1)

  const depts = {}
  tickets.forEach(t => { if (t.dept) depts[t.dept] = (depts[t.dept] || 0) + 1 })

  const highOpen = tickets.filter(t => t.pri === 'Tinggi' && t.status !== 'Selesai')

  const catColors = ['#1a1a18','#378ADD','#1D9E75','#D85A30','#BA7517','#D4537E']
  const maxCat = Math.max(...Object.values(cats), 1)

  function Card({ children, style }) {
    return <div style={{ background: '#fff', border: '1px solid #e8e8e4', borderRadius: 12, padding: '1.25rem', ...style }}>{children}</div>
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '1.75rem', overflowX: 'auto' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: 20, fontWeight: 600, color: '#1a1a18', margin: 0 }}>Laporan</h1>
          <p style={{ fontSize: 13, color: '#888', margin: '2px 0 0' }}>Analisis dan ringkasan data tiket</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: '1.25rem' }}>
          {[
            { label: 'Tingkat Penyelesaian', value: pct + '%', color: '#166534', sub: `${done} dari ${tickets.length} tiket` },
            { label: 'Tiket Prioritas Tinggi', value: pris['Tinggi'], color: '#b94030', sub: 'Perlu perhatian khusus' },
            { label: 'Rata-rata Per Kategori', value: tickets.length ? Math.round(tickets.length / Math.max(Object.keys(cats).length, 1)) : 0, color: '#1a1a18', sub: 'Tiket per kategori' },
          ].map(m => (
            <Card key={m.label}>
              <div style={{ fontSize: 12, color: '#888', marginBottom: 6 }}>{m.label}</div>
              <div style={{ fontSize: 26, fontWeight: 600, color: m.color }}>{m.value}</div>
              <div style={{ fontSize: 11, color: '#aaa', marginTop: 4 }}>{m.sub}</div>
            </Card>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
          <Card>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: '1rem' }}>Distribusi Status</div>
            {[
              { label: 'Terbuka', value: open, color: '#b94030', bg: '#FEF2F0' },
              { label: 'Dalam Proses', value: prog, color: '#92620a', bg: '#FFFBEB' },
              { label: 'Selesai', value: done, color: '#166534', bg: '#F0FDF4' },
            ].map(s => (
              <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: s.color, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                    <span style={{ color: '#444' }}>{s.label}</span>
                    <span style={{ fontWeight: 600, color: '#1a1a18' }}>{s.value}</span>
                  </div>
                  <div style={{ background: '#F5F5F0', borderRadius: 999, height: 7 }}>
                    <div style={{ width: tickets.length ? `${Math.round(s.value/tickets.length*100)}%` : '0%', height: '100%', background: s.color, borderRadius: 999 }} />
                  </div>
                </div>
                <span style={{ fontSize: 11, color: s.color, background: s.bg, padding: '2px 8px', borderRadius: 999, flexShrink: 0 }}>
                  {tickets.length ? Math.round(s.value/tickets.length*100) : 0}%
                </span>
              </div>
            ))}
          </Card>

          <Card>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: '1rem' }}>Distribusi Prioritas</div>
            {Object.entries(pris).map(([k, v], i) => {
              const colors = { Tinggi: '#b94030', Sedang: '#92620a', Rendah: '#1d4ed8' }
              return (
                <div key={k} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: colors[k] }} />
                    <span style={{ fontSize: 13, color: '#444' }}>{k}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 100, background: '#F5F5F0', borderRadius: 999, height: 7 }}>
                      <div style={{ width: tickets.length ? `${Math.round(v/tickets.length*100)}%` : '0%', height: '100%', background: colors[k], borderRadius: 999 }} />
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 600, minWidth: 20, textAlign: 'right' }}>{v}</span>
                  </div>
                </div>
              )
            })}
          </Card>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <Card>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: '1rem' }}>Tiket per Kategori</div>
            {Object.entries(cats).sort((a,b)=>b[1]-a[1]).map(([k,v],i) => (
              <div key={k} style={{ marginBottom: 11 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#666', marginBottom: 4 }}>
                  <span>{k}</span><span style={{ fontWeight: 600, color: '#1a1a18' }}>{v}</span>
                </div>
                <div style={{ background: '#F5F5F0', borderRadius: 999, height: 7 }}>
                  <div style={{ width: `${Math.round(v/maxCat*100)}%`, height: '100%', background: catColors[i % catColors.length], borderRadius: 999 }} />
                </div>
              </div>
            ))}
          </Card>

          <Card>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: '1rem' }}>Tiket Prioritas Tinggi Aktif</div>
            {highOpen.length === 0 && <p style={{ fontSize: 13, color: '#aaa', textAlign: 'center', padding: '1.5rem 0' }}>Tidak ada tiket prioritas tinggi yang aktif.</p>}
            {highOpen.map(t => (
              <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '10px 0', borderBottom: '1px solid #f2f2ee' }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 3 }}>{t.title}</div>
                  <div style={{ fontSize: 11, color: '#888' }}>{t.name} · {t.date}</div>
                </div>
                <span style={{ fontSize: 11, padding: '2px 9px', borderRadius: 999, background: '#FFFBEB', color: '#92620a', border: '1px solid #fcd97a', flexShrink: 0, marginLeft: 8 }}>{t.status}</span>
              </div>
            ))}
          </Card>
        </div>
      </main>
    </div>
  )
}
