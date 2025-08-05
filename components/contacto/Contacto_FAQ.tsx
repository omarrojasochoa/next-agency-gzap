"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

const Contacto_FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([])

  const faqs = [
    {
      question: "What services does GZAP offer?",
      answer:
        "We offer comprehensive digital services including web development, UI/UX design, mobile app development, digital marketing, and brand identity design. Our team specializes in creating custom solutions tailored to your business needs.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "Project timelines vary depending on scope and complexity. A simple website might take 2-4 weeks, while a complex web application could take 2-6 months. We provide detailed timelines during our initial consultation.",
    },
    {
      question: "Do you work with small businesses?",
      answer:
        "We work with businesses of all sizes, from startups to enterprise companies. We believe every business deserves a strong digital presence and tailor our services to fit different budgets and requirements.",
    },
    {
      question: "What is your development process?",
      answer:
        "Our process includes discovery and planning, design and prototyping, development and testing, and launch and support. We maintain clear communication throughout and provide regular updates on progress.",
    },
    {
      question: "Do you provide ongoing support?",
      answer:
        "Yes, we offer various support and maintenance packages to keep your digital assets running smoothly. This includes updates, security monitoring, performance optimization, and technical support.",
    },
    {
      question: "How do you handle project pricing?",
      answer:
        "We provide transparent, project-based pricing after understanding your specific requirements. We offer detailed proposals with clear deliverables and timelines. Contact us for a free consultation and quote.",
    },
  ]

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]))
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-6">Frequently Asked Questions</h2>
            <p className="body-lg text-gray-600">Find answers to common questions about our services and process.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-2xl overflow-hidden">
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  {openItems.includes(index) ? (
                    <ChevronUp size={20} className="text-orange-500 flex-shrink-0" />
                  ) : (
                    <ChevronDown size={20} className="text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {openItems.includes(index) && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Still have questions? We're here to help.</p>
            <a href="mailto:hello@gzap.com" className="btn-primary inline-flex items-center">
              Contact Us Directly
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contacto_FAQ
