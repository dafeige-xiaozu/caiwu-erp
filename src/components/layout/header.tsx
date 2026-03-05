'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { Separator } from '@/components/ui/separator'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Bell, User, LogOut } from 'lucide-react'
import { useAuthStore } from '@/stores/auth-store'
import { useNotificationStore } from '@/stores/notification-store'
import { RoleLabels } from '@/types'
import { useRouter } from 'next/navigation'
import { menuConfig } from '@/lib/menu-config'
import { Fragment } from 'react'

function getBreadcrumbs(pathname: string): { label: string; href?: string }[] {
  const parts = pathname.split('/').filter(Boolean)
  const breadcrumbs: { label: string; href?: string }[] = []

  for (const item of menuConfig) {
    if (item.path === '/' + parts[0]) {
      breadcrumbs.push({ label: item.label, href: item.path })
      break
    }
    if (item.children) {
      for (const child of item.children) {
        if (child.path && pathname.startsWith(child.path)) {
          breadcrumbs.push({ label: item.label })
          breadcrumbs.push({ label: child.label, href: child.path })
          break
        }
      }
      if (breadcrumbs.length > 0) break
    }
  }

  if (breadcrumbs.length === 0 && parts[0] === 'dashboard') {
    breadcrumbs.push({ label: '工作台' })
  }

  return breadcrumbs
}

export function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const { currentUser, logout } = useAuthStore()
  const { unreadCount } = useNotificationStore()
  const breadcrumbs = getBreadcrumbs(pathname)

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <header className="flex h-14 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />
      <Breadcrumb className="flex-1">
        <BreadcrumbList>
          {breadcrumbs.map((crumb, index) => (
            <Fragment key={index}>
              {index > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem>
                {index === breadcrumbs.length - 1 ? (
                  <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                ) : crumb.href ? (
                  <BreadcrumbLink asChild>
                    <Link href={crumb.href}>{crumb.label}</Link>
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                )}
              </BreadcrumbItem>
            </Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>

      <Button variant="ghost" size="icon" className="relative" asChild>
        <Link href="/dashboard">
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <Badge variant="destructive" className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center">
              {unreadCount}
            </Badge>
          )}
        </Link>
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="gap-2 px-2">
            <Avatar className="h-7 w-7">
              <AvatarFallback className="text-xs">{currentUser?.name?.charAt(0) || '?'}</AvatarFallback>
            </Avatar>
            <span className="text-sm hidden md:inline-block">{currentUser?.name}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuLabel>
            <div className="flex flex-col">
              <span>{currentUser?.name}</span>
              <span className="text-xs font-normal text-muted-foreground">
                {currentUser?.role ? RoleLabels[currentUser.role] : ''} - {currentUser?.department}
              </span>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/profile"><User className="mr-2 h-4 w-4" />个人中心</Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />退出登录
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}
