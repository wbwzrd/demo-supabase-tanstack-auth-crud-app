'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/auth-context'

type Role = 'admin' | 'dev' | 'support' | 'user'

export function AdminCreateUserForm() {
	const { session } = useAuth()
	const [email, setEmail] = useState('')
	const [role, setRole] = useState<Role>('user')
	const [submitting, setSubmitting] = useState(false)
	const [error, setError] = useState<string | null>(null)
	const [generatedPassword, setGeneratedPassword] = useState<string | null>(null)
	const [showPassword, setShowPassword] = useState(false)

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		setSubmitting(true)
		setError(null)
		setGeneratedPassword(null)
		try {
			const res = await fetch('/api/admin/create-user', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Authorization: session?.access_token ? `Bearer ${session.access_token}` : ''
				},
				body: JSON.stringify({ email, role })
			})
			if (!res.ok) {
				const body = await res.json().catch(() => ({}))
				throw new Error(body.message || 'Failed to create user')
			}
			const body = await res.json()
			setGeneratedPassword(body.password)
			setEmail('')
			setRole('user')
		} catch (err: any) {
			setError(err.message || 'Something went wrong')
		} finally {
			setSubmitting(false)
		}
	}

	return (
		<form onSubmit={handleSubmit} className="space-y-4">
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
					<input
						required
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						className="w-full rounded-md border border-gray-400 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500"
					/>
				</div>
				<div>
					<label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
					<select
						value={role}
						onChange={(e) => setRole(e.target.value as Role)}
						className="w-full rounded-md border border-gray-400 text-gray-900 focus:border-blue-500 focus:ring-blue-500"
					>
						<option value="user">user</option>
						<option value="support">support</option>
						<option value="dev">dev</option>
						<option value="admin">admin</option>
					</select>
				</div>
			</div>
			<div className="flex items-center gap-3">
				<button
					type="submit"
					disabled={submitting}
					className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
				>
					{submitting ? 'Creating...' : 'Create User'}
				</button>
				{error && <span className="text-sm text-red-600">{error}</span>}
			</div>
			{generatedPassword && (
				<div className="bg-gray-50 border rounded-md p-3 text-sm text-gray-800 flex items-center gap-3">
					<span className="font-medium">Generated Password:</span>
					<input
						readOnly
						type={showPassword ? 'text' : 'password'}
						value={generatedPassword}
						className="flex-1 bg-transparent outline-none"
					/>
					<button
						type="button"
						onClick={() => setShowPassword(!showPassword)}
						className="px-2 py-1 text-xs rounded border"
					>
						{showPassword ? 'Hide' : 'Show'}
					</button>
					<button
						type="button"
						onClick={() => navigator.clipboard.writeText(generatedPassword)}
						className="px-2 py-1 text-xs rounded border"
					>
						Copy
					</button>
				</div>
			)}
		</form>
	)
}


