interface Props {
  title: string
  description: string
}

export const SectionHeader = ({ description, title }: Props) => (
  <div className="text-center font-bold capitalize">
    <h3 className="text-2xl">{title}</h3>
    <h1 className="text-4xl text-destructive">{description}</h1>
  </div>
)
