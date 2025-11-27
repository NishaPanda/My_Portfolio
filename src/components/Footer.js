'use client'

import { Heart, ArrowUp, Github, Linkedin, Mail, Twitter } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ]

  const socialLinks = [
    { icon: Github, href: 'https://github.com/NishaPanda', name: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/nisha-panda-973587287/', name: 'LinkedIn' },
    { icon: Mail, href: 'mailto:niisshap@gmail.com', name: 'Email' },
  ]

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary-500 to-purple-600"></div>
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h3 className="text-3xl font-bold mb-4">
                  Nisha <span className="text-gradient bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent">Panda</span>
                </h3>
                <p className="text-gray-300 leading-relaxed max-w-md">
                  Final year Computer Science student passionate about creating innovative solutions
                  and building meaningful projects. Always eager to learn and tackle new challenges.
                </p>
              </div>

              {/* Social Links */}
              <div className="flex gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-gray-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
                      aria-label={social.name}
                    >
                      <Icon size={18} />
                    </a>
                  )
                })}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-gray-300 hover:text-primary-400 transition-colors duration-300 hover:translate-x-1 transform inline-block"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Get In Touch</h4>
              <div className="space-y-3">
                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <a
                    href="mailto:niisshap@gmail.com"
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                  >
                    niisshap@gmail.com
                  </a>
                </div>
                {/* <div>
                  <p className="text-gray-400 text-sm">Phone</p>
                  <a 
                    href="tel:+15551234567"
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-300"
                  >
                    +1 (555) 123-4567
                  </a>
                </div> */}
                <div>
                  <p className="text-gray-400 text-sm">Location</p>
                  <p className="text-gray-300">Mumbai, Maharashtra</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800">
          <div className="container mx-auto px-6 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2 text-gray-400">
                <span>© {currentYear} Nisha Panda. All rights reserved.</span>
                {/* <Heart size={16} className="text-red-500 animate-pulse" />
                <span>and lots of coffee</span> */}
              </div>

              <div className="flex items-center gap-6">
                <div className="text-gray-400 text-sm">
                  Built with Next.js & Tailwind CSS
                </div>

                {/* Back to Top Button */}
                <button
                  onClick={scrollToTop}
                  className="w-10 h-10 bg-primary-600 hover:bg-primary-700 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                  aria-label="Back to top"
                >
                  <ArrowUp size={18} className="group-hover:-translate-y-0.5 transition-transform duration-300" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-primary-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-bounce-slow"></div>
      <div className="absolute bottom-20 left-20 w-24 h-24 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-bounce-slow" style={{ animationDelay: '2s' }}></div>
    </footer>
  )
}