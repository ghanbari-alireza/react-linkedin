import { Button } from "@workspace/ui/components/button"
import { CardFooter } from "@workspace/ui/components/card"

interface Props {
  start: () => void
  stop: () => void
  reset: () => void
}

export const Controllers = ({ reset, start, stop }: Props) => {
  return (
    <CardFooter className="gap-2 [&>button]:flex-1/3">
      <Button onClick={start}>Start</Button>
      <Button onClick={stop} variant={"secondary"}>
        Stop
      </Button>
      <Button onClick={reset} variant={"destructive"}>
        Reset
      </Button>
    </CardFooter>
  )
}
