'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'

export default function WordCounter() {
  const [text, setText] = useState('')

  const stats = useMemo(() => {
    const trimmed = text.trim()
    if (!trimmed) return { words: 0, chars: 0, charsNoSpace: 0, sentences: 0, paragraphs: 0, readingTime: 0, speakingTime: 0 }
    
    const words = trimmed.split(/\s+/).filter(Boolean).length
    const chars = trimmed.length
    const charsNoSpace = trimmed.replace(/\s/g, '').length
    const sentences = trimmed.split(/[.!?]+/).filter(s => s.trim().length > 0).length
    const paragraphs = trimmed.split(/\n\s*\n/).filter(p => p.trim().length > 0).length || (trimmed ? 1 : 0)
    const readingTime = Math.ceil(words / 200) // 200 wpm
    const speakingTime = Math.ceil(words / 130) // 130 wpm speaking

    return { words, chars, charsNoSpace, sentences, paragraphs, readingTime, speakingTime }
  }, [text])

  const statCards = [
    { label: 'Words', value: stats.words, icon: '📝' },
    { label: 'Characters', value: stats.chars, icon: '🔤' },
    { label: 'Characters (no spaces)', value: stats.charsNoSpace, icon: '🔡' },
    { label: 'Sentences', value: stats.sentences, icon: '📏' },
    { label: 'Paragraphs', value: stats.paragraphs, icon: '📑' },
    { label: 'Reading Time', value: `${stats.readingTime} min`, icon: '📖' },
    { label: 'Speaking Time', value: `${stats.speakingTime} min`, icon: '🗣️' },
  ]

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-blue-400 hover:underline mb-8 inline-block">← Back to All Tools</Link>
      <h1 className="text-3xl font-bold mb-2">🔢 Word Counter</h1>
      <p className="text-gray-400 mb-8">Count words, characters, sentences, and more. Analyze text readability.</p>

      {/* Text input */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste or type your text here..."
        className="w-full h-48 p-4 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 resize-none focus:border-blue-500 focus:outline-none mb-8"
      />

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <div key={stat.label} className="p-4 bg-gray-900 rounded-xl border border-gray-800">
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="text-sm text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>
    </main>
  )
}
