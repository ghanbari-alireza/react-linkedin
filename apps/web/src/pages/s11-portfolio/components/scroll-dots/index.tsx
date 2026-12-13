import { ScrollDot } from "./scroll-dot"

interface Props {
  scrollDots: string[]
}
export const ScrollDots = ({ scrollDots }: Props) => {
  return (
    <div className="fixed top-1/2 right-2 z-50 flex -translate-y-1/2 flex-col gap-1">
      {scrollDots.map((href) => (
        <ScrollDot key={href} href={href} />
      ))}
    </div>
  )
}
