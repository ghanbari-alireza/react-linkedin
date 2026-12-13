import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@workspace/ui/components/item"
import React from "react"
import type { Testimonial } from "../../data/testimonials"
interface Props {
  testimonial: Testimonial
}

export const TestimonialCard = ({ testimonial }: Props) => {
  const { company, image, name, position, text } = testimonial
  return (
    <Item variant={"outline"}>
      <ItemMedia variant={"image"}>
        <img src={image} alt="image" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>{name}</ItemTitle>
        <ItemDescription>{text}</ItemDescription>
      </ItemContent>
    </Item>
  )
}
