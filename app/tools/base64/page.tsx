'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Base64Tool() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [error, setError] = useState('')

  const process = () => {
    try {
      if (mode === 'encode') {
        setOutput(btoa(unescape(encodeURIComponent(input))))
      } else {
        setOutput(decodeURIComponent(escape(atob(input))))
      }
      setError('')
    } catch (e: any) {
      setError('Invalid input for ' + mode)
      setOutput('')
    }
  }

  const swap = () => {
    setOutput(input)
    setInput(output)
    setMode(mode === 'encode' ? 'decode' : 'encode')
    setError('')
  }

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-blue-400 hover:underline mb-8 inline-block">← Back to All Tools</Link>
      <h1 className="text-3xl font-bold mb-2">🔄 Base64 Encoder / Decoder</h1>
      <p className="text-gray-400 mb-8">Encode text to Base64 or decode Base64 to text. Supports Unicode.</p>

      {/* Mode toggle */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setMode('encode')}
          className={`px-4 py-2 rounded-lg text-sm ${mode === 'encode' ? 'bg-blue-600' : 'bg-gray-800'}`}
        >
          Encode
        </button>
        <button
          onClick={() => setMode('decode')}
          className={`px-4 py-2 rounded-lg text-sm ${mode === 'decode' ? 'bg-blue-600' : 'bg-gray-800'}`}
        >
          Decode
        </button>
      </div>

      {/* Editor */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm text-gray-400 mb-2">
            {mode === 'encode' ? 'Plain Text' : 'Base64'}
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === 'encode' ? 'Enter text...' : 'Enter Base64...'}
            className="w-full h-64 p-4 bg-gray-900 border border-gray-700 rounded-xl font-mono text-sm resize-none focus:border-blue-500 focus:outline-none"
            spellCheck={false}
          />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-2">
            {mode === 'encode' ? 'Base64' : 'Plain Text'}
          </label>
          <textarea
            value={error ? `Error: ${error}` : output}
            readOnly
            className="w-full h-64 p-4 bg-gray-900 border border-gray-700 rounded-xl font-mono text-sm resize-none"
            style={{ color: error ? '#ef4444' : '#60a5fa' }}
          />
        </div>
      </div>

      <div className="flex gap-4">
        <button onClick={process} className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium">
          {mode === 'encode' ? 'Encode' : 'Decode'}
        </button>
        <button onClick={swap} className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium">
          ⇄ Swap
        </button>
        {output && !error && (
          <button
            onClick={() => navigator.clipboard.writeText(output)}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-medium"
          >
            Copy Output
          </button>
        )}
      </div>
    </main>
  )
}
