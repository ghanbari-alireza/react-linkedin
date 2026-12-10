import {
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { cn } from "cn"

interface Props {
  score: number
  total: number
}

export const Header = ({ score = 0, total = 0 }: Props) => {
  const isPass = (score / total) * 100 > 80
  const title = isPass ? "you pass the exam" : "you failed the exam"
  return (
    <CardHeader>
      <CardTitle
        className={cn(
          isPass
            ? "bg-success/30 text-success"
            : "bg-destructive/30 text-destructive",
          "p-1"
        )}
      >
        {title}
      </CardTitle>
      <CardDescription>
        you scored {score} out of {total}
      </CardDescription>
    </CardHeader>
  )
}
