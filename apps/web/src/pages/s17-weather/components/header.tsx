import { Item, ItemContent, ItemDescription, ItemTitle } from "@workspace/ui/components/item";

export const Header = () => (
    <Item>
        <ItemContent className="capitalize items-center">
            <ItemTitle className="text-3xl font-bold text-primary-foreground">
                Weather App
            </ItemTitle>
            <ItemDescription className="text-xl text-accent-foreground">
                stay updated with current weather conditions
            </ItemDescription>
        </ItemContent>
    </Item>
)