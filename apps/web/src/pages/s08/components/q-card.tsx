
import { Button } from '@workspace/ui/components/button';
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Question } from '../question.type';
import { Field, FieldDescription, FieldLabel, FieldLegend, FieldSet } from '@workspace/ui/components/field';
import { RadioGroup, RadioGroupItem } from '@workspace/ui/components/radio-group';
interface Props {
    question: Question
}

export const QCard = ({ question }: Props) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    Time left: 56:25
                </CardTitle>
                <CardAction>
                    Question 1 out of 50
                </CardAction>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    <div className="bg-muted rounded-md overflow-hidden">
                        {
                            question.type === "image"
                                ?
                                <img src={question.image} alt={`image ${question.id}`} />
                                :
                                question.type === "video"
                                    ?
                                    <video src={question.video} />
                                    : null
                        }
                    </div>


                    <FieldSet>
                        <FieldLegend variant="label">Question {question.id}</FieldLegend>
                        <FieldDescription>
                            {question.question}
                        </FieldDescription>

                        <RadioGroup>
                            {
                                question.options.map(
                                    option =>
                                        <Field key={option} orientation="horizontal" className="bg-muted p-2">
                                            <RadioGroupItem value={option} id={option} />
                                            <FieldLabel htmlFor={option} className="font-normal">
                                                {option}
                                            </FieldLabel>
                                        </Field>
                                )
                            }
                        </RadioGroup>
                    </FieldSet>

                </div>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant={"secondary"}>
                    <ChevronLeft />
                </Button>
                <Button variant={"secondary"}>
                    <ChevronRight />
                </Button>
            </CardFooter>
        </Card>
    )
}
