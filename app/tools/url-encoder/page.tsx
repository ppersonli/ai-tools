'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function UrlEncoder() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [error, setError] = useState('')

  const process = () => {
    try {
      if (mode === 'encode') {
        setOutput(encodeURIComponent(input))
      } else {
        setOutput(decodeURIComponent(input))
      }
      setError('')
    } catch (e: any) {
      setError('Invalid input')
      setOutput('')
    }
  }

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-blue-400 hover:underline mb-8 inline-block">← Back to All Tools</Link>
      <h1 className="text-3xl font-bold mb-2">🔗 URL Encoder / Decoder</h1>
      <p className="text-gray-400 mb-8">Encode special characters in URLs or decode encoded URLs.</p>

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

      {/* Input */}
      <div className="mb-4">
        <label className="block text-sm text-gray-400 mb-2">
          {mode === 'encode' ? 'URL with special characters' : 'Encoded URL'}
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={mode === 'encode' ? 'https://example.com/path?q=hello world&lang=中文' : 'https%3A%2F%2Fexample.com%2Fpath%3Fq%3Dhello%20world'}
          className="w-full h-24 p-4 bg-gray-900 border border-gray-700 rounded-xl font-mono text-sm resize-none focus:border-blue-500 focus:outline-none"
          spellCheck={false}
        />
      </div>

      <div className="flex gap-4 mb-6">
        <button onClick={process} className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium">
          {mode === 'encode' ? 'Encode' : 'Decode'}
        </button>
      </div>

      {/* Output */}
      {output && (
        <div className="mb-4">
          <label className="block text-sm text-gray-400 mb-2">Result</label>
          <div className="flex items-center gap-4">
            <textarea
              value={output}
              readOnly
              className="flex-1 h-24 p-4 bg-gray-900 border border-gray-700 rounded-xl font-mono text-sm text-blue-400 resize-none"
            />
            <button
              onClick={() => navigator.clipboard.writeText(output)}
              className="px-4 py-3 bg-green-600 hover:bg-green-700 rounded-lg text-sm h-24"
            >
              Copy
            </button>
          </div>
        </div>
      )}

      {error && (
        <p className="text-red-400 text-sm">{error}</p>
      )}
    </main>
  )
}
