import { CircleSmall } from "lucide-react";

export const ScrollDot = ({ href }: { href: string }) => {
  return (
    <a href={href} className="">
      <CircleSmall />
    </a>
  )
}
