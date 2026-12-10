import type { Question } from "../../question.type"

interface Props {
  question: Question
}

export const QMedia = ({ question }: Props) => (
  <div className="overflow-hidden rounded-lg bg-muted">
    {question.type === "image" ? (
      <img src={question.image} alt={`image ${question.id}`} />
    ) : question.type === "video" ? (
      <video autoPlay controls className="">
        <source src={question.video} type="video/mp4" />
      </video>
    ) : null}
  </div>
)
