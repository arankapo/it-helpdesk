'use client'
import { createContext, useContext, useState } from 'react'

const initialTickets = [
  { id: 'TKT-001', title: 'Komputer tidak bisa menyala', name: 'Budi Santoso', dept: 'Keuangan', cat: 'Hardware', pri: 'Tinggi', status: 'Terbuka', date: '2025-12-01', desc: 'PC tiba-tiba mati dan tidak mau hidup kembali.' },
  { id: 'TKT-002', title: 'Tidak bisa login aplikasi ERP', name: 'Sari Dewi', dept: 'Produksi', cat: 'Software', pri: 'Tinggi', status: 'Dalam Proses', date: '2025-12-02', desc: 'Muncul pesan error 403 saat login OrlanSoft.' },
  { id: 'TKT-003', title: 'Printer error kode 5100', name: 'Ahmad Fauzi', dept: 'Gudang', cat: 'Printer', pri: 'Sedang', status: 'Dalam Proses', date: '2025-12-03', desc: 'Printer Canon IP2770 menampilkan error 5100.' },
  { id: 'TKT-004', title: 'Koneksi internet sangat lambat', name: 'Rina Marlina', dept: 'HRD', cat: 'Jaringan', pri: 'Sedang', status: 'Terbuka', date: '2025-12-04', desc: 'Kecepatan internet < 1 Mbps sejak pagi.' },
  { id: 'TKT-005', title: 'Reset password email kantor', name: 'Doni Prasetyo', dept: 'Marketing', cat: 'Akun / Password', pri: 'Rendah', status: 'Selesai', date: '2025-12-05', desc: 'Lupa password email dan tidak bisa reset sendiri.' },
  { id: 'TKT-006', title: 'Monitor bergaris dan berkedip', name: 'Hesti Wulandari', dept: 'Keuangan', cat: 'Hardware', pri: 'Sedang', status: 'Selesai', date: '2025-12-06', desc: 'Monitor menampilkan garis horizontal dan berkedip.' },
]

const TicketContext = createContext(null)

export function TicketProvider({ children }) {
  const [tickets, setTickets] = useState(initialTickets)
  const [counter, setCounter] = useState(7)

  function addTicket(data) {
    const id = 'TKT-00' + counter
    setTickets(prev => [{ id, ...data, status: 'Terbuka', date: new Date().toISOString().split('T')[0] }, ...prev])
    setCounter(c => c + 1)
  }

  function updateStatus(id, status) {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status } : t))
  }

  return (
    <TicketContext.Provider value={{ tickets, addTicket, updateStatus }}>
      {children}
    </TicketContext.Provider>
  )
}

export function useTickets() {
  return useContext(TicketContext)
}
