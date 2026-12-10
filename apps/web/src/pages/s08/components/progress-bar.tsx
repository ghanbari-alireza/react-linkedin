import { progress } from "../utils/progress"

interface Props {
  current: number
  total: number
}
export const ProgressBar = ({ current, total }: Props) => {
  const width = progress(current, total)
  return (
    <div className="fixed inset-x-0 top-0 h-1 bg-muted">
      <div className="h-full bg-primary" style={{ width: `${width}%` }} />
    </div>
  )
}
