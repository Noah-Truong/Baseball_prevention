import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '野球障害予防ラボ',
  description: '野球障害予防の専門情報サイト｜埼玉県内4院展開',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
