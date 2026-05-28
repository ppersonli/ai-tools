'use client'

import { useState } from 'react'
import Link from 'next/link'

const PANGRAMS = [
  "The quick brown fox jumps over the lazy dog",
  "Pack my box with five dozen liquor jugs",
  "How vexingly quick daft zebras jump",
  "The five boxing wizards jump quickly",
  "Sphinx of black quartz, judge my vow",
]

const LOREM_WORDS = [
  "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit",
  "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore",
  "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud",
  "exercitation", "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo",
  "consequat", "duis", "aute", "irure", "in", "reprehenderit", "voluptate",
  "velit", "esse", "cillum", "fugiat", "nulla", "pariatur", "excepteur", "sint",
  "occaecat", "cupidatat", "non", "proident", "sunt", "culpa", "qui", "officia",
  "deserunt", "mollit", "anim", "id", "est", "laborum", "perspiciatis", "unde",
  "omnis", "iste", "natus", "error", "voluptatem", "accusantium", "doloremque",
  "laudantium", "totam", "rem", "aperiam", "eaque", "ipsa", "quae", "ab", "illo",
  "inventore", "veritatis", "quasi", "architecto", "beatae", "vitae", "dicta",
]

function generateLoremParagraph(wordCount: number): string {
  const words: string[] = []
  for (let i = 0; i < wordCount; i++) {
    words.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)])
  }
  // Capitalize first word
  words[0] = words[0][0].toUpperCase() + words[0].slice(1)
  // Add period every ~8-15 words
  let result = ''
  let sentenceLen = 0
  for (const word of words) {
    result += word + ' '
    sentenceLen++
    if (sentenceLen >= 8 + Math.floor(Math.random() * 8)) {
      result = result.trim() + '. '
      sentenceLen = 0
    }
  }
  return result.trim()
}

export default function LoremIpsum() {
  const [paragraphs, setParagraphs] = useState(3)
  const [wordsPerParagraph, setWordsPerParagraph] = useState(50)
  const [output, setOutput] = useState('')
  const [copied, setCopied] = useState(false)

  const generate = () => {
    const result = Array.from({ length: paragraphs }, () => 
      generateLoremParagraph(wordsPerParagraph)
    ).join('\n\n')
    setOutput(result)
    setCopied(false)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-blue-400 hover:underline mb-8 inline-block">← Back to All Tools</Link>
      <h1 className="text-3xl font-bold mb-2">📝 Lorem Ipsum Generator</h1>
      <p className="text-gray-400 mb-8">Generate placeholder text for your designs and mockups.</p>

      {/* Controls */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Paragraphs: {paragraphs}</label>
          <input
            type="range"
            min="1"
            max="20"
            value={paragraphs}
            onChange={(e) => setParagraphs(Number(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-2">Words per paragraph: {wordsPerParagraph}</label>
          <input
            type="range"
            min="10"
            max="100"
            value={wordsPerParagraph}
            onChange={(e) => setWordsPerParagraph(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <button
          onClick={generate}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
        >
          Generate
        </button>
        {output && (
          <button
            onClick={copyToClipboard}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-medium transition-colors"
          >
            {copied ? '✓ Copied' : 'Copy All'}
          </button>
        )}
      </div>

      {/* Output */}
      {output && (
        <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
          <pre className="whitespace-pre-wrap text-sm text-gray-300 font-serif leading-relaxed">
            {output}
          </pre>
        </div>
      )}
    </main>
  )
}
