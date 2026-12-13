import type { CompanyLogos } from "../../data/companyLogos"
import { CompanyLogo } from "./company-logo"

interface Props {
  logos: CompanyLogos
}

export const CompanyList = ({ logos }: Props) => {
  return (
    <div className="flex items-center gap-8 justify-center">
      {logos.map((logo) => (
        <CompanyLogo key={logo} logo={logo} />
      ))}
    </div>
  )
}
