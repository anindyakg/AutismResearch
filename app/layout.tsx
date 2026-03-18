import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import PoweredByBadge from '@/components/PoweredByBadge'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Autism Brain Explorer | Neuroscience & AI',
  description: 'Mapping the autistic brain through computational neuroscience and artificial intelligence.',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <div className="bg-grid"></div>
        <div className="glow-blob blob-1"></div>
        <div className="glow-blob blob-2"></div>
        
        <Navbar />
        
        <main>
          {children}
        </main>
        
        <footer>
            <div className="footer-content">
                <div className="footer-logo">AutismResearch.ai</div>
                <p>© 2026 Computational Neuroscience Team.</p>
            </div>
        </footer>
        <PoweredByBadge />
      </body>
    </html>
  )
}
