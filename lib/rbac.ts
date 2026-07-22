'use server'

import { db } from '@/lib/db'
import { roles, userRoles } from '@/lib/db/schema'
import { eq, and } from 'drizzle-orm'

export type Permission = 
  | 'dashboard' 
  | 'inventory' 
  | 'orders' 
  | 'shipments' 
  | 'reports' 
  | 'settings' 
  | 'users'
  | 'suppliers'
  | 'analytics'
  | 'routes'

export const ROLE_PERMISSIONS: Record<string, Permission[]> = {
  admin: ['dashboard', 'inventory', 'orders', 'shipments', 'reports', 'settings', 'users', 'suppliers', 'analytics', 'routes'],
  manager: ['dashboard', 'inventory', 'orders', 'shipments', 'reports', 'suppliers', 'analytics'],
  warehouse_lead: ['inventory', 'shipments'],
  procurement: ['orders', 'suppliers'],
  logistics: ['shipments', 'routes'],
  analyst: ['dashboard', 'reports', 'analytics'],
  viewer: ['dashboard'],
}

export async function getUserRole(userId: string) {
  const userRole = await db.query.userRoles.findFirst({
    where: eq(userRoles.userId, userId),
    with: {
      role: true,
    },
  })
  
  return userRole?.role?.name || 'viewer'
}

export async function hasPermission(userId: string, permission: Permission): Promise<boolean> {
  const userRole = await getUserRole(userId)
  const permissions = ROLE_PERMISSIONS[userRole] || []
  return permissions.includes(permission)
}

export async function checkPermissions(userId: string, requiredPermissions: Permission[]): Promise<boolean> {
  const userRole = await getUserRole(userId)
  const userPermissions = ROLE_PERMISSIONS[userRole] || []
  return requiredPermissions.every(perm => userPermissions.includes(perm))
}

export async function initializeDefaultRoles() {
  const existingRoles = await db.query.roles.findMany()
  
  if (existingRoles.length === 0) {
    for (const [roleName, permissions] of Object.entries(ROLE_PERMISSIONS)) {
      await db.insert(roles).values({
        name: roleName,
        description: `${roleName.replace(/_/g, ' ')} role`,
        permissions: Object.fromEntries(permissions.map(p => [p, true])),
      })
    }
  }
}
