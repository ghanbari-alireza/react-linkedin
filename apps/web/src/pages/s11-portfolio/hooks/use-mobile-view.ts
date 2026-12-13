import { useIsMatchMedia } from "@/hooks/use-is-match-media";

export const useMobileView = () => useIsMatchMedia('(max-width: 768px)')