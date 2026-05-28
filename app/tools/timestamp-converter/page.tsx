'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function TimestampConverter() {
  const [timestamp, setTimestamp] = useState('')
  const [dateStr, setDateStr] = useState('')
  const [now, setNow] = useState('')
  const [results, setResults] = useState<{ label: string; value: string }[]>([])

  useEffect(() => {
    setNow(Math.floor(Date.now() / 1000).toString())
  }, [])

  const convertTimestamp = () => {
    const ts = parseInt(timestamp)
    if (isNaN(ts)) return
    
    // Detect if seconds or milliseconds
    const date = ts > 9999999999 ? new Date(ts) : new Date(ts * 1000)
    
    setResults([
      { label: 'Local Time', value: date.toLocaleString() },
      { label: 'UTC', value: date.toUTCString() },
      { label: 'ISO 8601', value: date.toISOString() },
      { label: 'Unix (seconds)', value: Math.floor(date.getTime() / 1000).toString() },
      { label: 'Unix (milliseconds)', value: date.getTime().toString() },
    ])
  }

  const convertDate = () => {
    const date = new Date(dateStr)
    if (isNaN(date.getTime())) return
    
    setResults([
      { label: 'Local Time', value: date.toLocaleString() },
      { label: 'UTC', value: date.toUTCString() },
      { label: 'ISO 8601', value: date.toISOString() },
      { label: 'Unix (seconds)', value: Math.floor(date.getTime() / 1000).toString() },
      { label: 'Unix (milliseconds)', value: date.getTime().toString() },
    ])
  }

  const timeAgo = (ts: number) => {
    const diff = Date.now() / 1000 - ts
    if (diff < 60) return `${Math.floor(diff)} seconds ago`
    if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`
    if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`
    return `${Math.floor(diff / 86400)} days ago`
  }

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-blue-400 hover:underline mb-8 inline-block">← Back to All Tools</Link>
      <h1 className="text-3xl font-bold mb-2">⏰ Timestamp Converter</h1>
      <p className="text-gray-400 mb-8">Convert between Unix timestamps and human-readable dates.</p>

      {/* Current timestamp */}
      <div className="mb-8 p-4 bg-gray-900 rounded-xl border border-gray-700">
        <p className="text-sm text-gray-400">Current Unix Timestamp</p>
        <p className="text-2xl font-mono text-green-400">{now}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Timestamp input */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">Unix Timestamp</label>
          <input
            type="text"
            value={timestamp}
            onChange={(e) => setTimestamp(e.target.value)}
            placeholder="1700000000"
            className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg font-mono text-sm focus:border-blue-500 focus:outline-none"
          />
          <button
            onClick={convertTimestamp}
            className="mt-3 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm"
          >
            Convert →
          </button>
        </div>

        {/* Date input */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">Date String</label>
          <input
            type="datetime-local"
            value={dateStr}
            onChange={(e) => setDateStr(e.target.value)}
            className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg text-sm focus:border-blue-500 focus:outline-none"
          />
          <button
            onClick={convertDate}
            className="mt-3 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm"
          >
            Convert →
          </button>
        </div>
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div className="space-y-3">
          {results.map((r) => (
            <div key={r.label} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
              <span className="text-sm text-gray-400">{r.label}</span>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm">{r.value}</span>
                <button
                  onClick={() => navigator.clipboard.writeText(r.value)}
                  className="text-xs text-blue-400 hover:text-blue-300"
                >
                  Copy
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
