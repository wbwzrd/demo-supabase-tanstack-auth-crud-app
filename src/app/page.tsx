'use client'

import { useAuth } from '@/contexts/auth-context'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function Home() {
	const { user, loading } = useAuth()
	const router = useRouter()

	useEffect(() => {
		if (user && !loading) {
			router.push('/dashboard')
		}
	}, [user, loading, router])

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="text-lg">Loading...</div>
			</div>
		)
	}

	if (user) {
		return null
	}

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-50">
			<div className="max-w-md w-full space-y-8 p-8">
				<div className="text-center">
					<h1 className="text-3xl font-bold text-gray-900 mb-2">
						Welcome to My App
					</h1>
					<p className="text-gray-600 mb-8">
						Manage your notes and todos with ease
					</p>
				</div>

				<div className="space-y-4">
					<button
						onClick={() => router.push('/auth?mode=login')}
						className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
					>
						Sign In
					</button>
					
					<button
						onClick={() => router.push('/auth?mode=signup')}
						className="w-full flex justify-center py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
					>
						Sign Up
					</button>
				</div>
			</div>
		</div>
	)
}
