import './globals.css'
import { Inter } from 'next/font/google'
import ThemeProvider from '@/components/ThemeProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Shiksha Kranti Sewa Samiti - Empowering Through Education',
  description: 'NGO dedicated to providing quality education to underprivileged children across India',
  keywords: 'NGO, Education, Charity, Shiksha Kranti, Sewa Samiti, India, Children Education',
  authors: [{ name: 'Shiksha Kranti Sewa Samiti' }],
  openGraph: {
    title: 'Shiksha Kranti Sewa Samiti',
    description: 'Empowering Through Education',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
