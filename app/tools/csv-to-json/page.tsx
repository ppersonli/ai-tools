'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function CsvToJson() {
  const [csv, setCsv] = useState(`name,age,email
John,30,john@example.com
Jane,25,jane@example.com
Bob,35,bob@example.com`)
  const [json, setJson] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const convert = () => {
    try {
      const lines = csv.trim().split('\n')
      if (lines.length < 2) throw new Error('Need at least a header row and one data row')
      
      const headers = lines[0].split(',').map(h => h.trim())
      const result = []
      
      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map(v => v.trim())
        const obj: Record<string, string> = {}
        headers.forEach((h, j) => {
          obj[h] = values[j] || ''
        })
        result.push(obj)
      }
      
      setJson(JSON.stringify(result, null, 2))
      setError('')
      setCopied(false)
    } catch (e: any) {
      setError(e.message)
      setJson('')
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(json)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-blue-400 hover:underline mb-8 inline-block">← Back to All Tools</Link>
      <h1 className="text-3xl font-bold mb-2">📊 CSV to JSON</h1>
      <p className="text-gray-400 mb-8">Convert CSV data to JSON format instantly.</p>

      <div className="flex gap-4 mb-6">
        <button
          onClick={convert}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
        >
          Convert
        </button>
        {json && (
          <button
            onClick={copyToClipboard}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-medium transition-colors"
          >
            {copied ? '✓ Copied' : 'Copy JSON'}
          </button>
        )}
      </div>

      {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-400 mb-2">CSV Input</label>
          <textarea
            value={csv}
            onChange={(e) => setCsv(e.target.value)}
            className="w-full h-96 p-4 bg-gray-900 border border-gray-700 rounded-xl font-mono text-sm resize-none focus:border-blue-500 focus:outline-none"
            spellCheck={false}
          />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-2">JSON Output</label>
          <textarea
            value={json}
            readOnly
            className="w-full h-96 p-4 bg-gray-900 border border-gray-700 rounded-xl font-mono text-sm text-blue-400 resize-none"
          />
        </div>
      </div>
    </main>
  )
}
