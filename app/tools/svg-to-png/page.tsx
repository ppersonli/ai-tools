'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'

export default function SvgToPng() {
  const [svgInput, setSvgInput] = useState(`<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="40" fill="#3b82f6" />
  <text x="50" y="55" text-anchor="middle" fill="white" font-size="14">SVG</text>
</svg>`)
  const [previewUrl, setPreviewUrl] = useState('')
  const [size, setSize] = useState(512)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const preview = () => {
    const blob = new Blob([svgInput], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    setPreviewUrl(url)
  }

  const convert = () => {
    const img = new Image()
    const blob = new Blob([svgInput], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext('2d')!
      ctx.fillStyle = 'white'
      ctx.fillRect(0, 0, size, size)
      ctx.drawImage(img, 0, 0, size, size)
      
      const a = document.createElement('a')
      a.download = 'image.png'
      a.href = canvas.toDataURL('image/png')
      a.click()
      URL.revokeObjectURL(url)
    }
    img.src = url
  }

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-blue-400 hover:underline mb-8 inline-block">← Back to All Tools</Link>
      <h1 className="text-3xl font-bold mb-2">🖼️ SVG to PNG</h1>
      <p className="text-gray-400 mb-8">Convert SVG images to PNG format with customizable size.</p>

      <div className="mb-6">
        <label className="block text-sm text-gray-400 mb-2">SVG Code</label>
        <textarea
          value={svgInput}
          onChange={(e) => setSvgInput(e.target.value)}
          className="w-full h-48 p-4 bg-gray-900 border border-gray-700 rounded-xl font-mono text-sm resize-none focus:border-blue-500 focus:outline-none"
          spellCheck={false}
        />
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div>
          <label className="block text-sm text-gray-400 mb-2">Output Size: {size}px</label>
          <input
            type="range"
            min="64"
            max="2048"
            step="64"
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="w-48"
          />
        </div>
        <button onClick={preview} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm">
          Preview
        </button>
        <button onClick={convert} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium">
          Download PNG
        </button>
      </div>

      {previewUrl && (
        <div className="p-6 bg-white rounded-xl flex items-center justify-center">
          <img src={previewUrl} alt="Preview" className="max-w-full max-h-64" />
        </div>
      )}
    </main>
  )
}
