import React from "react"
import { Section } from "../section"
import { SectionHeader } from "../../shared/section-header"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemSeparator,
  ItemTitle,
} from "@workspace/ui/components/item"
import { Mail, Phone } from "lucide-react"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@workspace/ui/components/field"
import { Input } from "@workspace/ui/components/input"
import { Textarea } from "@workspace/ui/components/textarea"

export const ContactSection = () => {
  return (
    <Section id="contact">
      <SectionHeader title="contact me" description="" />
      <Content />
    </Section>
  )
}

const Content = () => {
  return (
    <div className="min-w-lg space-y-8">
      <UserInfo />
      <ContactForm />
    </div>
  )
}

const UserInfo = () => (
  <Item variant={"muted"}>
    <ItemContent>
      <ItemTitle className="gap-2">
        <Phone />
        0912-566-1725
      </ItemTitle>
      <ItemSeparator />
      <ItemDescription className="flex gap-2">
        <Mail />
        AlirezaGhanbari96@gmail.com
      </ItemDescription>
    </ItemContent>
  </Item>
)

const ContactForm = () => (
  <form action="">
    <FieldSet className="rounded-md border p-4">
      <FieldLegend>Contact US</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input id="name" placeholder="Your Name..." />
        </Field>
        <Field>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input id="email" placeholder="Your Email..." />
        </Field>
        <Field>
          <FieldLabel htmlFor="name">Message</FieldLabel>
          <Textarea id="message" placeholder="Your Message..." />
        </Field>
        <Input type="submit" />
      </FieldGroup>
    </FieldSet>
  </form>
)
