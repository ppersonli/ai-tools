'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'

const VOICES = [
  { name: 'English (US)', lang: 'en-US', voices: ['Google US English', 'Samantha', 'Alex'] },
  { name: 'English (UK)', lang: 'en-GB', voices: ['Google UK English', 'Daniel'] },
  { name: 'Chinese', lang: 'zh-CN', voices: ['Google 普通话', 'Ting-Ting'] },
  { name: 'Japanese', lang: 'ja-JP', voices: ['Google 日本語', 'Kyoko'] },
  { name: 'Spanish', lang: 'es-ES', voices: ['Google español', 'Monica'] },
  { name: 'French', lang: 'fr-FR', voices: ['Google français', 'Thomas'] },
  { name: 'German', lang: 'de-DE', voices: ['Google Deutsch', 'Anna'] },
  { name: 'Korean', lang: 'ko-KR', voices: ['Google 한국어', 'Yuna'] },
]

export default function TextToSpeech() {
  const [text, setText] = useState('')
  const [selectedLang, setSelectedLang] = useState('en-US')
  const [rate, setRate] = useState(1)
  const [pitch, setPitch] = useState(1)
  const [speaking, setSpeaking] = useState(false)
  const [charCount, setCharCount] = useState(0)

  const handleTextChange = (value: string) => {
    setText(value)
    setCharCount(value.length)
  }

  const speak = () => {
    if (!text.trim()) return
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = selectedLang
    utterance.rate = rate
    utterance.pitch = pitch
    
    utterance.onstart = () => setSpeaking(true)
    utterance.onend = () => setSpeaking(false)
    
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }

  const stop = () => {
    window.speechSynthesis.cancel()
    setSpeaking(false)
  }

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-blue-400 hover:underline mb-8 inline-block">← Back to All Tools</Link>
      <h1 className="text-3xl font-bold mb-2">🔊 Text to Speech</h1>
      <p className="text-gray-400 mb-8">Convert text to natural speech. Works entirely in your browser.</p>

      {/* Text input */}
      <textarea
        value={text}
        onChange={(e) => handleTextChange(e.target.value)}
        placeholder="Type or paste your text here..."
        className="w-full h-48 p-4 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 resize-none focus:border-blue-500 focus:outline-none mb-4"
      />
      <div className="flex items-center justify-between mb-6">
        <span className="text-sm text-gray-500">{charCount} characters</span>
        <button
          onClick={() => setText('')}
          className="text-sm text-gray-500 hover:text-white"
        >
          Clear
        </button>
      </div>

      {/* Controls */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Language</label>
          <select
            value={selectedLang}
            onChange={(e) => setSelectedLang(e.target.value)}
            className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg text-white"
          >
            {VOICES.map((v) => (
              <option key={v.lang} value={v.lang}>{v.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-2">Speed: {rate.toFixed(1)}x</label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-2">Pitch: {pitch.toFixed(1)}</label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={pitch}
            onChange={(e) => setPitch(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      {/* Play controls */}
      <div className="flex gap-4">
        <button
          onClick={speaking ? stop : speak}
          disabled={!text.trim()}
          className={`px-8 py-3 rounded-lg font-medium transition-colors ${
            speaking
              ? 'bg-red-600 hover:bg-red-700'
              : 'bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700'
          }`}
        >
          {speaking ? '⏹ Stop' : '▶️ Play'}
        </button>
      </div>
    </main>
  )
}
