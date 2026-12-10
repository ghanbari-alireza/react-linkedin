import { CardContent } from "@workspace/ui/components/card"
import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@workspace/ui/components/field"
import {
  RadioGroup,
  RadioGroupItem,
} from "@workspace/ui/components/radio-group"
import type { State } from "../../hooks/use-quiz"
import type { Question } from "../../question.type"
import { QMedia } from "./q-media"

interface Props {
  state: State
  question: Question
  onAnswer: (value: number) => void
}

export const QContent = ({ question, state, onAnswer }: Props) => (
  <CardContent>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <QMedia question={question} />

      <FieldSet>
        <FieldLegend variant="label">Question {question.id}</FieldLegend>
        <FieldDescription>{question.question}</FieldDescription>

        <RadioGroup onValueChange={onAnswer} className="grid grid-cols-2">
          {question.options.map((option, _) => (
            <Field
              key={option}
              orientation="horizontal"
              className="rounded-md bg-muted p-2"
            >
              <RadioGroupItem value={_} id={option} />
              <FieldLabel htmlFor={option} className="font-normal">
                {option}
              </FieldLabel>
            </Field>
          ))}
        </RadioGroup>
      </FieldSet>
    </div>
  </CardContent>
)
