'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function CssGenerator() {
  const [borderRadius, setBorderRadius] = useState(8)
  const [boxShadow, setBoxShadow] = useState({ x: 0, y: 4, blur: 12, color: '#000000', opacity: 25 })
  const [gradient, setGradient] = useState({ from: '#3b82f6', to: '#8b5cf6', angle: 135 })
  const [output, setOutput] = useState('')
  const [copied, setCopied] = useState(false)

  const generateBorderRadius = () => {
    return `border-radius: ${borderRadius}px;`
  }

  const generateBoxShadow = () => {
    return `box-shadow: ${boxShadow.x}px ${boxShadow.y}px ${boxShadow.blur}px rgba(0, 0, 0, ${boxShadow.opacity / 100});`
  }

  const generateGradient = () => {
    return `background: linear-gradient(${gradient.angle}deg, ${gradient.from}, ${gradient.to});`
  }

  const generateAll = () => {
    const css = `/* Generated CSS */\n${generateBorderRadius()}\n${generateBoxShadow()}\n${generateGradient()}`
    setOutput(css)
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
      <h1 className="text-3xl font-bold mb-2">🎨 CSS Generator</h1>
      <p className="text-gray-400 mb-8">Generate CSS for border-radius, box-shadow, and gradients visually.</p>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Controls */}
        <div className="space-y-6">
          {/* Border Radius */}
          <div className="p-4 bg-gray-900 rounded-xl">
            <h3 className="text-sm font-medium mb-3">Border Radius</h3>
            <label className="block text-xs text-gray-400 mb-1">Radius: {borderRadius}px</label>
            <input
              type="range"
              min="0"
              max="50"
              value={borderRadius}
              onChange={(e) => setBorderRadius(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Box Shadow */}
          <div className="p-4 bg-gray-900 rounded-xl">
            <h3 className="text-sm font-medium mb-3">Box Shadow</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">X: {boxShadow.x}px</label>
                <input type="range" min="-20" max="20" value={boxShadow.x}
                  onChange={(e) => setBoxShadow({...boxShadow, x: Number(e.target.value)})} className="w-full" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Y: {boxShadow.y}px</label>
                <input type="range" min="-20" max="20" value={boxShadow.y}
                  onChange={(e) => setBoxShadow({...boxShadow, y: Number(e.target.value)})} className="w-full" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Blur: {boxShadow.blur}px</label>
                <input type="range" min="0" max="50" value={boxShadow.blur}
                  onChange={(e) => setBoxShadow({...boxShadow, blur: Number(e.target.value)})} className="w-full" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Opacity: {boxShadow.opacity}%</label>
                <input type="range" min="0" max="100" value={boxShadow.opacity}
                  onChange={(e) => setBoxShadow({...boxShadow, opacity: Number(e.target.value)})} className="w-full" />
              </div>
            </div>
          </div>

          {/* Gradient */}
          <div className="p-4 bg-gray-900 rounded-xl">
            <h3 className="text-sm font-medium mb-3">Gradient</h3>
            <div className="flex gap-3 mb-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">From</label>
                <input type="color" value={gradient.from}
                  onChange={(e) => setGradient({...gradient, from: e.target.value})} className="w-12 h-8 rounded cursor-pointer" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">To</label>
                <input type="color" value={gradient.to}
                  onChange={(e) => setGradient({...gradient, to: e.target.value})} className="w-12 h-8 rounded cursor-pointer" />
              </div>
              <div className="flex-1">
                <label className="block text-xs text-gray-400 mb-1">Angle: {gradient.angle}°</label>
                <input type="range" min="0" max="360" value={gradient.angle}
                  onChange={(e) => setGradient({...gradient, angle: Number(e.target.value)})} className="w-full" />
              </div>
            </div>
          </div>

          <button
            onClick={generateAll}
            className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
          >
            Generate CSS
          </button>
        </div>

        {/* Preview + Output */}
        <div>
          {/* Preview */}
          <div className="mb-6">
            <h3 className="text-sm text-gray-400 mb-3">Preview</h3>
            <div
              className="w-full h-32 flex items-center justify-center text-white font-medium"
              style={{
                borderRadius: `${borderRadius}px`,
                boxShadow: `${boxShadow.x}px ${boxShadow.y}px ${boxShadow.blur}px rgba(0,0,0,${boxShadow.opacity/100})`,
                background: `linear-gradient(${gradient.angle}deg, ${gradient.from}, ${gradient.to})`,
              }}
            >
              Preview Box
            </div>
          </div>

          {/* Output */}
          {output && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm text-gray-400">Generated CSS</h3>
                <button
                  onClick={copyToClipboard}
                  className="text-xs text-blue-400 hover:text-blue-300"
                >
                  {copied ? '✓ Copied' : 'Copy'}
                </button>
              </div>
              <pre className="p-4 bg-gray-900 rounded-xl text-sm text-green-400 font-mono whitespace-pre-wrap">
                {output}
              </pre>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
