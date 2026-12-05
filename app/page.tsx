import { Navbar } from '@/components/layout/navbar'
import { Hero } from '@/components/sections/hero'
import { Marquee } from '@/components/sections/marquee'
import { Services } from '@/components/sections/services'
import { Packages } from '@/components/sections/packages'
import { Portfolio } from '@/components/sections/portfolio'
import { BehindTheScenes } from '@/components/sections/behind-the-scenes'
import { Socials } from '@/components/sections/socials'
import { Contact } from '@/components/sections/contact'
import { Footer } from '@/components/layout/footer'
import { PackageSelectionProvider } from '@/components/features/package-selection'
import { CookieBanner } from '@/components/features/cookie-banner'

export default function Page() {
  return (
    <PackageSelectionProvider>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Packages />
        <Portfolio />
        <BehindTheScenes />
        <Socials />
        <Contact />
      </main>
      <Footer />
      <CookieBanner />
    </PackageSelectionProvider>
  )
}
