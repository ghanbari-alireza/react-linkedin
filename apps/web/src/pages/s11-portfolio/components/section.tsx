import { cn } from "cn"
import type { ComponentProps } from "react"
import type React from "react"

type Props = ComponentProps<"section"> & { children: React.ReactNode }

export const Section = ({ children, ...props }: Props) => {
  return (
    <section
      {...props}
      className={cn(
        props?.className,
        "flex min-h-screen flex-col items-center gap-8 px-8 py-(--header-height)"
      )}
    >
      {children}
    </section>
  )
}
