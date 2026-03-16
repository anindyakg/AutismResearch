import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Autism Brain Explorer | Neuroscience & AI',
  description: 'Mapping the autistic brain through computational neuroscience and artificial intelligence.',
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
        
        <nav className="navbar">
            <div className="nav-container">
                <a href="#" className="logo">
                    <div className="logo-icon"></div>
                    AutismResearch.ai
                </a>
                <div className="nav-links">
                    <a href="#knowledge-graph">Knowledge Graph</a>
                    <a href="#data-sources">Data Sources</a>
                    <a href="#connectivity">Connectivity Map</a>
                    <a href="#vision">The Vision</a>
                </div>
                <a href="#knowledge-graph" className="btn btn-primary">Try MVP</a>
            </div>
        </nav>
        
        <main>
          {children}
        </main>
        
        <footer>
            <div className="footer-content">
                <div className="footer-logo">AutismResearch.ai</div>
                <p>© 2026 Computational Neuroscience Team.</p>
            </div>
        </footer>
      </body>
    </html>
  )
}
