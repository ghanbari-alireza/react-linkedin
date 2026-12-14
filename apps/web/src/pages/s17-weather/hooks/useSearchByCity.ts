import { useState } from "react"
import { getSearchByCity } from "../api/get-search-by-city"

interface Props {
  onCitySelect: (name: string) => void
}
export const useSearchByCity = ({ onCitySelect }: Props) => {
  const [query, setQuery] = useState<string>("")
  const [suggestions, setSuggestions] = useState<
    { name: string; country: string }[]
  >([])

  const onChangeHandler = async (e) => {
    const value = e.currentTarget.value

    setQuery(value)

    if (value.length >= 3) {
      try {
        const data = await getSearchByCity(value)

        if (data?.results) {
          setSuggestions(data.results)
        } else {
          setSuggestions([])
        }
      } catch (error) {
        console.error("error =>", error)
        setSuggestions([])
      }
    } else {
      setSuggestions([])
    }
  }

  const suggestionHandler = (name: string) => {
    setQuery(name)
    setSuggestions([])

    onCitySelect(name)
  }

  return {
    onChangeHandler,
    query,
    suggestions,
    suggestionHandler,
  }
}
