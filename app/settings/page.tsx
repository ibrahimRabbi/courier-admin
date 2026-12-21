"use client"

import { useStore } from '@/src/store/auth'


export default function SettingsPage() {
  const { user } = useStore()

  return (
    
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-500 text-sm">User account settings</p>
        </div>

        <div className="overflow-x-auto">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 max-w-md">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Account Information</h2>
            {user ? (
              <>
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-gray-500">Name</div>
                    <div className="font-medium text-gray-900">{user.name}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Email</div>
                    <div className="font-medium text-gray-900">{user.email}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Role</div>
                    <div className={`font-medium text-gray-900 ${user.role === 'admin' ? 'text-purple-600' : 'text-gray-500'}`}>
                      {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Login Count</div>
                    <div className="font-medium text-gray-900">12 this month</div>
                  </div>
                </div>
              </>
            ) : (
              <p className="text-gray-500">No user session</p>
            )}
          </div>
        </div>
      </div>
   
  )
}