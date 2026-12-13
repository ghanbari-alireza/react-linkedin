import { Button } from "@workspace/ui/components/button";

interface Props {
  filters: string[]
  filter: string
  setFilter: (filter: string) => void
}

export const ProjectFilters = ({ filters, filter, setFilter }: Props) => {
  return (
    <div className="flex flex-wrap gap-1">
      {filters.map((_filter) => (
        <Button
          key={_filter}
          variant={_filter === filter ? "default" : "secondary"}
          onClick={() => setFilter(_filter)}
        >
          {_filter}
        </Button>
      ))}
    </div>
  )
}
