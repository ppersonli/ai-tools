'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function JsonFormatter() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [indent, setIndent] = useState(2)

  const format = () => {
    try {
      const parsed = JSON.parse(input)
      setOutput(JSON.stringify(parsed, null, indent))
      setError('')
    } catch (e: any) {
      setError(e.message)
      setOutput('')
    }
  }

  const minify = () => {
    try {
      const parsed = JSON.parse(input)
      setOutput(JSON.stringify(parsed))
      setError('')
    } catch (e: any) {
      setError(e.message)
      setOutput('')
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output)
  }

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-blue-400 hover:underline mb-8 inline-block">← Back to All Tools</Link>
      <h1 className="text-3xl font-bold mb-2">📋 JSON Formatter</h1>
      <p className="text-gray-400 mb-8">Format, validate, and minify JSON data.</p>

      {/* Controls */}
      <div className="flex items-center gap-4 mb-6">
        <label className="text-sm text-gray-400">Indent:</label>
        <select
          value={indent}
          onChange={(e) => setIndent(Number(e.target.value))}
          className="p-2 bg-gray-900 border border-gray-700 rounded-lg text-white text-sm"
        >
          <option value={2}>2 spaces</option>
          <option value={4}>4 spaces</option>
          <option value={8}>8 spaces</option>
          <option value={0}>Tab</option>
        </select>
        <button onClick={format} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm">
          Format
        </button>
        <button onClick={minify} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm">
          Minify
        </button>
        {output && (
          <button onClick={copyToClipboard} className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm">
            Copy
          </button>
        )}
      </div>

      {/* Editor */}
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Input</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='{"key": "value"}'
            className="w-full h-96 p-4 bg-gray-900 border border-gray-700 rounded-xl text-green-400 font-mono text-sm placeholder-gray-600 resize-none focus:border-blue-500 focus:outline-none"
            spellCheck={false}
          />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-2">Output</label>
          <textarea
            value={error ? `Error: ${error}` : output}
            readOnly
            className="w-full h-96 p-4 bg-gray-900 border border-gray-700 rounded-xl font-mono text-sm resize-none"
            style={{ color: error ? '#ef4444' : '#60a5fa' }}
          />
        </div>
      </div>
    </main>
  )
}
