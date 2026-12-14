import { useRef, useState } from "react"

export const useTimer = () => {
  const [time, setTime] = useState<number>(0)

  const intervalId = useRef(0)

  const start = () => {
    if (intervalId.current !== 0) return

    intervalId.current = setInterval(() => {
      setTime((prevTime) => prevTime + 10)
    }, 10)
  }

  const stop = () => {
    clearInterval(intervalId.current)

    intervalId.current = 0
  }

  const reset = () => {
    stop()
    setTime(0)
  }

  return {
    time: timer(time),
    start,
    stop,
    reset,
  }
}

const timer = (time: number = 0): string => {
  if (time == 0) return "00:00:00"
  const minutes = Math.floor(time / (1000 * 60))
  const secondes = Math.floor((time % (1000 * 60)) / 1000)
  const milliSecondes = Math.floor((time % 1000) / 10)

  return `${String(minutes).padStart(2, "0")}:${String(secondes).padStart(2, "0")}: ${String(milliSecondes).padStart(2, "0")}`
}
