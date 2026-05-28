import Link from 'next/link'

const tools = [
  {
    name: 'Image Compressor',
    description: 'Compress images by up to 90% without quality loss. Supports PNG, JPG, WebP.',
    icon: '🖼️',
    href: '/tools/image-compressor',
    category: 'Image',
    popular: true,
  },
  {
    name: 'Background Remover',
    description: 'Remove image backgrounds instantly with AI. Perfect for product photos and portraits.',
    icon: '✂️',
    href: '/tools/background-remover',
    category: 'Image',
    popular: true,
  },
  {
    name: 'Image to WebP',
    description: 'Convert PNG and JPG images to WebP format for faster loading websites.',
    icon: '🔄',
    href: '/tools/image-to-webp',
    category: 'Image',
    popular: false,
  },
  {
    name: 'PDF to Text',
    description: 'Extract text from PDF documents instantly. OCR powered for scanned documents.',
    icon: '📄',
    href: '/tools/pdf-to-text',
    category: 'PDF',
    popular: true,
  },
  {
    name: 'Text to Speech',
    description: 'Convert text to natural-sounding speech. Multiple languages and voices available.',
    icon: '🔊',
    href: '/tools/text-to-speech',
    category: 'Text',
    popular: true,
  },
  {
    name: 'Word Counter',
    description: 'Count words, characters, sentences, and paragraphs. Analyze text readability.',
    icon: '🔢',
    href: '/tools/word-counter',
    category: 'Text',
    popular: false,
  },
  {
    name: 'Color Palette Generator',
    description: 'Generate beautiful color palettes from any image or color. Export as CSS, Tailwind, or JSON.',
    icon: '🎨',
    href: '/tools/color-palette',
    category: 'Design',
    popular: false,
  },
  {
    name: 'JSON Formatter',
    description: 'Format, validate, and minify JSON data. Copy-paste or upload files.',
    icon: '📋',
    href: '/tools/json-formatter',
    category: 'Developer',
    popular: false,
  },
  {
    name: 'QR Code Generator',
    description: 'Generate QR codes for URLs, text, WiFi passwords, and more. Download as PNG or SVG.',
    icon: '📱',
    href: '/tools/qr-code',
    category: 'Utility',
    popular: true,
  },
  {
    name: 'Markdown Preview',
    description: 'Live Markdown editor with real-time preview. Export as HTML or PDF.',
    icon: '📝',
    href: '/tools/markdown-preview',
    category: 'Text',
    popular: false,
  },
  {
    name: 'Password Generator',
    description: 'Generate strong random passwords with customizable options.',
    icon: '🔐',
    href: '/tools/password-generator',
    category: 'Utility',
    popular: true,
  },
  {
    name: 'Base64 Encoder',
    description: 'Encode and decode Base64 strings. Supports Unicode text.',
    icon: '🔄',
    href: '/tools/base64',
    category: 'Developer',
    popular: false,
  },
  {
    name: 'Color Picker',
    description: 'Pick colors and get HEX, RGB, HSL values. Copy with one click.',
    icon: '🎨',
    href: '/tools/color-picker',
    category: 'Design',
    popular: false,
  },
  {
    name: 'Lorem Ipsum Generator',
    description: 'Generate placeholder text for designs and mockups. Customizable length.',
    icon: '📝',
    href: '/tools/lorem-ipsum',
    category: 'Text',
    popular: false,
  },
  {
    name: 'URL Encoder / Decoder',
    description: 'Encode special characters in URLs or decode encoded URLs.',
    icon: '🔗',
    href: '/tools/url-encoder',
    category: 'Developer',
    popular: false,
  },
  {
    name: 'Timestamp Converter',
    description: 'Convert between Unix timestamps and human-readable dates.',
    icon: '⏰',
    href: '/tools/timestamp-converter',
    category: 'Developer',
    popular: false,
  },
  {
    name: 'Regex Tester',
    description: 'Test regular expressions with real-time matching and highlighting.',
    icon: '🔍',
    href: '/tools/regex-tester',
    category: 'Developer',
    popular: false,
  },
  {
    name: 'CSS Generator',
    description: 'Generate CSS for border-radius, box-shadow, and gradients visually.',
    icon: '🎨',
    href: '/tools/css-generator',
    category: 'Developer',
    popular: false,
  },
  {
    name: 'Hash Generator',
    description: 'Generate SHA-1, SHA-256, SHA-384, SHA-512 hashes from text.',
    icon: '🔐',
    href: '/tools/hash-generator',
    category: 'Developer',
    popular: false,
  },
  {
    name: 'Markdown to HTML',
    description: 'Convert Markdown to clean HTML with live preview.',
    icon: '📝',
    href: '/tools/markdown-to-html',
    category: 'Text',
    popular: false,
  },
  {
    name: 'CSV to JSON',
    description: 'Convert CSV data to JSON format instantly.',
    icon: '📊',
    href: '/tools/csv-to-json',
    category: 'Developer',
    popular: false,
  },
  {
    name: 'SVG to PNG',
    description: 'Convert SVG images to PNG format with customizable size.',
    icon: '🖼️',
    href: '/tools/svg-to-png',
    category: 'Image',
    popular: false,
  },
]

const categories = ['All', 'Image', 'PDF', 'Text', 'Design', 'Developer', 'Utility']

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="text-center py-20 px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Free AI-Powered Tools
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Simple, fast, and free online tools. No signup required. 
          Everything runs in your browser — your data stays private.
        </p>
      </section>

      {/* Tools Grid */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              className="px-4 py-2 rounded-full text-sm font-medium bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white transition-colors"
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link
              key={tool.name}
              href={tool.href}
              className="block p-6 bg-gray-900 rounded-xl border border-gray-800 hover:border-blue-500/50 hover:bg-gray-800 transition-all group"
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl">{tool.icon}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                      {tool.name}
                    </h3>
                    {tool.popular && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-400 mt-1">{tool.description}</p>
                  <span className="inline-block mt-3 text-xs px-2 py-1 rounded bg-gray-800 text-gray-500">
                    {tool.category}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500 text-sm">
        <p>© 2026 Pixiaoli Tools. Free forever. No ads tracking.</p>
        <p className="mt-2">
          <Link href="https://pixiaoli.cn" className="text-blue-400 hover:underline">
            Visit Pixiaoli.cn
          </Link>
        </p>
      </footer>
    </main>
  )
}
