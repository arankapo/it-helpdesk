import './globals.css'
import { TicketProvider } from '../lib/TicketContext'

export const metadata = {
  title: 'IT Helpdesk — Rian Rizki Prayogo',
  description: 'Sistem manajemen tiket IT Support internal perusahaan',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <TicketProvider>
          {children}
        </TicketProvider>
      </body>
    </html>
  )
}
