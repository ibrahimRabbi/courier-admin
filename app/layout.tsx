import Sidebar from '@/src/components/Sidebar'
import '@/styles/globals.css'
import { use } from 'react'

export const metadata = {
  title: 'MyCourier - Moderator & Admin Panel',
  description: 'MyCourier courier/logistics Moderator & Admin panel',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div className="flex items-start">
          <aside className='w-[20%]'>
            <Sidebar />
          </aside>

          <main className='w-[80%] p-10'>
            {children}
          </main>
        </div>

      </body>
    </html>
  )
}