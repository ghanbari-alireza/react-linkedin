import { buttonVariants } from "@workspace/ui/components/button"
import { Section } from "../section"

export const Hero = () => {
  return (
    <Section id="hero">
      <div className="flex grow flex-col items-center justify-around gap-8 md:flex-row">
        <StartElement />
        <EndElement />
      </div>
    </Section>
  )
}

const StartElement = () => (
  <div className="space-y-4 capitalize">
    <p>hello, I'am</p>
    <p className="text-6xl font-bold">
      Sim<span className="text-destructive">ba</span>
    </p>
    <p>web developer / freelancer</p>
    <div className="space-x-2">
      <a href="#" className={buttonVariants()}>
        let's contact
      </a>
      <a href="#" className={buttonVariants({ variant: "outline" })}>
        {" "}
        download CV
      </a>
    </div>
  </div>
)

const EndElement = () => (
  <div>
    <img src="/hero/lion.jpg" alt="lion" className="size-64 rounded-full" />
  </div>
)
