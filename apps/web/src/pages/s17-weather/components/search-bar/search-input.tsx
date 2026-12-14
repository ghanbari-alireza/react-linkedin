import { Input } from "@workspace/ui/components/input"

interface SearchInputProps {
  query: string
  onChangeHandler: (e: any) => void
}

export const SearchInput = ({ onChangeHandler, query }: SearchInputProps) => {
  return (
    <Input
      value={query}
      onChange={onChangeHandler}
      placeholder="Search for a city..."
      className="bg-white/20 backdrop-blur-sm placeholder:text-accent-foreground"
    />
  )
}
