'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Heart } from 'lucide-react'
import { saveQuizResponses } from '@/app/actions/save-responses'
import { startMusicFromBeginning } from '@/components/music-player'

interface QuizProps {
  onComplete: () => void
}

interface QuestionResponse {
  questionNumber: number
  question: string
  answer: string
  isCorrect: boolean
  attempts: number
}

/* ============================
   ✅ TYPE FIX (ONLY CHANGE)
   ============================ */
type MultipleQuestion = {
    type: 'multiple'
    question: string
    answers: {
        text: string
        correct: boolean
    }[]
}

type TextQuestion = {
    type: 'text'
    question: string
}

type DateQuestion = {
    type: 'date'
    question: string
}

type Question = MultipleQuestion | TextQuestion | DateQuestion

export default function ValentineQuiz({ onComplete }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [responses, setResponses] = useState<QuestionResponse[]>([])
  const [confirmationMode, setConfirmationMode] = useState(false)
  const [tempAnswer, setTempAnswer] = useState('')
  const [confirmAttempt, setConfirmAttempt] = useState(false)
  const [textInputAttempts, setTextInputAttempts] = useState(0)
  const [dateInputAttempts, setDateInputAttempts] = useState(0)
    const [started, setStarted] = useState(false)

  const questions : Question[] = [
    {
      type: 'multiple',
      question: 'What was my first Maya ko Prastav?',
      answers: [
        { text: 'Flower', correct: false },
        { text: 'Chocolate', correct: false },
        { text: 'French Fry', correct: true },
      ],
    },
    {
      type: 'multiple',
      question: 'What was my first gift to you?',
      answers: [
        { text: 'Flower', correct: false },
        { text: 'Chocolate', correct: true },
        { text: 'Book', correct: false },
      ],
    },
    {
      type: 'text',
      question: 'Where did I kiss you for the first time?',
    },
    {
      type: 'date',
      question: 'When is our Anniversary?',
    },
  ]

  const handleMultipleChoice = (answer: any) => {
    const isCorrect = answer.correct
    const newResponse: QuestionResponse = {
      questionNumber: currentQuestion + 1,
      question: questions[currentQuestion].question,
      answer: answer.text,
      isCorrect,
      attempts: 1,
    }

    setResponses([...responses, newResponse])
    moveToNextQuestion()
  }

  const handleTextInput = () => {
    if (!tempAnswer.trim()) return

    if (!confirmAttempt) {
      setConfirmAttempt(true)
      setTextInputAttempts(1)
      return
    }

    const newResponse: QuestionResponse = {
      questionNumber: currentQuestion + 1,
      question: questions[currentQuestion].question,
      answer: tempAnswer,
      isCorrect: true,
      attempts: 2,
    }

    setResponses([...responses, newResponse])
    resetTextInput()
    moveToNextQuestion()
  }

  const handleDateInput = (date: string) => {
    if (!date) return

    if (!confirmAttempt) {
      setConfirmAttempt(true)
      setDateInputAttempts(1)
      setTempAnswer(date)
      return
    }

    const newResponse: QuestionResponse = {
      questionNumber: currentQuestion + 1,
      question: questions[currentQuestion].question,
      answer: date,
      isCorrect: true,
      attempts: 2,
    }

    setResponses([...responses, newResponse])
    resetDateInput()
    moveToNextQuestion()
  }

  const resetTextInput = () => {
    setTempAnswer('')
    setConfirmAttempt(false)
    setConfirmationMode(false)
    setTextInputAttempts(0)
  }

  const resetDateInput = () => {
    setTempAnswer('')
    setConfirmAttempt(false)
    setConfirmationMode(false)
    setDateInputAttempts(0)
  }

  const moveToNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setConfirmationMode(false)
      setConfirmAttempt(false)
      setTempAnswer('')
    } else {
      handleQuizComplete()
    }
  }

  const handleQuizComplete = async () => {
    await saveQuizResponses(responses)
    setShowResult(true)
  }

  const handleAnswer = (points: number) => {
    // Placeholder for handleAnswer logic
    console.log('Answer points:', points)
  }

  if (showResult) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-pink-50 via-white to-rose-50 dark:from-rose-950 dark:via-slate-900 dark:to-red-950">
        <div className="text-center max-w-md">
          <div className="mb-6 flex justify-center gap-2">
            {[...Array(3)].map((_, i) => (
              <Heart
                key={i}
                className="w-8 h-8 text-rose-500 animate-bounce"
                style={{ animationDelay: `${i * 0.1}s` }}
                fill="currentColor"
              />
            ))}
          </div>
          <h2 className="text-3xl font-bold mb-4 text-rose-700 dark:text-rose-300">You passed! 💕</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Your heart knows what you want to say. Let's continue...
          </p>
          <Button
            onClick={onComplete}
            className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-6 text-lg rounded-full font-semibold"
          >
            Continue to Proposal <Heart className="ml-2 w-5 h-5" fill="currentColor" />
          </Button>
        </div>
      </div>
    )
  }

  const currentQ = questions[currentQuestion]
    /* ---------------- START SCREEN ---------------- */
    if (!started) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-pink-50 via-white to-rose-50 dark:from-rose-950 dark:via-slate-900 dark:to-red-950">
                <div className="text-center max-w-md space-y-6">
                    <Heart
                        className="w-16 h-16 text-rose-500 mx-auto animate-bounce"
                        fill="currentColor"
                    />
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Ready for something special? 💖
                    </h1>
                    <p className="text-gray-600 dark:text-gray-300">
                        Let the music play and begin the journey.
                    </p>
                    <Button
                        onClick={() => {
                            startMusicFromBeginning()
                            setStarted(true)
                        }}
                        className="bg-gradient-to-r from-rose-400 to-red-500 text-white px-8 py-4 text-lg rounded-full font-semibold shadow-lg hover:scale-105 transition"
                    >
                        Let’s Start 💕
                    </Button>
                </div>
            </div>
        )
    }
  // @ts-ignore

    return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-pink-50 via-white to-rose-50 dark:from-rose-950 dark:via-slate-900 dark:to-red-950">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-rose-600 dark:text-rose-300">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <div className="w-48 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-rose-400 to-red-500 transition-all duration-500"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            {currentQ.question}
          </h2>

          {/* Multiple Choice Questions */}
          {currentQ.type === 'multiple' && 'answers' in currentQ && (
            <div className="grid grid-cols-1 gap-4">
                // @ts-ignore
              {currentQ.answers.map((answer, idx) => (
                <button
                  key={idx}
                  onClick={() => handleMultipleChoice(answer)}
                  className="p-4 text-left rounded-lg border-2 border-gray-200 dark:border-gray-600 hover:border-rose-400 hover:bg-rose-50 dark:hover:border-rose-400 dark:hover:bg-rose-950/20 transition-all duration-200 group"
                >
                  <span className="text-gray-700 dark:text-gray-300 group-hover:text-rose-600 dark:group-hover:text-rose-300 font-medium">
                    {answer.text}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Text Input Question */}
          {currentQ.type === 'text' && (
            <div className="space-y-6">
              {confirmAttempt && !confirmationMode ? (
                <div className="bg-rose-50 dark:bg-rose-950/30 rounded-lg p-6 border-2 border-rose-200 dark:border-rose-700">
                  <p className="text-gray-900 dark:text-white mb-4 font-semibold">
                    Are you sure about your answer?
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 bg-white dark:bg-slate-700 p-3 rounded">
                    '{tempAnswer}'
                  </p>
                  <div className="flex gap-3">
                    <Button
                      onClick={() => setConfirmAttempt(false)}
                      variant="outline"
                      className="flex-1"
                    >
                      Edit
                    </Button>
                    <Button
                      onClick={() => {
                        setConfirmationMode(true)
                        handleTextInput()
                      }}
                      className="flex-1 bg-rose-500 hover:bg-rose-600 text-white"
                    >
                      Yes, Confirm
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <input
                    type="text"
                    value={tempAnswer}
                    onChange={(e) => setTempAnswer(e.target.value)}
                    placeholder="Type your answer..."
                    className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-lg dark:bg-slate-700 dark:text-white focus:border-rose-400 focus:outline-none"
                    onKeyPress={(e) => e.key === 'Enter' && handleTextInput()}
                  />
                  <Button
                    onClick={handleTextInput}
                    className="w-full bg-rose-500 hover:bg-rose-600 text-white py-3"
                  >
                    Submit Answer
                  </Button>
                </>
              )}
            </div>
          )}

          {/* Date Input Question */}
          {currentQ.type === 'date' && (
            <div className="space-y-6">
              {confirmAttempt && !confirmationMode ? (
                <div className="bg-rose-50 dark:bg-rose-950/30 rounded-lg p-6 border-2 border-rose-200 dark:border-rose-700">
                  <p className="text-gray-900 dark:text-white mb-4 font-semibold">
                    Are you sure about this date?
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 bg-white dark:bg-slate-700 p-3 rounded text-lg font-medium">
                    {new Date(tempAnswer).toLocaleDateString()}
                  </p>
                  <div className="flex gap-3">
                    <Button
                      onClick={() => setConfirmAttempt(false)}
                      variant="outline"
                      className="flex-1"
                    >
                      Change
                    </Button>
                    <Button
                      onClick={() => {
                        setConfirmationMode(true)
                        handleDateInput(tempAnswer)
                      }}
                      className="flex-1 bg-rose-500 hover:bg-rose-600 text-white"
                    >
                      Yes, Confirm
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <input
                    type="date"
                    value={tempAnswer}
                    onChange={(e) => setTempAnswer(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-lg dark:bg-slate-700 dark:text-white focus:border-rose-400 focus:outline-none"
                  />
                  <Button
                    onClick={() => handleDateInput(tempAnswer)}
                    className="w-full bg-rose-500 hover:bg-rose-600 text-white py-3"
                    disabled={!tempAnswer}
                  >
                    Select Date
                  </Button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Decorative hearts */}
        <div className="flex justify-center gap-3">
          {[...Array(5)].map((_, i) => (
            <Heart
              key={i}
              className="w-4 h-4 text-rose-300 dark:text-rose-600 opacity-60"
              fill="currentColor"
            />
          ))}
        </div>
      </div>
    </div>
  )
}
