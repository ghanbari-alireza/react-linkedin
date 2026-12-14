import { Card, CardContent } from "@workspace/ui/components/card"
import { Item, ItemGroup, ItemSeparator } from "@workspace/ui/components/item"
import { Fragment } from "react"

interface SuggestionsProps {
  suggestions: { name: string; country: string }[]
  onSuggestionClick: (name: string) => void
}
export const Suggestions = ({
  onSuggestionClick,
  suggestions,
}: SuggestionsProps) => {
  return (
    suggestions.length > 0 && (
      <Card className="absolute inset-x-0 top-full z-40 mt-2 bg-card/30 backdrop-blur-sm">
        <CardContent>
          <ItemGroup className="gap-1">
            {suggestions.map((suggestion, i) => (
              <Fragment key={suggestion?.name}>
                <Item
                  role="button"
                  onClick={() => onSuggestionClick(suggestion?.name)}
                  size={"xs"}
                  className="cursor-pointer hover:underline"
                >
                  {suggestion?.name} , {suggestion?.country}
                </Item>
                {suggestions.length - 1 === i ? null : <ItemSeparator />}
              </Fragment>
            ))}
          </ItemGroup>
        </CardContent>
      </Card>
    )
  )
}
