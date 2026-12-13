import type { Company } from "../../data/companyLogos"

interface Props {
  logo: Company
}

export const CompanyLogo = ({ logo }: Props) => {
  return (
    <div className="h-10">
      <img
        src={logo}
        className="aspect-video h-full object-contain grayscale hover:grayscale-0"
      />
    </div>
  )
}
