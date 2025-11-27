'use client'

import { useState } from 'react'
import { User, Heart, Target, Lightbulb } from 'lucide-react'

export default function About() {
  const [activeTab, setActiveTab] = useState('about')

  const tabs = [
    { id: 'about', label: 'About Me', icon: User },
    { id: 'interests', label: 'Interests', icon: Heart },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'philosophy', label: 'Philosophy', icon: Lightbulb },
  ]

  const content = {
    about: {
      title: 'Who I Am',
      text: `I am an aspiring Software Engineer with hands-on experience in the MERN stack, Python, and data management. I’m seeking an opportunity to enhance my skills, contribute to meaningful projects, and grow professionally while supporting the organization’s success.`
    },
    interests: {
      title: 'What Drives Me',
      text: ` My core interests include Web Development, Artificial Intelligence, DevOps, and Data Analytics. I actively explore new tools and frameworks, develop interactive projects, and engage in collaborative challenges like hackathons. Additionally, I am committed to knowledge sharing and participating in tech competitions.`
    },
    goals: {
      title: 'Where I\'m Heading',
      text: `My immediate goal is to secure a challenging role as a software developer where I can contribute to meaningful 
             projects and continue growing professionally. Long-term, I aspire to become a technical leader who can bridge 
             the gap between complex technical solutions and business needs.`
    },
    philosophy: {
      title: 'How I Work',
      text: `I approach my work with adaptability, teamwork, and a commitment to continuous learning. As technology advances, I embrace new challenges by staying flexible and maintaining a growth mindset. Collaboration and clear communication are central to my workflow, and I prioritize user-focused solutions.`
    }
  }

  return (
    <section id="about" className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Get to know more about my background, interests, and aspirations
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Profile Card */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-primary-50 to-purple-50 rounded-2xl p-8 shadow-lg sticky top-24">
                <div className="text-center mb-6">
                  <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-primary-400 to-purple-500 p-1 mb-4">
                    <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center text-2xl font-bold text-gray-600">
                      NP
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Nisharani Panda</h3>
                  <p className="text-primary-600 font-medium">Final Year Student</p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Location</span>
                    <span className="font-medium">Mumbai, India</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">University</span>
                    <span className="font-medium">Mumbai University</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Major</span>
                    <span className="font-medium">Computer Engineering</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Expected Graduation</span>
                    <span className="font-medium">May 2026</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="lg:col-span-2">
              {/* Tab Navigation */}
              <div className="flex flex-wrap gap-2 mb-8">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-300 ${activeTab === tab.id
                          ? 'bg-primary-600 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                    >
                      <Icon size={18} />
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              {/* Tab Content */}
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">
                  {content[activeTab].title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {content[activeTab].text}
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                <div className="bg-white rounded-xl p-6 shadow-lg text-center border border-gray-100">
                  <div className="text-3xl font-bold text-primary-600 mb-2">5+</div>
                  <div className="text-gray-600">Projects</div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg text-center border border-gray-100">
                  <div className="text-3xl font-bold text-primary-600 mb-2">9.58</div>
                  <div className="text-gray-600">GPA</div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg text-center border border-gray-100">
                  <div className="text-3xl font-bold text-primary-600 mb-2">1</div>
                  <div className="text-gray-600">Internships</div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg text-center border border-gray-100">
                  <div className="text-3xl font-bold text-primary-600 mb-2">5+</div>
                  <div className="text-gray-600">Technologies</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}