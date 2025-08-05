import Link from "next/link"
import { Mail, Phone, MapPin, Instagram, Twitter, Linkedin } from "lucide-react"

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="text-3xl font-bold mb-4 block">
              GZAP
            </Link>
            <p className="text-gray-300 mb-6 max-w-md">
              We create digital experiences that drive results. From web development to digital marketing, we help
              businesses establish a strong online presence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-orange-500 transition-colors duration-200">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-orange-500 transition-colors duration-200">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-orange-500 transition-colors duration-200">
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/trabajos" className="text-gray-300 hover:text-orange-500 transition-colors duration-200">
                  Trabajos
                </Link>
              </li>
              <li>
                <Link href="/proyectos" className="text-gray-300 hover:text-orange-500 transition-colors duration-200">
                  Proyectos
                </Link>
              </li>
              <li>
                <Link href="/nosotros" className="text-gray-300 hover:text-orange-500 transition-colors duration-200">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-gray-300 hover:text-orange-500 transition-colors duration-200">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-orange-500" />
                <span className="text-gray-300">hello@gzap.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-orange-500" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <MapPin size={18} className="text-orange-500" />
                <span className="text-gray-300">New York, NY</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400">© 2024 GZAP Agency. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
