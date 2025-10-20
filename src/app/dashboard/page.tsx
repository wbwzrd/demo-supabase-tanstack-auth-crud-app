'use client'

import { useAuth } from '@/contexts/auth-context'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'

interface Todo {
	id: number
	text: string
	completed: boolean
}

interface Note {
	id: number
	title: string
	content: string
	createdAt: string
}

export default function Dashboard() {
	const { user, signOut, loading } = useAuth()
	const router = useRouter()
	
	const [todos, setTodos] = useState<Todo[]>([
		{ id: 1, text: 'Complete project documentation', completed: false },
		{ id: 2, text: 'Review code changes', completed: true },
		{ id: 3, text: 'Plan next sprint', completed: false },
	])
	
	const [notes, setNotes] = useState<Note[]>([
		{
			id: 1,
			title: 'Meeting Notes',
			content: 'Discussed project timeline and deliverables for Q1. Need to finalize the design mockups by next week.',
			createdAt: '2024-01-15'
		},
		{
			id: 2,
			title: 'Ideas for New Feature',
			content: 'Consider adding dark mode support and keyboard shortcuts for better user experience.',
			createdAt: '2024-01-14'
		},
		{
			id: 3,
			title: 'Shopping List',
			content: 'Milk, bread, eggs, coffee beans, and some fresh vegetables for the week.',
			createdAt: '2024-01-13'
		}
	])

	useEffect(() => {
		if (!user && !loading) {
			router.push('/')
		}
	}, [user, loading, router])

	const handleSignOut = async () => {
		await signOut()
		router.push('/')
	}

	const toggleTodo = (id: number) => {
		setTodos(todos.map(todo => 
			todo.id === id ? { ...todo, completed: !todo.completed } : todo
		))
	}

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="text-lg">Loading...</div>
			</div>
		)
	}

	if (!user) {
		return null
	}

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Header */}
			<header className="bg-white shadow-sm border-b">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center h-16">
						<h1 className="text-xl font-semibold text-gray-900">
							Dashboard
						</h1>
						<div className="flex items-center space-x-4">
							<span className="text-sm text-gray-600">
								Welcome, {user.email}
							</span>
							<button
								onClick={handleSignOut}
								className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
							>
								Sign Out
							</button>
						</div>
					</div>
				</div>
			</header>

			{/* Main Content */}
			<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
					{/* Todos Section */}
					<div className="bg-white rounded-lg shadow-sm border p-6">
						<h2 className="text-lg font-semibold text-gray-900 mb-4">
							My Todos
						</h2>
						<div className="space-y-3">
							{todos.map((todo) => (
								<div
									key={todo.id}
									className="flex items-center space-x-3 p-3 bg-gray-50 rounded-md"
								>
									<input
										type="checkbox"
										checked={todo.completed}
										onChange={() => toggleTodo(todo.id)}
										className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
									/>
									<span className={`flex-1 text-sm ${
										todo.completed 
											? 'line-through text-gray-500' 
											: 'text-gray-900'
									}`}>
										{todo.text}
									</span>
								</div>
							))}
						</div>
					</div>

					{/* Notes Section */}
					<div className="bg-white rounded-lg shadow-sm border p-6">
						<h2 className="text-lg font-semibold text-gray-900 mb-4">
							My Notes
						</h2>
						<div className="space-y-4">
							{notes.map((note) => (
								<div
									key={note.id}
									className="border border-gray-200 rounded-md p-4 hover:shadow-sm transition-shadow"
								>
									<h3 className="font-medium text-gray-900 mb-2">
										{note.title}
									</h3>
									<p className="text-sm text-gray-600 mb-2">
										{note.content}
									</p>
									<p className="text-xs text-gray-400">
										{note.createdAt}
									</p>
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Stats Section */}
				<div className="mt-8 bg-white rounded-lg shadow-sm border p-6">
					<h2 className="text-lg font-semibold text-gray-900 mb-4">
						Quick Stats
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
						<div className="text-center p-4 bg-blue-50 rounded-md">
							<div className="text-2xl font-bold text-blue-600">
								{todos.length}
							</div>
							<div className="text-sm text-blue-600">Total Todos</div>
						</div>
						<div className="text-center p-4 bg-green-50 rounded-md">
							<div className="text-2xl font-bold text-green-600">
								{todos.filter(todo => todo.completed).length}
							</div>
							<div className="text-sm text-green-600">Completed</div>
						</div>
						<div className="text-center p-4 bg-purple-50 rounded-md">
							<div className="text-2xl font-bold text-purple-600">
								{notes.length}
							</div>
							<div className="text-sm text-purple-600">Notes</div>
						</div>
					</div>
				</div>
			</main>
		</div>
	)
}
