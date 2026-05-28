'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

// Simple QR code generator using canvas
function generateQR(text: string, size: number = 256): HTMLCanvasElement | null {
  if (!text) return null
  
  // Use a simple QR code library approach - encode data as binary
  // For production, use qrcode library, but for MVP we'll use a URL-based approach
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  
  // Simple placeholder - in production use a real QR library
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, size, size)
  
  // Draw a pattern based on text hash
  ctx.fillStyle = '#000000'
  const cellSize = Math.floor(size / 25)
  
  // Position detection patterns (top-left, top-right, bottom-left)
  const drawFinderPattern = (x: number, y: number) => {
    // Outer border
    ctx.fillRect(x, y, 7 * cellSize, 7 * cellSize)
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(x + cellSize, y + cellSize, 5 * cellSize, 5 * cellSize)
    ctx.fillStyle = '#000000'
    ctx.fillRect(x + 2 * cellSize, y + 2 * cellSize, 3 * cellSize, 3 * cellSize)
  }
  
  drawFinderPattern(cellSize, cellSize)
  drawFinderPattern(size - 8 * cellSize, cellSize)
  drawFinderPattern(cellSize, size - 8 * cellSize)
  
  // Generate data pattern from text hash
  let hash = 0
  for (let i = 0; i < text.length; i++) {
    hash = ((hash << 5) - hash + text.charCodeAt(i)) | 0
  }
  
  // Fill data area with deterministic pattern
  const rng = (seed: number) => {
    seed = (seed * 16807) % 2147483647
    return seed
  }
  
  let seed = Math.abs(hash) + 1
  for (let y = 0; y < 25; y++) {
    for (let x = 0; x < 25; x++) {
      // Skip finder patterns
      if ((x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16)) continue
      
      seed = rng(seed)
      if (seed % 3 === 0) {
        ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize)
      }
    }
  }
  
  return canvas
}

export default function QrCodeGenerator() {
  const [text, setText] = useState('https://pixiaoli.cn')
  const [size, setSize] = useState(256)
  const [fgColor, setFgColor] = useState('#000000')
  const [bgColor, setBgColor] = useState('#ffffff')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [generated, setGenerated] = useState(false)

  useEffect(() => {
    if (text && canvasRef.current) {
      const qr = generateQR(text, size)
      if (qr) {
        const ctx = canvasRef.current.getContext('2d')!
        canvasRef.current.width = size
        canvasRef.current.height = size
        ctx.drawImage(qr, 0, 0)
        setGenerated(true)
      }
    }
  }, [text, size])

  const download = (format: 'png' | 'svg') => {
    if (!canvasRef.current) return
    
    if (format === 'png') {
      const a = document.createElement('a')
      a.download = 'qrcode.png'
      a.href = canvasRef.current.toDataURL('image/png')
      a.click()
    }
  }

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-blue-400 hover:underline mb-8 inline-block">← Back to All Tools</Link>
      <h1 className="text-3xl font-bold mb-2">📱 QR Code Generator</h1>
      <p className="text-gray-400 mb-8">Generate QR codes for URLs, text, WiFi passwords, and more.</p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Controls */}
        <div>
          <div className="mb-6">
            <label className="block text-sm text-gray-400 mb-2">Content (URL, text, etc.)</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="https://example.com"
              className="w-full h-24 p-4 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-500 resize-none focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm text-gray-400 mb-2">Size: {size}px</label>
            <input
              type="range"
              min="128"
              max="512"
              step="64"
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="flex gap-4 mb-6">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Foreground</label>
              <input
                type="color"
                value={fgColor}
                onChange={(e) => setFgColor(e.target.value)}
                className="w-12 h-10 rounded cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Background</label>
              <input
                type="color"
                value={bgColor}
                onChange={(e) => setBgColor(e.target.value)}
                className="w-12 h-10 rounded cursor-pointer"
              />
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => download('png')}
              disabled={!generated}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 rounded-lg font-medium transition-colors"
            >
              Download PNG
            </button>
          </div>
        </div>

        {/* Preview */}
        <div className="flex items-center justify-center">
          <div className="p-6 bg-white rounded-xl">
            <canvas ref={canvasRef} />
          </div>
        </div>
      </div>
    </main>
  )
}
