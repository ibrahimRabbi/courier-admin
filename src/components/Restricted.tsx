import { ShieldAlert } from 'lucide-react'

export default function Restricted({ children }: { children?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center h-64 text-center">
      <ShieldAlert className="w-12 h-12 text-purple-600 mb-4" />
      <h2 className="text-xl font-bold text-gray-900 mb-2">Access restricted</h2>
      <p className="text-gray-500 max-w-md">
        {children || 'This section is available to Admin users only. Moderators focus on parcel updates and merchant approvals.'}
      </p>
    </div>
  )
}