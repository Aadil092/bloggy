import React, { useMemo, useState } from 'react'

const Footer = () => {
  const [openKey, setOpenKey] = useState(null)




  const companyItems = useMemo(
    () => [
      { key: 'company-about', label: 'About Us' },
      { key: 'company-team', label: 'Our Team' },
      { key: 'company-careers', label: 'Careers' },
      { key: 'company-press', label: 'Press & Media' },
      { key: 'company-privacy', label: 'Privacy Policy' },
      { key: 'company-terms', label: 'Terms of Service' },
    ],
    []
  )

  const details = useMemo(
    () => ({
      'company-about':
        'We are building tools and stories to help people read, write, and learn—every day.',
      'company-press':
        'Latest announcements, press releases, and media resources—available for partners and journalists.',
      'company-privacy':
        'We respect your privacy. This page explains what we collect, why we collect it, and how you control your data.',
      'company-terms':
        'Read the rules of using Bloggy—terms covering acceptable use, content, and service updates.',
      'company-team':
        'A small team of designers, developers, and writers working together to ship great experiences.',
      'company-careers':
        'Join us if you love building modern products. We are always looking for thoughtful people.',

      'solutions-custom-web':
        'Design + build modern websites and web apps with performance, accessibility, and clean UX.',
      'solutions-ecommerce':
        'Launch and optimize storefronts, checkout flows, and integrations for higher conversion.',
      'solutions-enterprise':
        'Scalable internal platforms, secure systems, and workflow automation for teams.',
      'solutions-branding':
        'Create cohesive brand systems—identity, typography, and visual guidelines that scale.',
      'solutions-social':
        'Plan campaigns, manage content, and grow audiences with measurable engagement strategies.',
      'solutions-ai-automation':
        'Automate repetitive work and add AI-assisted features to improve speed and accuracy.',

      'resources-blog-insights':
        'Practical articles, guides, and product learnings—written for builders and readers.',
      'resources-customer-stories':
        'Real outcomes from teams using Bloggy—see what improved and why.',
      'resources-help-center':
        'Answers to common questions, setup tips, and troubleshooting resources.',
      'resources-ebooks-guides':
        'Downloadable e-books and structured guides to level up faster.',
      'resources-developer-api':
        'Integrate using our API reference, examples, and authentication details.',
      'resources-partner-program':
        'Join our partner ecosystem to deliver solutions together and grow collaboratively.',
    }),
    []
  )


  return (
    <footer
      className="border-t border-gray-200 dark:border-gray-800 
                 py-10 px-5 lg:px-32 mt-20"
    >
      <div className="flex flex-col lg:flex-row justify-between items-start gap-10">
        {/* Left Section */}
        <div>
          <h1 className="text-3xl font-bold ">Bloggy</h1>
          <p className=" font-semibold mt-2 text-gap-5">Write. Read. Learn</p>
          <div className="flex items-center gap-3 mt-5">
            <a href="#" className="px-3 py-2 bg-indigo-600 hover:bg-indigo-700 dark:bg-[#7052D0] rounded-lg transition">
              <i className="fab fa-facebook text-white"></i>
            </a>
            <a href="#" className="px-3 py-2 bg-pink-500 hover:bg-pink-600 dark:bg-[#7052D0] rounded-lg transition">
              <i className="fab fa-instagram text-white"></i>
            </a>
            <a href="#" className="px-3 py-2 bg-cyan-500 hover:bg-cyan-600 dark:bg-[#7052D0] rounded-lg transition">
              <i className="fab fa-twitter text-white"></i>
            </a>
          </div>
        </div>

        {/* Right Section - Three Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {/* Company */}
          <div>
            <h4 className="text-lg font-bold mb-3">Company</h4>
            <ul className="space-y-2">
              {companyItems.map((item) => {
                const isExpandable = true

                const isOpen = openKey === item.key


                return (
                  <li key={item.key}>
                    {isExpandable ? (
                      <button
                        type="button"
                        onClick={() => setOpenKey(isOpen ? null : item.key)}
                        className="w-full text-left flex items-center justify-between gap-3 text-gray-600 dark:text-gray-400 text-sm hover:text-indigo-600 transition"
                      >
                        <span>{item.label}</span>
                        <span aria-hidden className="text-xs opacity-70">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                    ) : (
                      <a
                        href="#"
                        className="text-gray-600 dark:text-gray-400 text-sm hover:text-indigo-600 transition"
                      >
                        {item.label}
                      </a>
                    )}

                    {isExpandable && isOpen && (
                      <div className="mt-2 rounded-lg border  p-3">
                        <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-500 hover:text-indigo-600 leading-relaxed">
                          {details[item.key]}
                        </p>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>


          {/* Solutions */}
          <div>
            <h4 className="text-lg font-bold  mb-3">Solutions</h4>
            <ul className="space-y-2">
              {[
                {
                  key: 'solutions-custom-web',
                  label: 'Custom Web Development',
                },
                {
                  key: 'solutions-ecommerce',
                  label: 'E-commerce Solutions',
                },
                {
                  key: 'solutions-enterprise',
                  label: 'Enterprise Software',
                },
                {
                  key: 'solutions-branding',
                  label: 'Branding & Identity',
                },
                {
                  key: 'solutions-social',
                  label: 'Social Media Marketing',
                },
                {
                  key: 'solutions-ai-automation',
                  label: 'AI & Automation',
                },
              ].map((item) => {
                const isOpen = openKey === item.key

                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      onClick={() => setOpenKey(isOpen ? null : item.key)}
                      className="w-full text-left flex items-center justify-between gap-3 text-gray-600 dark:text-gray-400 text-sm hover:text-indigo-600 transition"
                    >
                      <span>{item.label}</span>
                      <span aria-hidden className="text-xs opacity-70">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mt-2 rounded-lg border  p-3">
                        <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-500 hover:text-indigo-600 leading-relaxed">
                          {details[item.key]}
                        </p>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-bold  mb-3">Resources</h4>
            <ul className="space-y-2">
              {[
                {
                  key: 'resources-blog-insights',
                  label: 'Blog & Insights',
                },
                {
                  key: 'resources-customer-stories',
                  label: 'Customer Success Stories',
                },
                {
                  key: 'resources-help-center',
                  label: 'Help Center',
                },
                {
                  key: 'resources-ebooks-guides',
                  label: 'E-books & Guides',
                },
                {
                  key: 'resources-developer-api',
                  label: 'Developer API',
                },
                {
                  key: 'resources-partner-program',
                  label: 'Partner Program',
                },
              ].map((item) => {
                const isOpen = openKey === item.key

                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      onClick={() => setOpenKey(isOpen ? null : item.key)}
                      className="w-full text-left flex items-center justify-between gap-3 text-gray-600 dark:text-gray-400 text-sm hover:text-indigo-600 transition"
                    >
                      <span>{item.label}</span>
                      <span aria-hidden className="text-xs opacity-70">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mt-2 rounded-lg border p-3">
                        <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-500 hover:text-indigo-600 leading-relaxed">
                          {details[item.key]}
                        </p>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer
