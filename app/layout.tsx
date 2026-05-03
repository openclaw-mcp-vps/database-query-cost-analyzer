import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DB Query Cost Analyzer — Visualize & Optimize Database Performance',
  description: 'Analyze database query logs to uncover cost breakdowns, slow query patterns, and actionable optimization recommendations with interactive dashboards.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="103b7113-a3c8-4087-8815-88edebeccb56"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
