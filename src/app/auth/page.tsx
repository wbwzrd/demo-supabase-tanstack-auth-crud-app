'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { useRouter, useSearchParams } from 'next/navigation'

export default function AuthPage() {
	const [email, setEmail] = useState('')
	const [password, setPassword] = useState('')
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')
	
	const { signIn, signUp } = useAuth()
	const router = useRouter()
	const searchParams = useSearchParams()
	
	const mode = searchParams.get('mode') || 'login'
	const isLogin = mode === 'login'

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		setLoading(true)
		setError('')

		try {
			const { error } = isLogin 
				? await signIn(email, password)
				: await signUp(email, password)

			if (error) {
				setError(error.message)
			} else {
				if (isLogin) {
					router.push('/dashboard')
				} else {
					setError('Please check your email for verification link')
				}
			}
		} catch (err) {
			setError('An unexpected error occurred')
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-50">
			<div className="max-w-md w-full space-y-8 p-8">
				<div className="text-center">
					<h1 className="text-3xl font-bold text-gray-900 mb-2">
						{isLogin ? 'Sign In' : 'Sign Up'}
					</h1>
					<p className="text-gray-600">
						{isLogin 
							? 'Welcome back! Please sign in to your account'
							: 'Create a new account to get started'
						}
					</p>
				</div>

				<form className="space-y-6" onSubmit={handleSubmit}>
					<div>
						<label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
							Email address
						</label>
						<input
							id="email"
							name="email"
							type="email"
							autoComplete="email"
							required
							value={email}
							onChange={(e) => setEmail(e.target.value)}
						className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
							placeholder="Enter your email"
						/>
					</div>

					<div>
						<label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
							Password
						</label>
						<input
							id="password"
							name="password"
							type="password"
							autoComplete={isLogin ? 'current-password' : 'new-password'}
							required
							value={password}
							onChange={(e) => setPassword(e.target.value)}
						className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
							placeholder="Enter your password"
						/>
					</div>

					{error && (
						<div className="text-red-600 text-sm text-center">
							{error}
						</div>
					)}

					<button
						type="submit"
						disabled={loading}
						className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
					>
						{loading ? 'Loading...' : (isLogin ? 'Sign In' : 'Sign Up')}
					</button>
				</form>

				<div className="text-center">
					<button
						onClick={() => router.push(`/auth?mode=${isLogin ? 'signup' : 'login'}`)}
						className="text-blue-600 hover:text-blue-500 text-sm font-medium"
					>
						{isLogin 
							? "Don't have an account? Sign up"
							: 'Already have an account? Sign in'
						}
					</button>
				</div>

				<div className="text-center">
					<button
						onClick={() => router.push('/')}
						className="text-gray-600 hover:text-gray-500 text-sm"
					>
						← Back to home
					</button>
				</div>
			</div>
		</div>
	)
}
