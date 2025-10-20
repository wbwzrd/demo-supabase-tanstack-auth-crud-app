'use client'

import { useAuth } from '@/contexts/auth-context'

export function RoleNavbar() {
	const { user, role, signOut } = useAuth()

	const handleSignOut = async () => {
		await signOut()
	}

	return (
		<header className="bg-white shadow-sm border-b">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between items-center h-16">
					<h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
					<nav className="flex items-center gap-4 text-sm text-gray-700">
						{role === 'admin' && (
							<>
								<span className="hover:text-blue-600">Users</span>
								<span className="hover:text-blue-600">Todos</span>
								<span className="hover:text-blue-600">Settings</span>
							</>
						)}
						{role === 'dev' && (
							<>
								<span className="hover:text-blue-600">Todos</span>
								<span className="hover:text-blue-600">Deploys</span>
								<span className="hover:text-blue-600">Logs</span>
							</>
						)}
						{role === 'support' && (
							<>
								<span className="hover:text-blue-600">Tickets</span>
								<span className="hover:text-blue-600">Knowledge Base</span>
							</>
						)}
						{role === 'user' && (
							<>
								<span className="hover:text-blue-600">Home</span>
								<span className="hover:text-blue-600">Notes</span>
								<span className="hover:text-blue-600">Profile</span>
							</>
						)}
					</nav>
					<div className="flex items-center gap-3">
						<span className="text-sm text-gray-600">Welcome, {user?.email}</span>
						<span className="text-xs px-2 py-1 rounded bg-gray-100 text-gray-700">Role: {role}</span>
						<button onClick={handleSignOut} className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded text-sm">Sign Out</button>
					</div>
				</div>
			</div>
		</header>
	)
}


