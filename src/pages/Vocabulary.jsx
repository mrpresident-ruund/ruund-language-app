import { useState } from 'react'
import { ruundData } from '../data/ruundData'
import { motion } from 'framer-motion'
import { Volume2, Copy, Check } from 'lucide-react'

export default function Vocabulary() {
  const [selectedCategory, setSelectedCategory] = useState('greetings')
  const [copiedIndex, setCopiedIndex] = useState(null)
  const [language, setLanguage] = useState('english')

  const categories = Object.keys(ruundData.vocabulary)
  const words = ruundData.vocabulary[selectedCategory] || []

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  const handleSpeak = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'fr-FR'
      window.speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-serif font-bold mb-4 gradient-text">
            Ruund Vocabulary
          </h1>
          <p className="text-xl text-gray-600">
            Learn essential Ruund words organized by category
          </p>
        </motion.div>

        {/* Category Selector */}
        <div className="mb-12">
          <h2 className="text-2xl font-serif font-bold mb-6 text-primary-600">
            Choose a Category
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`py-3 px-4 rounded-lg font-semibold transition capitalize ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-primary-600 to-accent-500 text-white shadow-lg'
                    : 'bg-white border-2 border-primary-200 text-primary-600 hover:border-primary-400'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Language Toggle */}
        <div className="flex gap-4 mb-8 justify-center">
          <button
            onClick={() => setLanguage('english')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              language === 'english'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLanguage('french')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              language === 'french'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Français
          </button>
        </div>

        {/* Vocabulary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {words.map((word, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="card-hover bg-white p-6 rounded-lg border-2 border-primary-100 hover:border-primary-300"
            >
              {/* Ruund Word */}
              <div className="mb-4">
                <p className="text-sm text-gray-500 font-semibold uppercase">Ruund</p>
                <p className="text-2xl font-serif font-bold text-primary-600">
                  {word.ruund}
                </p>
              </div>

              {/* Translation */}
              <div className="mb-4 p-4 bg-primary-50 rounded-lg">
                <p className="text-sm text-gray-500 font-semibold uppercase">
                  {language === 'english' ? 'English' : 'Français'}
                </p>
                <p className="text-lg font-semibold text-gray-800">
                  {language === 'english' ? word.english : word.french}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleSpeak(word.ruund)}
                  className="flex-1 flex items-center justify-center gap-2 bg-accent-100 hover:bg-accent-200 text-accent-700 font-semibold py-2 px-3 rounded-lg transition"
                  title="Pronounce"
                >
                  <Volume2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Speak</span>
                </button>
                <button
                  onClick={() => handleCopy(word.ruund, index)}
                  className="flex-1 flex items-center justify-center gap-2 bg-primary-100 hover:bg-primary-200 text-primary-700 font-semibold py-2 px-3 rounded-lg transition"
                  title="Copy"
                >
                  {copiedIndex === index ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span className="hidden sm:inline">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span className="hidden sm:inline">Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Category Tag */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <span className="inline-block bg-gray-100 text-gray-700 text-xs font-semibold px-3 py-1 rounded-full capitalize">
                  {word.category || selectedCategory}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {words.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">
              No words found in this category. Please select another one.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
