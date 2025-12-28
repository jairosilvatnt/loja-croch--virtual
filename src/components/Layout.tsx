import { useLocation, Outlet } from 'react-router-dom'
import { StoreHeader } from './StoreHeader'
import { Footer } from './Footer'
import { AdminSidebar } from './AdminSidebar'
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar'

export default function Layout() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')

  if (isAdminRoute) {
    return (
      <SidebarProvider>
        <div className="flex min-h-screen w-full">
          <AdminSidebar />
          <SidebarInset>
            <Outlet />
          </SidebarInset>
        </div>
      </SidebarProvider>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <StoreHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
