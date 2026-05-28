'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ColorPicker() {
  const [color, setColor] = useState('#3b82f6')
  const [history, setHistory] = useState<string[]>(['#3b82f6'])

  const hex = color
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const hsl = rgbToHsl(r, g, b)

  function rgbToHsl(r: number, g: number, b: number) {
    r /= 255; g /= 255; b /= 255
    const max = Math.max(r, g, b), min = Math.min(r, g, b)
    let h = 0, s = 0, l = (max + min) / 2
    if (max !== min) {
      const d = max - min
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
        case g: h = ((b - r) / d + 2) / 6; break
        case b: h = ((r - g) / d + 4) / 6; break
      }
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) }
  }

  const handleChange = (newColor: string) => {
    setColor(newColor)
    if (!history.includes(newColor)) {
      setHistory(prev => [newColor, ...prev].slice(0, 12))
    }
  }

  const formats = [
    { label: 'HEX', value: hex.toUpperCase() },
    { label: 'RGB', value: `rgb(${r}, ${g}, ${b})` },
    { label: 'HSL', value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` },
    { label: 'RGBA', value: `rgba(${r}, ${g}, ${b}, 1)` },
  ]

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-blue-400 hover:underline mb-8 inline-block">← Back to All Tools</Link>
      <h1 className="text-3xl font-bold mb-2">🎨 Color Picker</h1>
      <p className="text-gray-400 mb-8">Pick colors and get values in HEX, RGB, HSL formats.</p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Picker */}
        <div>
          <div className="mb-6">
            <input
              type="color"
              value={color}
              onChange={(e) => handleChange(e.target.value)}
              className="w-full h-48 rounded-xl cursor-pointer border-0"
            />
          </div>
          <input
            type="text"
            value={color}
            onChange={(e) => /^#[0-9a-f]{6}$/i.test(e.target.value) && handleChange(e.target.value)}
            className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg font-mono text-center text-lg"
          />
        </div>

        {/* Preview + Formats */}
        <div>
          <div
            className="w-full h-32 rounded-xl mb-6 border border-gray-700"
            style={{ backgroundColor: color }}
          />
          <div className="space-y-3">
            {formats.map((f) => (
              <div key={f.label} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                <span className="text-sm text-gray-400">{f.label}</span>
                <button
                  onClick={() => navigator.clipboard.writeText(f.value)}
                  className="font-mono text-sm hover:text-blue-400 transition-colors"
                >
                  {f.value}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* History */}
      {history.length > 1 && (
        <div className="mt-8">
          <h3 className="text-sm text-gray-400 mb-3">Recent Colors</h3>
          <div className="flex gap-2 flex-wrap">
            {history.map((c, i) => (
              <button
                key={i}
                onClick={() => handleChange(c)}
                className="w-10 h-10 rounded-lg border border-gray-700 hover:scale-110 transition-transform"
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>
      )}
    </main>
  )
}
