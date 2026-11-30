import { Button } from '@workspace/ui/components/button';
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from '@workspace/ui/components/card';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import React from 'react'

export const QCard = () => {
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
                    <div className="bg-muted">
                        media
                    </div>
                    <div>
                        what does a red traffic light mean?
                        <p>1</p>
                        <p>2</p>
                        <p>3</p>
                        <p>4</p>
                    </div>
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
