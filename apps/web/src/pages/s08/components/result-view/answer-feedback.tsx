import { Item, ItemGroup, ItemMedia } from "@workspace/ui/components/item"
import { cn } from "cn"
import { Check, X } from "lucide-react"

interface Props {
  options: string[]
  correctAnswer: number
  userAnswer: number
}

export const AnswerFeedback = ({
  correctAnswer,
  userAnswer,
  options,
}: Props) => {
  return (
    <ItemGroup>
      {options.map((o, index) => {
        const isCorrectAnswer = correctAnswer === index
        const isWrongAnser = userAnswer === index && !isCorrectAnswer
        return (
          <Item
            key={o}
            variant={"muted"}
            className={cn(
              isWrongAnser && "bg-destructive/30 text-destructive",
              isCorrectAnswer && "bg-success/30 text-success"
            )}
          >
            <ItemMedia variant={"icon"}>
              {isWrongAnser && <X />}
              {isCorrectAnswer && <Check />}
            </ItemMedia>
            {o}
          </Item>
        )
      })}
    </ItemGroup>
  )
}
