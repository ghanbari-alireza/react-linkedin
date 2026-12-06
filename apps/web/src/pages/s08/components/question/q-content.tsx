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

interface Props {
  state: State
  question: Question
}

export const QContent = ({ question, state }: Props) => (
  <CardContent>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="overflow-hidden rounded-md bg-muted">
        {question.type === "image" ? (
          <img src={question.image} alt={`image ${question.id}`} />
        ) : question.type === "video" ? (
          <video src={question.video} />
        ) : null}
      </div>

      <FieldSet>
        <FieldLegend variant="label">Question {question.id}</FieldLegend>
        <FieldDescription>{question.question}</FieldDescription>

        <RadioGroup className="grid grid-cols-2">
          {question.options.map((option) => (
            <Field
              key={option}
              orientation="horizontal"
              className="rounded-md bg-muted p-2"
            >
              <RadioGroupItem value={option} id={option} />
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
