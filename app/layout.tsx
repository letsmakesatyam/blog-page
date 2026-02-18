import './globals.css'
import Navbar from './components/Navbar'
import { Metadata } from 'next'


export const metadata: Metadata = {
  title: "Satyam Revgade's Blog",
  description: 'Created by Satyam Revgade using Next.js 13 and Tailwind CSS',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="dark:bg-slate-800">
        <main>
        <Navbar />
        
        {children}
        </main>
      </body>
    </html>
  )
}
