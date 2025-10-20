'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { User, Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'

interface AuthContextType {
	user: User | null
	session: Session | null
	loading: boolean
	role: 'admin' | 'dev' | 'support' | 'user' | null
	roleLoading: boolean
	signIn: (email: string, password: string) => Promise<{ error: any }>
	signUp: (email: string, password: string) => Promise<{ error: any }>
	signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
	const [user, setUser] = useState<User | null>(null)
	const [session, setSession] = useState<Session | null>(null)
	const [loading, setLoading] = useState(true)
	const [role, setRole] = useState<'admin' | 'dev' | 'support' | 'user' | null>(null)
	const [roleLoading, setRoleLoading] = useState(false)

	useEffect(() => {
		// Get initial session
		const getInitialSession = async () => {
			const { data: { session } } = await supabase.auth.getSession()
			setSession(session)
			setUser(session?.user ?? null)
			setLoading(false)
		}

		getInitialSession()

		// Listen for auth changes
		const { data: { subscription } } = supabase.auth.onAuthStateChange(
			async (event, session) => {
				setSession(session)
				setUser(session?.user ?? null)
				setLoading(false)
			}
		)

		return () => subscription.unsubscribe()
	}, [])

	// Fetch role whenever user changes
	useEffect(() => {
		const fetchRoleWithRetry = async (currentUser: User) => {
			setRoleLoading(true)
			const maxAttempts = 5
			const delayMs = 800
			let attempt = 0
			while (attempt < maxAttempts) {
				const { data, error } = await supabase
					.from('user_roles')
					.select('role')
					.eq('user_id', currentUser.id)
					.single()
				if (!error && data?.role) {
					setRole(data.role as 'admin' | 'dev' | 'support' | 'user')
					setRoleLoading(false)
					return
				}
				attempt += 1
				await new Promise(r => setTimeout(r, delayMs))
			}
			setRole('user')
			setRoleLoading(false)
		}

		if (user) {
			fetchRoleWithRetry(user)
		} else {
			setRole(null)
		}
	}, [user])

	const signIn = async (email: string, password: string) => {
		const { error } = await supabase.auth.signInWithPassword({
			email,
			password,
		})
		return { error }
	}

	const signUp = async (email: string, password: string) => {
		const { error } = await supabase.auth.signUp({
			email,
			password,
		})
		return { error }
	}

	const signOut = async () => {
		await supabase.auth.signOut()
	}

	const value = {
		user,
		session,
		loading,
		role,
		roleLoading,
		signIn,
		signUp,
		signOut,
	}

	return (
		<AuthContext.Provider value={value}>
			{children}
		</AuthContext.Provider>
	)
}

export function useAuth() {
	const context = useContext(AuthContext)
	if (context === undefined) {
		throw new Error('useAuth must be used within an AuthProvider')
	}
	return context
}
