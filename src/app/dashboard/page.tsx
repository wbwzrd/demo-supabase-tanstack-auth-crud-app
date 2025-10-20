'use client'

import { useAuth } from '@/contexts/auth-context'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { RoleNavbar } from '@/components/dashboard/RoleNavbar'
import { AdminCreateUserForm } from '@/components/dashboard/AdminCreateUserForm'
import { DummySupportChat } from '@/components/dashboard/DummySupportChat'

export default function Dashboard() {
	const { user, loading, roleLoading, role } = useAuth()
	const router = useRouter()

	useEffect(() => {
		if (!user && !loading) {
			router.push('/')
		}
	}, [user, loading, router])

	if (loading || roleLoading) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="text-lg">Loading...</div>
			</div>
		)
	}

	if (!user) return null

	return (
		<div className="min-h-screen bg-gray-50">
			<RoleNavbar />
			<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				{role === 'support' && (
					<div className="bg-white rounded-lg shadow-sm border p-6">
						<h2 className="text-lg font-semibold text-gray-900 mb-4">Support Tickets</h2>
						<DummySupportChat />
					</div>
				)}
				{(role === 'admin' || role === 'dev') && (
					<div className="mb-8 bg-white rounded-lg shadow-sm border p-6">
						<h2 className="text-lg font-semibold text-gray-900 mb-4">User Management: Create User</h2>
						<AdminCreateUserForm />
					</div>
				)}
				{role === 'user' && (
					<div className="bg-white rounded-lg shadow-sm border p-6">
						<h2 className="text-lg font-semibold text-gray-900 mb-2">User Home</h2>
						<p className="text-sm text-gray-600">Welcome to your dashboard.</p>
					</div>
				)}
			</main>
		</div>
	)
}

