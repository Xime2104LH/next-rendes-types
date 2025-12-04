//principal : #03363e
//secundario: #17494c
//terciario: #e4f0d3

import TopBanner from "@/components/landing/TopBanner";
import { HeaderLanding } from "@/components/landing/HeaderLanding";
import { PrincipalContent } from "@/components/landing/PrincipalContent";
import { QuickTour } from "@/components/landing/QuickTour";
import { MenuLanding } from "@/components/landing/MenuLanding";

const LandingPage = () => {
  return (
    <div>
      <TopBanner />
      <MenuLanding />
      <HeaderLanding />
      <PrincipalContent />
      <QuickTour />
    </div>
  )
}

export default LandingPage;