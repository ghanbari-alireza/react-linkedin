import { Card, CardContent } from "@workspace/ui/components/card"
import { Controllers } from "./contorllers"
import { useTimer } from "../../hooks/use-timer"

export const Timer = () => {
  const { time, reset, start, stop } = useTimer()
  return (
    <Card className="min-w-sm text-center">
      <CardContent>{time}</CardContent>
      <Controllers reset={reset} start={start} stop={stop} />
    </Card>
  )
}
