import './globals.css'

export const metadata = {
  title: 'CRUD Productos',
  description: 'Gestión de inventario con Next.js App Router',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-slate-50">{children}</body>
    </html>
  )
}
