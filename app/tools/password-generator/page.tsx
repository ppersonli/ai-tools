'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function PasswordGenerator() {
  const [length, setLength] = useState(16)
  const [uppercase, setUppercase] = useState(true)
  const [lowercase, setLowercase] = useState(true)
  const [numbers, setNumbers] = useState(true)
  const [symbols, setSymbols] = useState(true)
  const [password, setPassword] = useState('')
  const [copied, setCopied] = useState(false)

  const generate = () => {
    let chars = ''
    if (uppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    if (lowercase) chars += 'abcdefghijklmnopqrstuvwxyz'
    if (numbers) chars += '0123456789'
    if (symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?'
    if (!chars) chars = 'abcdefghijklmnopqrstuvwxyz'

    let result = ''
    const array = new Uint32Array(length)
    crypto.getRandomValues(array)
    for (let i = 0; i < length; i++) {
      result += chars[array[i] % chars.length]
    }
    setPassword(result)
    setCopied(false)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const strength = password ? (
    length >= 20 && uppercase && lowercase && numbers && symbols ? { text: 'Very Strong', color: 'text-green-400' } :
    length >= 16 && uppercase && lowercase && numbers ? { text: 'Strong', color: 'text-blue-400' } :
    length >= 12 && uppercase && lowercase ? { text: 'Medium', color: 'text-yellow-400' } :
    { text: 'Weak', color: 'text-red-400' }
  ) : null

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-blue-400 hover:underline mb-8 inline-block">← Back to All Tools</Link>
      <h1 className="text-3xl font-bold mb-2">🔐 Password Generator</h1>
      <p className="text-gray-400 mb-8">Generate strong, random passwords. All generation happens locally.</p>

      {/* Password display */}
      <div className="mb-8">
        <div className="flex items-center gap-4 p-4 bg-gray-900 rounded-xl border border-gray-700">
          <input
            value={password}
            readOnly
            className="flex-1 bg-transparent text-xl font-mono text-green-400 outline-none"
            placeholder="Click Generate"
          />
          <button
            onClick={copyToClipboard}
            disabled={!password}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 disabled:bg-gray-800 rounded-lg text-sm"
          >
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>
        {strength && (
          <p className={`text-sm mt-2 ${strength.color}`}>Strength: {strength.text}</p>
        )}
      </div>

      {/* Options */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Length: {length}</label>
          <input
            type="range"
            min="8"
            max="64"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-600 mt-1">
            <span>8</span>
            <span>64</span>
          </div>
        </div>
        <div className="space-y-3">
          {[
            { label: 'Uppercase (A-Z)', checked: uppercase, onChange: setUppercase },
            { label: 'Lowercase (a-z)', checked: lowercase, onChange: setLowercase },
            { label: 'Numbers (0-9)', checked: numbers, onChange: setNumbers },
            { label: 'Symbols (!@#$...)', checked: symbols, onChange: setSymbols },
          ].map((opt) => (
            <label key={opt.label} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={opt.checked}
                onChange={(e) => opt.onChange(e.target.checked)}
                className="w-4 h-4 rounded"
              />
              <span className="text-sm">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        onClick={generate}
        className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
      >
        Generate Password
      </button>
    </main>
  )
}
