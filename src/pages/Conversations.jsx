import { useState } from 'react'
import { ruundData } from '../data/ruundData'
import { motion } from 'framer-motion'
import { Volume2, MessageCircle } from 'lucide-react'

export default function Conversations() {
  const [selectedConv, setSelectedConv] = useState(0)
  const [showTranslation, setShowTranslation] = useState({})
  const [language, setLanguage] = useState('english')

  const conversations = ruundData.conversations
  const current = conversations[selectedConv]

  const handleSpeak = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'fr-FR'
      window.speechSynthesis.speak(utterance)
    }
  }

  const toggleTranslation = (index) => {
    setShowTranslation(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-serif font-bold mb-4 gradient-text">
            Real Conversations
          </h1>
          <p className="text-xl text-gray-600">
            Learn Ruund through authentic dialogue examples
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Conversation List */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-serif font-bold mb-6 text-primary-600">
              Conversations
            </h2>
            <div className="space-y-3">
              {conversations.map((conv, index) => (
                <motion.button
                  key={conv.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedConv(index)}
                  className={`w-full text-left p-4 rounded-lg transition border-2 ${
                    selectedConv === index
                      ? 'bg-gradient-to-r from-primary-600 to-accent-500 text-white border-primary-600'
                      : 'bg-white border-primary-200 text-gray-700 hover:border-primary-400'
                  }`}
                >
                  <p className="font-semibold">{conv.title}</p>
                  <p className={`text-sm ${selectedConv === index ? 'opacity-90' : 'text-gray-500'}`}>
                    {conv.difficulty}
                  </p>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Conversation Display */}
          <div className="lg:col-span-3">
            {current && (
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-lg border-2 border-primary-100 p-8"
              >
                {/* Title & Context */}
                <div className="mb-8">
                  <h2 className="text-3xl font-serif font-bold text-primary-600 mb-2">
                    {current.title}
                  </h2>
                  <p className="text-gray-600 mb-4">
                    {current.context}
                  </p>
                  <div className="flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      current.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                      current.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {current.difficulty}
                    </span>
                  </div>
                </div>

                {/* Language Toggle */}
                <div className="flex gap-4 mb-8 pb-8 border-b-2 border-gray-200">
                  <button
                    onClick={() => setLanguage('english')}
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      language === 'english'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => setLanguage('french')}
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      language === 'french'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Français
                  </button>
                </div>

                {/* Dialogue */}
                <div className="space-y-6">
                  {current.dialogue.map((line, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-gradient-to-r from-primary-50 to-accent-50 p-6 rounded-lg border-l-4 border-primary-600"
                    >
                      {/* Speaker */}
                      <div className="flex items-center gap-2 mb-3">
                        <MessageCircle className="w-5 h-5 text-primary-600" />
                        <p className="font-serif font-bold text-primary-600 text-lg">
                          {line.speaker}
                        </p>
                      </div>

                      {/* Ruund Text */}
                      <div className="mb-4 p-4 bg-white rounded border-l-4 border-primary-600">
                        <p className="text-sm text-gray-500 font-semibold uppercase mb-2">
                          Ruund
                        </p>
                        <div className="flex items-start justify-between gap-4">
                          <p className="text-lg font-semibold text-primary-600 flex-1">
                            {line.ruund}
                          </p>
                          <button
                            onClick={() => handleSpeak(line.ruund)}
                            className="flex-shrink-0 p-2 hover:bg-primary-100 rounded-lg transition"
                            title="Pronounce"
                          >
                            <Volume2 className="w-5 h-5 text-primary-600" />
                          </button>
                        </div>
                      </div>

                      {/* Translation */}
                      <div className="p-4 bg-white rounded border-l-4 border-accent-500">
                        <p className="text-sm text-gray-500 font-semibold uppercase mb-2">
                          {language === 'english' ? 'English' : 'Français'}
                        </p>
                        <p className="text-gray-800">
                          {language === 'english' ? line.english : line.french}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Practice Tip */}
                <div className="mt-8 pt-8 border-t-2 border-gray-200">
                  <div className="accent-box">
                    <p className="font-semibold text-primary-600 mb-2">💡 Practice Tip:</p>
                    <p className="text-gray-700">
                      Try reading each line aloud multiple times. Focus on pronunciation and natural flow. 
                      Click the speaker icon to hear how native speakers would pronounce each phrase.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
