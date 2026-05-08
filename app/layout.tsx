import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Webhook Retry Debugger — Debug webhook failures with detailed retry analytics',
  description: 'Track webhook delivery success rates, failure patterns, and retry strategies. Built for backend developers and SaaS companies.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="52b1761e-d42e-4ffd-8d40-b57f24536d19"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
