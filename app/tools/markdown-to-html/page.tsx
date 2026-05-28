'use client'

import { useState } from 'react'
import Link from 'next/link'

function markdownToHtml(md: string): string {
  let html = md
    // Headers
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    // Bold and italic
    .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    // Code
    .replace(/`(.+?)`/g, '<code>$1</code>')
    // Links
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    // Images
    .replace(/!\[(.+?)\]\((.+?)\)/g, '<img src="$2" alt="$1" />')
    // Unordered lists
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    // Horizontal rule
    .replace(/^---$/gm, '<hr />')
    // Line breaks
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br />')

  // Wrap list items
  html = html.replace(/(<li>[\s\S]*?<\/li>)/g, '<ul>$1</ul>')

  return `<p>${html}</p>`
}

export default function MarkdownToHtml() {
  const [input, setInput] = useState(`# Hello World

This is **bold** and *italic* text.

## Features
- Item 1
- Item 2
- Item 3

Here's a [link](https://example.com) and some \`inline code\`.

---

End of document.`)
  const [output, setOutput] = useState('')
  const [copied, setCopied] = useState(false)

  const convert = () => {
    setOutput(markdownToHtml(input))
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
      <h1 className="text-3xl font-bold mb-2">📝 Markdown to HTML</h1>
      <p className="text-gray-400 mb-8">Convert Markdown to clean HTML. Supports headers, bold, italic, links, and lists.</p>

      <div className="flex gap-4 mb-6">
        <button
          onClick={convert}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
        >
          Convert
        </button>
        {output && (
          <button
            onClick={copyToClipboard}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-medium transition-colors"
          >
            {copied ? '✓ Copied' : 'Copy HTML'}
          </button>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Markdown</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-96 p-4 bg-gray-900 border border-gray-700 rounded-xl font-mono text-sm resize-none focus:border-blue-500 focus:outline-none"
            spellCheck={false}
          />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-2">HTML Output</label>
          <textarea
            value={output}
            readOnly
            className="w-full h-96 p-4 bg-gray-900 border border-gray-700 rounded-xl font-mono text-sm text-blue-400 resize-none"
          />
        </div>
      </div>

      {output && (
        <div className="mt-6">
          <label className="block text-sm text-gray-400 mb-2">Preview</label>
          <div
            className="p-6 bg-white rounded-xl text-black"
            dangerouslySetInnerHTML={{ __html: output }}
          />
        </div>
      )}
    </main>
  )
}
