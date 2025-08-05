import Link from "next/link"
import { ArrowRight } from "lucide-react"

const Home_Header = () => {
  return (
    <section className="bg-gradient-to-br from-gray-50 to-white section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="heading-xl mb-6">
              Digital Solutions That
              <span className="text-orange-500"> Drive Results</span>
            </h1>
            <p className="body-lg text-gray-600 mb-8">
              We create powerful digital experiences that help businesses grow. From stunning websites to comprehensive
              digital strategies, we deliver results that matter.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/trabajos" className="btn-primary inline-flex items-center justify-center">
                View Our Work
                <ArrowRight size={20} className="ml-2" />
              </Link>
              <Link href="/contacto" className="btn-secondary inline-flex items-center justify-center">
                Get Started
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center">
              <div className="text-white text-center">
                <div className="text-6xl font-bold mb-4">GZAP</div>
                <div className="text-xl">Digital Agency</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home_Header
