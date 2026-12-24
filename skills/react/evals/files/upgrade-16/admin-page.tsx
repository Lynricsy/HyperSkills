import { forbidden } from 'next/navigation'
import { getSession } from '@/lib/session'

export default async function AdminPage() {
  const session = await getSession()
  if (session?.role !== 'admin') forbidden()

  return <h1>Admin</h1>
}
