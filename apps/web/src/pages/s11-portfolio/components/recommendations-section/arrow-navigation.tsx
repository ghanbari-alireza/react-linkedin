import { Button } from "@workspace/ui/components/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { type ComponentProps } from "react"

interface Props {
  prevHandler: () => void
  nextHandler: () => void
}

export const ArrowNavigation = ({ nextHandler, prevHandler }: Props) => {
  return (
    <div className="gap-00.5 flex items-center justify-center">
      <ArrowButton title="prev" onClick={prevHandler}>
        <ChevronLeft />
      </ArrowButton>
      <ArrowButton title="next" onClick={nextHandler}>
        <ChevronRight />
      </ArrowButton>
    </div>
  )
}

const ArrowButton = (props: ComponentProps<"button">) => (
  <Button {...props} className="rounded-full" size={"icon"} />
)
