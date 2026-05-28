import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Free AI Tools — Image, PDF, Text & More | Pixiaoli',
  description: 'Free online AI-powered tools: image compression, PDF conversion, text-to-speech, background removal, and more. No signup required.',
  keywords: 'free AI tools, image compressor, PDF converter, text to speech, background remover, online tools',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
