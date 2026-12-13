import { Badge } from "@workspace/ui/components/badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardTitle,
} from "@workspace/ui/components/card";
import type { Project } from "../../data/projects";

export const ProjectCard = ({ description, image, title, type }: Project) => {
  return (
    <Card className="pt-0">
      <div className="relative">
        <img src={image} />
        <Badge className="absolute top-2 right-2 rounded-md">{type}</Badge>
      </div>
      <CardContent>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardContent>
    </Card>
  )
}
