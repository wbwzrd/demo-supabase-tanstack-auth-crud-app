'use client'

import { useState } from 'react'

export function DummySupportChat() {
	const [messages, setMessages] = useState<Array<{ id: number, author: 'user' | 'support', text: string }>>([
		{ id: 1, author: 'user', text: 'Hello, I need help with my account.' },
		{ id: 2, author: 'support', text: 'Sure! Can you share more details?' }
	])
	const [input, setInput] = useState('')

	const handleSend = () => {
		if (!input.trim()) return
		setMessages([...messages, { id: Date.now(), author: 'support', text: input.trim() }])
		setInput('')
	}

	return (
		<div className="flex flex-col h-96">
			<div className="flex-1 overflow-y-auto space-y-2 p-2 bg-gray-50 rounded border">
				{messages.map(m => (
					<div key={m.id} className={`max-w-[80%] px-3 py-2 rounded ${m.author === 'support' ? 'bg-blue-100 ml-auto' : 'bg-white border'}`}>
						{m.text}
					</div>
				))}
			</div>
			<div className="mt-2 flex gap-2">
				<input
					value={input}
					onChange={(e) => setInput(e.target.value)}
					placeholder="Type a reply..."
					className="flex-1 rounded border border-gray-400 text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500"
				/>
				<button onClick={handleSend} className="px-3 py-2 bg-blue-600 text-white rounded">Send</button>
			</div>
		</div>
	)
}


