import type { Question } from "../../question.type"
import { AnswerCard } from "./answer-card"

interface Props {
  question: Question[]
  answers: number[]
}

export const AnswerList = ({ question, answers }: Props) => {
  return (
    <div className="space-y-4 mb-4">
      {question.map((q) => (
        <AnswerCard
          key={q.id}
          correctAnswer={q.correctAnswer}
          options={q.options}
          userAnswer={answers[q.id]}
          question={q.question}
          explanation={q.explanation}
        />
      ))}
    </div>
  )
}
