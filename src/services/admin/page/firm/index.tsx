'use client'

import { Skeleton } from '@/lib/components/ui/skeleton'
import { AdminPage, AdminPageHeader } from '@/services/admin/_components'
import { useAdminFirm } from '@/services/admin/state/firm'
import { FirmForm } from './firm-form'

export default function AdminFirm() {
  const firm = useAdminFirm((state) => ({ info: state.info.load(), saving: state.saving, actions: state.actions }))
  return (
    <AdminPage width="4xl">
      <AdminPageHeader title="사무소 정보" />
      {firm.info.isError ? <p role="alert" className="text-body text-destructive">{firm.info.error}</p> : null}
      {firm.info.data ? (
        <FirmForm initial={firm.info.data} saving={firm.saving} onSave={firm.actions.save} />
      ) : firm.info.isError ? null : (
        <Skeleton className="h-96 w-full rounded-card" />
      )}
    </AdminPage>
  )
}
