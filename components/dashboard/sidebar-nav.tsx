'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const navItems = [
  {
    label: 'Overview',
    href: '/',
    icon: '📊',
  },
  {
    label: 'Transportation',
    href: '/transportation',
    icon: '🚚',
  },
  {
    label: 'Warehouse',
    href: '/warehouse',
    icon: '📦',
  },
  {
    label: 'Costs',
    href: '/costs',
    icon: '💰',
  },
  {
    label: 'Insights',
    href: '/insights',
    icon: '💡',
  },
]

export function SidebarNav() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-card border-r border-border h-full fixed left-0 top-0">
      <div className="p-6">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          <span className="text-2xl">⛓️</span>
          Supply Chain
        </h2>
        <p className="text-xs text-muted-foreground mt-1">Analytics Platform</p>
      </div>

      <nav className="px-3 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'block px-4 py-3 rounded-lg transition-all duration-200',
                'text-sm font-medium',
                isActive
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'text-foreground hover:bg-secondary/50 hover:text-foreground'
              )}
            >
              <span className="mr-3">{item.icon}</span>
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
        <div className="text-xs text-muted-foreground space-y-1">
          <p>Dashboard v2.0</p>
          <p>Last updated: today</p>
        </div>
      </div>
    </aside>
  )
}
