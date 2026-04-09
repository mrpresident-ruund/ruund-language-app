import { Link } from 'wouter'
import { BookOpen, Mic, Users, Brain, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Home() {
  const features = [
    {
      icon: BookOpen,
      title: 'Rich Vocabulary',
      description: 'Learn essential Ruund words across multiple categories: greetings, food, water, and more.',
    },
    {
      icon: Brain,
      title: 'Grammar Mastery',
      description: 'Understand verb conjugations, sentence structures, and language patterns with detailed explanations.',
    },
    {
      icon: Users,
      title: 'Real Conversations',
      description: 'Practice with authentic dialogue examples showing how Ruund is actually spoken.',
    },
    {
      icon: Mic,
      title: 'Speaking Practice',
      description: 'Improve your pronunciation and fluency through interactive speaking exercises.',
    },
    {
      icon: Zap,
      title: 'Contextual Learning',
      description: 'Learn words and phrases in real-world contexts to understand usage better.',
    },
    {
      icon: Brain,
      title: 'Interactive Quizzes',
      description: 'Test your knowledge with engaging quizzes and get instant feedback.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl sm:text-6xl font-serif font-bold mb-6 gradient-text">
              Master Ruund Language
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Learn to speak, understand, and master Ruund — a beautiful Bantu language from Central Africa. 
              Interactive lessons, real conversations, and comprehensive grammar guides.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/vocabulary">
                <button className="btn-primary text-lg px-8 py-3">
                  Start Learning
                </button>
              </Link>
              <Link href="/practice">
                <button className="btn-secondary text-lg px-8 py-3">
                  Practice Now
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="grid grid-cols-3 gap-4 sm:gap-8 mt-16 text-center"
          >
            <div className="accent-box">
              <div className="text-3xl sm:text-4xl font-bold text-primary-600">50+</div>
              <div className="text-gray-600 mt-2">Vocabulary Words</div>
            </div>
            <div className="accent-box">
              <div className="text-3xl sm:text-4xl font-bold text-primary-600">10+</div>
              <div className="text-gray-600 mt-2">Grammar Topics</div>
            </div>
            <div className="accent-box">
              <div className="text-3xl sm:text-4xl font-bold text-primary-600">5+</div>
              <div className="text-gray-600 mt-2">Conversations</div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white bg-opacity-50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-serif font-bold text-center mb-16 gradient-text"
          >
            Why Learn Ruund?
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="card-hover bg-white p-8 rounded-lg border-2 border-primary-100"
                >
                  <div className="bg-gradient-to-br from-primary-100 to-accent-100 p-4 rounded-lg w-fit mb-4">
                    <Icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-serif font-bold mb-3 text-primary-600">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-primary-600 to-accent-500 p-12 rounded-lg text-white"
          >
            <h2 className="text-4xl font-serif font-bold mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Choose a learning path and begin mastering Ruund today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/vocabulary">
                <button className="bg-white text-primary-600 font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition">
                  Explore Vocabulary
                </button>
              </Link>
              <Link href="/conversations">
                <button className="border-2 border-white text-white font-bold px-8 py-3 rounded-lg hover:bg-white hover:text-primary-600 transition">
                  View Conversations
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
