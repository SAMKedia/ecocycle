import './globals.css'

export const metadata = {
  title: 'EcoCycle - AI-Powered E-Waste Recycling Platform',
  description: 'Transform e-waste into opportunity with AI-powered recycling solutions',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}