import { useState } from "react";
import companyLogos from "../../data/companyLogos";
import testimonials from "../../data/testimonials";
import { SectionHeader } from "../../shared/section-header";
import { Section } from "../section";
import { ArrowNavigation } from "./arrow-navigation";
import { CompanyList } from "./company-list";
import { TestimonialCard } from "./testimonial-card";

export const RecommendationSection = () => {
  return (
    <Section id="recommendations" className="space-y-8">
      <SectionHeader title="testimonials" description="what people says" />
      <Content />
    </Section>
  )
}

const Content = () => {
  const [current, setCurrent] = useState<number>(0)
  const nextHandler = () =>
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))

  const prevHandler = () =>
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  return (
    <div className="space-y-10 max-w-mf">
      <TestimonialCard testimonial={testimonials[current]} />
      <ArrowNavigation nextHandler={nextHandler} prevHandler={prevHandler} />
      <CompanyList logos={companyLogos} />
    </div>
  )
}
