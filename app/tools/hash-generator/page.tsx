'use client'

import { useState } from 'react'
import Link from 'next/link'

async function hashString(algorithm: string, text: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(text)
  const hashBuffer = await crypto.subtle.digest(algorithm, data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
}

export default function HashGenerator() {
  const [input, setInput] = useState('')
  const [hashes, setHashes] = useState<Record<string, string>>({})
  const [copied, setCopied] = useState('')

  const algorithms = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512']

  const generate = async () => {
    const results: Record<string, string> = {}
    for (const algo of algorithms) {
      results[algo] = await hashString(algo, input)
    }
    setHashes(results)
  }

  const copyHash = (algo: string, value: string) => {
    navigator.clipboard.writeText(value)
    setCopied(algo)
    setTimeout(() => setCopied(''), 2000)
  }

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-blue-400 hover:underline mb-8 inline-block">← Back to All Tools</Link>
      <h1 className="text-3xl font-bold mb-2">🔐 Hash Generator</h1>
      <p className="text-gray-400 mb-8">Generate SHA hashes from any text. Useful for checksums and verification.</p>

      <div className="mb-6">
        <label className="block text-sm text-gray-400 mb-2">Input Text</label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter text to hash..."
          className="w-full h-32 p-4 bg-gray-900 border border-gray-700 rounded-xl font-mono text-sm resize-none focus:border-blue-500 focus:outline-none"
          spellCheck={false}
        />
      </div>

      <button
        onClick={generate}
        disabled={!input.trim()}
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 rounded-lg font-medium transition-colors mb-8"
      >
        Generate Hashes
      </button>

      {Object.keys(hashes).length > 0 && (
        <div className="space-y-3">
          {Object.entries(hashes).map(([algo, hash]) => (
            <div key={algo} className="p-4 bg-gray-900 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-300">{algo}</span>
                <button
                  onClick={() => copyHash(algo, hash)}
                  className="text-xs text-blue-400 hover:text-blue-300"
                >
                  {copied === algo ? '✓ Copied' : 'Copy'}
                </button>
              </div>
              <p className="font-mono text-xs text-gray-400 break-all leading-relaxed">{hash}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
