import Home_Header from "@/components/home/Home_Header"
import Home_BrandSlider from "@/components/home/Home_BrandSlider"
import Home_OnlinePresence from "@/components/home/Home_OnlinePresence"
import Home_FeaturedWorks from "@/components/home/Home_FeaturedWorks"
import Home_Services from "@/components/home/Home_Services"
import Home_Recommendations from "@/components/home/Home_Recommendations"

export default function HomePage() {
  return (
    <>
      <Home_Header />
      <Home_BrandSlider />
      <Home_OnlinePresence />
      <Home_FeaturedWorks />
      <Home_Services />
      <Home_Recommendations />
    </>
  )
}
