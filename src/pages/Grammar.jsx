import { useState } from 'react'
import { ruundData } from '../data/ruundData'
import { motion } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'

export default function Grammar() {
  const [expandedId, setExpandedId] = useState(0)
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')

  const grammar = ruundData.grammar
  const filtered = selectedDifficulty === 'all' 
    ? grammar 
    : grammar.filter(g => g.difficulty === selectedDifficulty)

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-serif font-bold mb-4 gradient-text">
            Ruund Grammar
          </h1>
          <p className="text-xl text-gray-600">
            Master verb conjugations, sentence structures, and language patterns
          </p>
        </motion.div>

        {/* Difficulty Filter */}
        <div className="mb-12 flex gap-4 justify-center flex-wrap">
          {['all', 'Beginner', 'Intermediate', 'Advanced'].map((level) => (
            <button
              key={level}
              onClick={() => setSelectedDifficulty(level)}
              className={`px-6 py-2 rounded-lg font-semibold transition capitalize ${
                selectedDifficulty === level
                  ? 'bg-gradient-to-r from-primary-600 to-accent-500 text-white'
                  : 'bg-white border-2 border-primary-200 text-primary-600 hover:border-primary-400'
              }`}
            >
              {level}
            </button>
          ))}
        </div>

        {/* Grammar Topics */}
        <div className="space-y-6">
          {filtered.map((topic, index) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg border-2 border-primary-100 overflow-hidden"
            >
              {/* Header */}
              <button
                onClick={() => setExpandedId(expandedId === topic.id ? null : topic.id)}
                className="w-full p-6 flex items-center justify-between hover:bg-primary-50 transition"
              >
                <div className="text-left">
                  <h3 className="text-2xl font-serif font-bold text-primary-600 mb-2">
                    {topic.topic}
                  </h3>
                  <p className="text-gray-600">
                    {topic.description}
                  </p>
                </div>
                <div className="ml-4">
                  {expandedId === topic.id ? (
                    <ChevronUp className="w-6 h-6 text-primary-600" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-primary-600" />
                  )}
                </div>
              </button>

              {/* Content */}
              {expandedId === topic.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t-2 border-primary-100 p-6 bg-gradient-to-b from-primary-50 to-white"
                >
                  {/* Rules */}
                  <div className="space-y-6">
                    {topic.rules && topic.rules.map((rule, ruleIndex) => (
                      <div key={ruleIndex} className="bg-white p-4 rounded-lg border-l-4 border-accent-500">
                        <h4 className="font-serif font-bold text-primary-600 mb-2">
                          {rule.person || rule.pattern}
                        </h4>
                        <div className="space-y-2">
                          <div className="bg-primary-50 p-3 rounded">
                            <p className="text-sm text-gray-500 font-semibold uppercase">Ruund</p>
                            <p className="text-lg font-semibold text-primary-600">
                              {rule.example}
                            </p>
                          </div>
                          <div className="bg-accent-50 p-3 rounded">
                            <p className="text-sm text-gray-500 font-semibold uppercase">English</p>
                            <p className="text-lg text-gray-800">
                              {rule.translation}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Patterns */}
                  {topic.patterns && (
                    <div className="mt-6 space-y-4">
                      <h4 className="font-serif font-bold text-primary-600 text-lg">
                        Common Patterns
                      </h4>
                      {topic.patterns.map((pattern, patternIndex) => (
                        <div key={patternIndex} className="bg-accent-50 p-4 rounded-lg">
                          <p className="text-sm text-gray-600 font-semibold mb-2">
                            Pattern: {pattern.pattern}
                          </p>
                          <div className="bg-white p-3 rounded mb-2">
                            <p className="text-primary-600 font-semibold">
                              {pattern.example}
                            </p>
                          </div>
                          <p className="text-gray-700">
                            Translation: {pattern.translation}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Difficulty Badge */}
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <span className={`inline-block px-4 py-2 rounded-full font-semibold text-sm ${
                      topic.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                      topic.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {topic.difficulty} Level
                    </span>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">
              No grammar topics found for this difficulty level.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
