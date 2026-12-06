import { Button } from "@workspace/ui/components/button";
import { CardFooter } from "@workspace/ui/components/card";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  nextQ: () => void
  prevQ: () => void
}

export const Pagination = ({ nextQ, prevQ }: Props) => (
  <CardFooter className="flex justify-between">
    <Button title="Prev Question" variant={"secondary"} onClick={prevQ}>
      <ChevronLeft />
    </Button>
    <Button title="Next Question" variant={"secondary"} onClick={nextQ}>
      <ChevronRight />
    </Button>
  </CardFooter>
)
