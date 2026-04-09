import { useState, useEffect } from 'react'
import { ruundData } from '../data/ruundData'
import { motion } from 'framer-motion'
import { CheckCircle, XCircle, RotateCcw, Volume2 } from 'lucide-react'

export default function Practice() {
  const [quizType, setQuizType] = useState('vocabulary')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [questions, setQuestions] = useState([])
  const [showResults, setShowResults] = useState(false)

  // Generate quiz questions
  useEffect(() => {
    generateQuestions(quizType)
  }, [quizType])

  const generateQuestions = (type) => {
    let newQuestions = []

    if (type === 'vocabulary') {
      const allWords = [
        ...ruundData.vocabulary.greetings,
        ...ruundData.vocabulary.water,
        ...ruundData.vocabulary.food,
      ]

      newQuestions = allWords.slice(0, 10).map(word => {
        const wrongAnswers = allWords
          .filter(w => w.english !== word.english)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)

        const options = [word.english, ...wrongAnswers.map(w => w.english)].sort(() => Math.random() - 0.5)

        return {
          question: word.ruund,
          correct: word.english,
          options,
          type: 'vocabulary'
        }
      })
    } else if (type === 'numbers') {
      newQuestions = ruundData.vocabulary.numbers.slice(0, 10).map(num => {
        const wrongAnswers = ruundData.vocabulary.numbers
          .filter(n => n.number !== num.number)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)

        const options = [num.english, ...wrongAnswers.map(n => n.english)].sort(() => Math.random() - 0.5)

        return {
          question: num.ruund,
          correct: num.english,
          options,
          type: 'numbers'
        }
      })
    } else if (type === 'matching') {
      newQuestions = ruundData.vocabulary.verbs.slice(0, 5).map(verb => {
        const wrongAnswers = ruundData.vocabulary.verbs
          .filter(v => v.english !== verb.english)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)

        const options = [verb.english, ...wrongAnswers.map(v => v.english)].sort(() => Math.random() - 0.5)

        return {
          question: verb.ruund,
          correct: verb.english,
          options,
          type: 'matching'
        }
      })
    }

    setQuestions(newQuestions)
    setCurrentQuestion(0)
    setScore(0)
    setAnswered(false)
    setSelectedAnswer(null)
    setShowResults(false)
  }

  const handleAnswer = (answer) => {
    if (answered) return

    setSelectedAnswer(answer)
    setAnswered(true)

    if (answer === questions[currentQuestion].correct) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1)
      setAnswered(false)
      setSelectedAnswer(null)
    } else {
      setShowResults(true)
    }
  }

  const handleReset = () => {
    generateQuestions(quizType)
  }

  const handleSpeak = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'fr-FR'
      window.speechSynthesis.speak(utterance)
    }
  }

  if (questions.length === 0) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (showResults) {
    const percentage = Math.round((score / questions.length) * 100)

    return (
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg border-2 border-primary-100 p-12 text-center"
          >
            <h1 className="text-4xl font-serif font-bold mb-4 text-primary-600">
              Quiz Complete!
            </h1>

            <div className="my-8">
              <div className="text-6xl font-bold gradient-text mb-4">
                {percentage}%
              </div>
              <p className="text-2xl font-semibold text-gray-700 mb-2">
                You scored {score} out of {questions.length}
              </p>
            </div>

            <div className="mb-8 p-6 bg-primary-50 rounded-lg">
              {percentage >= 80 ? (
                <p className="text-lg text-green-700 font-semibold">
                  🎉 Excellent! You're mastering Ruund!
                </p>
              ) : percentage >= 60 ? (
                <p className="text-lg text-yellow-700 font-semibold">
                  👍 Good effort! Keep practicing to improve!
                </p>
              ) : (
                <p className="text-lg text-orange-700 font-semibold">
                  💪 Keep learning! Review the vocabulary and try again!
                </p>
              )}
            </div>

            <button
              onClick={handleReset}
              className="btn-primary text-lg px-8 py-3 flex items-center justify-center gap-2 mx-auto"
            >
              <RotateCcw className="w-5 h-5" />
              Try Again
            </button>
          </motion.div>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const isCorrect = selectedAnswer === question.correct

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-serif font-bold mb-4 gradient-text">
            Practice & Quiz
          </h1>
          <p className="text-xl text-gray-600">
            Test your Ruund language knowledge
          </p>
        </motion.div>

        {/* Quiz Type Selector */}
        <div className="mb-12 flex gap-4 justify-center flex-wrap">
          {['vocabulary', 'numbers', 'matching'].map((type) => (
            <button
              key={type}
              onClick={() => {
                setQuizType(type)
                generateQuestions(type)
              }}
              disabled={answered}
              className={`px-6 py-2 rounded-lg font-semibold transition capitalize ${
                quizType === type
                  ? 'bg-gradient-to-r from-primary-600 to-accent-500 text-white'
                  : 'bg-white border-2 border-primary-200 text-primary-600 hover:border-primary-400'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <p className="font-semibold text-gray-700">
              Question {currentQuestion + 1} of {questions.length}
            </p>
            <p className="font-semibold text-primary-600">
              Score: {score}
            </p>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-primary-600 to-accent-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg border-2 border-primary-100 p-8 mb-8"
        >
          {/* Question */}
          <div className="mb-8">
            <p className="text-sm text-gray-500 font-semibold uppercase mb-2">
              What does this mean?
            </p>
            <div className="flex items-center justify-between gap-4">
              <p className="text-4xl font-serif font-bold text-primary-600">
                {question.question}
              </p>
              <button
                onClick={() => handleSpeak(question.question)}
                className="flex-shrink-0 p-3 hover:bg-primary-100 rounded-lg transition"
                title="Pronounce"
              >
                <Volume2 className="w-6 h-6 text-primary-600" />
              </button>
            </div>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {question.options.map((option, index) => (
              <motion.button
                key={index}
                whileHover={!answered ? { scale: 1.02 } : {}}
                onClick={() => handleAnswer(option)}
                disabled={answered}
                className={`w-full p-4 rounded-lg border-2 font-semibold transition text-left ${
                  selectedAnswer === option
                    ? isCorrect
                      ? 'bg-green-100 border-green-500 text-green-700'
                      : 'bg-red-100 border-red-500 text-red-700'
                    : answered && option === question.correct
                    ? 'bg-green-100 border-green-500 text-green-700'
                    : 'bg-white border-primary-200 text-gray-700 hover:border-primary-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {selectedAnswer === option && (
                    isCorrect ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <XCircle className="w-5 h-5" />
                    )
                  )}
                  {answered && option === question.correct && selectedAnswer !== option && (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  )}
                </div>
              </motion.button>
            ))}
          </div>

          {/* Feedback */}
          {answered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-6 p-4 rounded-lg ${
                isCorrect
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              <p className="font-semibold">
                {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
              </p>
              {!isCorrect && (
                <p className="text-sm mt-1">
                  The correct answer is: <span className="font-semibold">{question.correct}</span>
                </p>
              )}
            </motion.div>
          )}
        </motion.div>

        {/* Next Button */}
        {answered && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={handleNext}
            className="btn-primary w-full text-lg py-3"
          >
            {currentQuestion + 1 === questions.length ? 'See Results' : 'Next Question'}
          </motion.button>
        )}
      </div>
    </div>
  )
}
