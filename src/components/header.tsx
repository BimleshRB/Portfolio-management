'use client'

import { Bell, Search } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { NotificationPopover } from '@/components/notification-popover'
import { UserNav } from '@/components/user-nav'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Button variant="ghost" className="mr-2" size="sm">
            <Search className="h-4 w-4" />
          </Button>
          <Input
            type="search"
            placeholder="Search..."
            className="h-8 w-[150px] lg:w-[250px]"
          />
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <nav className="flex items-center space-x-2">
            <NotificationPopover />
            <UserNav />
          </nav>
        </div>
      </div>
    </header>
  )
}

