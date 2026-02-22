import type { Metadata } from 'next'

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
      <head>
        <style dangerouslySetInnerHTML={{ __html: '* { margin: 0; padding: 0; } body { -webkit-font-smoothing: antialiased; }' }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
