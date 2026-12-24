'use client'

import { FileTextIcon, FolderIcon, HouseIcon, InboxIcon, UserRoundCogIcon, UsersIcon } from '@comwit/ui/icons'

import { BrandMark } from '@/lib/components/brand-mark'
import { adminRoutes } from '@/lib/admin-routes'
import { useAdminUser } from '@/services/admin/state/user'
import { AdminShell, type AdminNavGroup } from '@/services/admin/_components'

const navGroups: AdminNavGroup[] = [
  {
    label: '들어온 것',
    items: [{ label: '상담 신청', href: adminRoutes.dashboard, icon: InboxIcon }],
  },
  {
    label: '사이트',
    items: [
      { label: '구성원', href: adminRoutes.people, icon: UsersIcon },
      { label: '업무분야', href: adminRoutes.practices, icon: FolderIcon },
      { label: '칼럼·소식', href: adminRoutes.columns, icon: FileTextIcon },
      { label: '사무소 정보', href: adminRoutes.firm, icon: HouseIcon },
    ],
  },
  {
    label: '설정',
    items: [{ label: '내 계정', href: adminRoutes.account, icon: UserRoundCogIcon }],
  },
]

const adminBrand = (
  <span className="flex items-center gap-2 text-primary">
    <BrandMark size={28} />
    <span className="text-title-md leading-none font-bold text-foreground">사무소 관리</span>
  </span>
)

/** Keep user subscriptions and UI in children of the hydration adapter. */
export function AdminLayoutContent({
  children,
}: {
  children: React.ReactNode
}) {
  const adminUser = useAdminUser((state) => ({
    me: state.me.data,
    actions: state.actions,
  }))

  async function handleSignOut() {
    await adminUser.actions.signOut()
  }

  if (!adminUser.me) return null

  return (
    <AdminShell
      brand={adminBrand}
      navGroups={navGroups}
      homeHref={adminRoutes.dashboard}
      onSignOut={handleSignOut}
      breadcrumbRoot="관리"
    >
      {children}
    </AdminShell>
  )
}
