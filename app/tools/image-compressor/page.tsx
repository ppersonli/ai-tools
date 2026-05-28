'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'

export default function ImageCompressor() {
  const [files, setFiles] = useState<File[]>([])
  const [compressed, setCompressed] = useState<{ name: string; original: number; compressed: number; url: string }[]>([])
  const [quality, setQuality] = useState(80)
  const [loading, setLoading] = useState(false)

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const imageFiles = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'))
    setFiles(prev => [...prev, ...imageFiles])
  }, [])

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(prev => [...prev, ...Array.from(e.target.files!)])
    }
  }

  const compressImages = async () => {
    setLoading(true)
    const results: typeof compressed = []

    for (const file of files) {
      const img = new Image()
      const url = URL.createObjectURL(file)
      img.src = url

      await new Promise((resolve) => { img.onload = resolve })

      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')!
      ctx.drawImage(img, 0, 0)

      const blob = await new Promise<Blob>((resolve) => {
        canvas.toBlob((b) => resolve(b!), 'image/jpeg', quality / 100)
      })

      results.push({
        name: file.name,
        original: file.size,
        compressed: blob.size,
        url: URL.createObjectURL(blob),
      })

      URL.revokeObjectURL(url)
    }

    setCompressed(results)
    setLoading(false)
  }

  const downloadAll = () => {
    compressed.forEach((item) => {
      const a = document.createElement('a')
      a.href = item.url
      a.download = `compressed_${item.name.replace(/\.[^.]+$/, '.jpg')}`
      a.click()
    })
  }

  return (
    <main className="min-h-screen max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-blue-400 hover:underline mb-8 inline-block">← Back to All Tools</Link>
      <h1 className="text-3xl font-bold mb-2">🖼️ Image Compressor</h1>
      <p className="text-gray-400 mb-8">Compress images directly in your browser. No upload to servers.</p>

      {/* Quality slider */}
      <div className="mb-6">
        <label className="block text-sm text-gray-400 mb-2">
          Quality: {quality}%
        </label>
        <input
          type="range"
          min="10"
          max="100"
          value={quality}
          onChange={(e) => setQuality(Number(e.target.value))}
          className="w-full max-w-md"
        />
      </div>

      {/* Drop zone */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        className="border-2 border-dashed border-gray-700 rounded-xl p-12 text-center hover:border-blue-500/50 transition-colors cursor-pointer mb-8"
      >
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileInput}
          className="hidden"
          id="file-input"
        />
        <label htmlFor="file-input" className="cursor-pointer">
          <p className="text-lg text-gray-400">Drop images here or click to select</p>
          <p className="text-sm text-gray-600 mt-2">PNG, JPG, WebP supported</p>
        </label>
      </div>

      {/* File list */}
      {files.length > 0 && (
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-3">{files.length} file(s) selected</h3>
          <div className="space-y-2">
            {files.map((f, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg">
                <span className="text-sm">{f.name}</span>
                <span className="text-sm text-gray-400">{(f.size / 1024).toFixed(1)} KB</span>
              </div>
            ))}
          </div>
          <button
            onClick={compressImages}
            disabled={loading}
            className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 rounded-lg font-medium transition-colors"
          >
            {loading ? 'Compressing...' : 'Compress Images'}
          </button>
        </div>
      )}

      {/* Results */}
      {compressed.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold">Results</h3>
            <button onClick={downloadAll} className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm">
              Download All
            </button>
          </div>
          {compressed.map((item, i) => {
            const savings = ((1 - item.compressed / item.original) * 100).toFixed(1)
            return (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-900 rounded-lg mb-2">
                <span className="text-sm">{item.name}</span>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-gray-400">{(item.original / 1024).toFixed(1)} KB</span>
                  <span className="text-green-400">→</span>
                  <span className="text-sm text-green-400">{(item.compressed / 1024).toFixed(1)} KB</span>
                  <span className="text-xs px-2 py-1 rounded bg-green-500/20 text-green-400">-{savings}%</span>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </main>
  )
}
