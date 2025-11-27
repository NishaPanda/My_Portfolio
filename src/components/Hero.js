'use client'

import { useState, useEffect } from 'react'
import { ChevronDown, Github, Linkedin, Mail, Download } from 'lucide-react'

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0)
  const roles = ['Final Year Student', 'Web Developer', 'Problem Solver', 'Tech Enthusiast']

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-bounce-slow"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-bounce-slow" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-bounce-slow" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="animate-fade-in">
          {/* Profile + Name/Title in one row */}
          <div className="mb-8 flex flex-col md:flex-row items-center justify-center gap-6">
            {/* Profile Image */}
            <div className="w-32 h-32 rounded-full bg-gradient-to-r from-primary-400 to-purple-500 p-1">
              <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center text-4xl font-bold text-gray-600">
                NP
              </div>
            </div>
            {/* Name and Title */}
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-7xl font-bold text-gray-800">
                Nisharani <span className="text-gradient">Panda</span>
              </h1>
              <div className="text-lg md:text-2xl text-gray-600 h-8 mt-2">
                <span className="inline-block animate-slide-up">
                  {roles[currentRole]}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
            Aspiring Software Engineer learning, growing, and building impactful solutions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-glow flex items-center gap-2">
              <Download size={20} />
              Download Resume
            </button>
            <button
              onClick={scrollToAbout}
              className="border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white px-8 py-3 rounded-full font-medium transition-all duration-300"
            >
              Learn More
            </button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-16">
            <a href="https://github.com/NishaPanda" target="_blank" rel="noopener noreferrer"
              className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
              <Github size={24} className="text-gray-700" />
            </a>
            <a href="https://www.linkedin.com/in/nisha-panda-973587287/" target="_blank" rel="noopener noreferrer"
              className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
              <Linkedin size={24} className="text-gray-700" />
            </a>
            <a href="mailto:niisshap@gmail.com"
              className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110">
              <Mail size={24} className="text-gray-700" />
            </a>
          </div>

          {/* Scroll Indicator */}
          <button
            onClick={scrollToAbout}
            className="animate-bounce"
          >
            <ChevronDown size={32} className="text-gray-400 hover:text-primary-600 transition-colors duration-300" />
          </button>
        </div>
      </div>
    </section>
  )
}