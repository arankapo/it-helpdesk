export function StatusBadge({ status }) {
  const styles = {
    'Terbuka':      { bg: '#FEF2F0', color: '#b94030', border: '#fac4bc' },
    'Dalam Proses': { bg: '#FFFBEB', color: '#92620a', border: '#fcd97a' },
    'Selesai':      { bg: '#F0FDF4', color: '#166534', border: '#86efac' },
  }
  const s = styles[status] || styles['Terbuka']
  return (
    <span style={{
      fontSize: 11, fontWeight: 500, padding: '2px 9px', borderRadius: 999,
      background: s.bg, color: s.color, border: `1px solid ${s.border}`,
      whiteSpace: 'nowrap',
    }}>{status}</span>
  )
}

export function PriBadge({ pri }) {
  const styles = {
    'Tinggi': { bg: '#FEF2F0', color: '#b94030', border: '#fac4bc' },
    'Sedang': { bg: '#FFFBEB', color: '#92620a', border: '#fcd97a' },
    'Rendah': { bg: '#EFF6FF', color: '#1d4ed8', border: '#bfdbfe' },
  }
  const s = styles[pri] || styles['Sedang']
  return (
    <span style={{
      fontSize: 11, fontWeight: 500, padding: '2px 9px', borderRadius: 999,
      background: s.bg, color: s.color, border: `1px solid ${s.border}`,
      whiteSpace: 'nowrap',
    }}>{pri}</span>
  )
}
