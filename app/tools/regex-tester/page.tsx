'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'

export default function RegexTester() {
  const [pattern, setPattern] = useState('')
  const [flags, setFlags] = useState('g')
  const [testString, setTestString] = useState('')
  const [error, setError] = useState('')

  const matches = useMemo(() => {
    if (!pattern || !testString) return []
    try {
      const regex = new RegExp(pattern, flags)
      const results: { match: string; index: number; groups: string[] }[] = []
      let m: RegExpExecArray | null
      while ((m = regex.exec(testString)) !== null) {
        results.push({
          match: m[0],
          index: m.index,
          groups: m.slice(1),
        })
        if (!flags.includes('g')) break
      }
      setError('')
      return results
    } catch (e: any) {
      setError(e.message)
      return []
    }
  }, [pattern, flags, testString])

  const highlighted = useMemo(() => {
    if (!pattern || !testString || error) return testString
    try {
      const regex = new RegExp(pattern, flags.includes('g') ? flags : flags + 'g')
      const parts: { text: string; isMatch: boolean }[] = []
      let lastIndex = 0
      let m: RegExpExecArray | null
      while ((m = regex.exec(testString)) !== null) {
        if (m.index > lastIndex) {
          parts.push({ text: testString.slice(lastIndex, m.index), isMatch: false })
        }
        parts.push({ text: m[0], isMatch: true })
        lastIndex = m.index + m[0].length
      }
      if (lastIndex < testString.length) {
        parts.push({ text: testString.slice(lastIndex), isMatch: false })
      }
      return parts
    } catch {
      return testString
    }
  }, [pattern, flags, testString, error])

  const commonPatterns = [
    { label: 'Email', pattern: '[\\w.-]+@[\\w.-]+\\.\\w+' },
    { label: 'URL', pattern: 'https?://[^\\s]+' },
    { label: 'Phone (US)', pattern: '\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}' },
    { label: 'IP Address', pattern: '\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}' },
    { label: 'Date (YYYY-MM-DD)', pattern: '\\d{4}-\\d{2}-\\d{2}' },
    { label: 'Hex Color', pattern: '#[0-9a-fA-F]{6}' },
  ]

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-blue-400 hover:underline mb-8 inline-block">← Back to All Tools</Link>
      <h1 className="text-3xl font-bold mb-2">🔍 Regex Tester</h1>
      <p className="text-gray-400 mb-8">Test regular expressions with real-time matching and highlighting.</p>

      {/* Pattern input */}
      <div className="mb-4">
        <label className="block text-sm text-gray-400 mb-2">Pattern</label>
        <div className="flex items-center gap-2">
          <span className="text-gray-500 font-mono">/</span>
          <input
            type="text"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="[a-z]+@[a-z]+\\.com"
            className="flex-1 p-3 bg-gray-900 border border-gray-700 rounded-lg font-mono text-sm focus:border-blue-500 focus:outline-none"
          />
          <span className="text-gray-500 font-mono">/</span>
          <input
            type="text"
            value={flags}
            onChange={(e) => setFlags(e.target.value)}
            className="w-16 p-3 bg-gray-900 border border-gray-700 rounded-lg font-mono text-sm text-center focus:border-blue-500 focus:outline-none"
          />
        </div>
        {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
      </div>

      {/* Common patterns */}
      <div className="mb-6">
        <label className="block text-sm text-gray-400 mb-2">Common Patterns</label>
        <div className="flex flex-wrap gap-2">
          {commonPatterns.map((p) => (
            <button
              key={p.label}
              onClick={() => setPattern(p.pattern)}
              className="px-3 py-1 bg-gray-800 hover:bg-gray-700 rounded text-xs text-gray-300"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Test string */}
      <div className="mb-6">
        <label className="block text-sm text-gray-400 mb-2">Test String</label>
        <textarea
          value={testString}
          onChange={(e) => setTestString(e.target.value)}
          placeholder="Enter text to test against the regex pattern..."
          className="w-full h-32 p-4 bg-gray-900 border border-gray-700 rounded-xl text-sm resize-none focus:border-blue-500 focus:outline-none"
        />
      </div>

      {/* Highlighted result */}
      {pattern && testString && !error && (
        <div className="mb-6">
          <label className="block text-sm text-gray-400 mb-2">Highlighted Matches</label>
          <div className="p-4 bg-gray-900 rounded-xl text-sm font-mono whitespace-pre-wrap">
            {typeof highlighted === 'string' ? (
              <span>{highlighted}</span>
            ) : (
              highlighted.map((part, i) => (
                <span
                  key={i}
                  className={part.isMatch ? 'bg-blue-500/30 text-blue-300 rounded px-0.5' : ''}
                >
                  {part.text}
                </span>
              ))
            )}
          </div>
        </div>
      )}

      {/* Matches */}
      {matches.length > 0 && (
        <div>
          <label className="block text-sm text-gray-400 mb-2">
            {matches.length} match{matches.length !== 1 ? 'es' : ''} found
          </label>
          <div className="space-y-2">
            {matches.map((m, i) => (
              <div key={i} className="flex items-center gap-4 p-3 bg-gray-900 rounded-lg">
                <span className="text-xs text-gray-500">#{i + 1}</span>
                <span className="font-mono text-sm text-green-400">"{m.match}"</span>
                <span className="text-xs text-gray-500">index: {m.index}</span>
                {m.groups.length > 0 && (
                  <span className="text-xs text-blue-400">groups: {m.groups.join(', ')}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  )
}
