import { useSearchByCity } from "../../hooks/useSearchByCity"
import { SearchInput } from "./search-input"
import { Suggestions } from "./suggestions"

interface Props {
  onCitySelect: (name: string) => void
}

export const SearchBar = ({ onCitySelect }: Props) => {
  const { onChangeHandler, query, suggestionHandler, suggestions } =
    useSearchByCity({
      onCitySelect,
    })

  return (
    <div className="relative max-w-md min-w-sm self-center">
      <SearchInput onChangeHandler={onChangeHandler} query={query} />
      <Suggestions
        onSuggestionClick={suggestionHandler}
        suggestions={suggestions}
      />
    </div>
  )
}
