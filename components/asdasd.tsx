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
/* ============================ */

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

    /* ============================
       ✅ TYPED QUESTIONS ARRAY
       ============================ */
    const questions: Question[] = [
        {
            type: 'multiple',
            question: 'What was my first Maya ko Prastab?',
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
    /* ============================ */

    const handleMultipleChoice = (answer: { text: string; correct: boolean }) => {
        const newResponse: QuestionResponse = {
            questionNumber: currentQuestion + 1,
            question: questions[currentQuestion].question,
            answer: answer.text,
            isCorrect: answer.correct,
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

    if (showResult) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-pink-50 via-white to-rose-50 dark:from-rose-950 dark:via-slate-900 dark:to-red-950">
                <div className="text-center max-w-md">
                    <h2 className="text-3xl font-bold mb-4">You passed! 💕</h2>
                    <Button onClick={onComplete}>Continue</Button>
                </div>
            </div>
        )
    }

    const currentQ = questions[currentQuestion]

    if (!started) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Button
                    onClick={() => {
                        startMusicFromBeginning()
                        setStarted(true)
                    }}
                >
                    Let’s Start 💕
                </Button>
            </div>
        )
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="max-w-2xl w-full bg-white p-8 rounded-xl">

                <h2 className="text-2xl font-bold mb-8 text-center">
                    {currentQ.question}
                </h2>

                {/* MULTIPLE */}
                {currentQ.type === 'multiple' && (
                    <div className="grid gap-4">
                        {currentQ.answers.map((answer, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleMultipleChoice(answer)}
                                className="p-4 border rounded"
                            >
                                {answer.text}
                            </button>
                        ))}
                    </div>
                )}

                {/* TEXT */}
                {currentQ.type === 'text' && (
                    <div className="space-y-4">
                        <input
                            type="text"
                            value={tempAnswer}
                            onChange={(e) => setTempAnswer(e.target.value)}
                            className="w-full border p-3 rounded"
                        />
                        <Button onClick={handleTextInput}>Submit</Button>
                    </div>
                )}

                {/* DATE */}
                {currentQ.type === 'date' && (
                    <div className="space-y-4">
                        <input
                            type="date"
                            value={tempAnswer}
                            onChange={(e) => setTempAnswer(e.target.value)}
                            className="w-full border p-3 rounded"
                        />
                        <Button onClick={() => handleDateInput(tempAnswer)}>Confirm</Button>
                    </div>
                )}
            </div>
        </div>
    )
}
