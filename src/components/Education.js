'use client'

import { GraduationCap, Calendar, MapPin, Award, BookOpen, Users } from 'lucide-react'

export default function Education() {
  const education = [
    {
      id: 1,
      degree: 'Bachelor of Engineering in Computer Science',
      school: 'Mumbai University',
      location: 'Palghar, Maharashtra',
      period: '2022 - 2026',
      gpa: '9.58/10',
      status: 'Final Year',
      description: 'Comprehensive computer science program with focus on software engineering, algorithms, and system design.',
      coursework: [
        'Data Structures & Algorithms',
        'Software Engineering',
        'Database Systems',
        'Computer Networks',
        'Machine Learning',
      ],
      achievements: [
        'Secured 1st academic position in BE',
        'Participated in various extracurricular activities'
      ],
      logo: 'UG'
    },
    {
      id: 2,
      degree: 'Higher Secondary Certificate',
      school: 'Atomic Energy Junior College',
      location: 'Tarapur, Maharashtra',
      period: '2020 - 2022',
      gpa: '84.67%',
      status: 'Graduated',
      description: 'Strong foundation in mathematics and sciences with early exposure to programming.',
      coursework: [
        'Advanced Mathematics',
        'Physics',
        'Information Technology',
        'Statistics',
        'English Literature'
      ],
      achievements: [
        'Secured 2nd academic position in HSC',
        'Participated in various extracurricular activities'
      ],
      logo: 'HSC'
    }
  ]

  const activities = [
    {
      title: 'Computer Science Club',
      role: 'President',
      period: '2022 - Present',
      description: 'Leading a club of 50+ members, organizing coding workshops and tech talks.',
      icon: Users
    },
    {
      title: 'Hackathon Team',
      role: 'Team Lead',
      period: '2021 - Present',
      description: 'Participated in 8+ hackathons, won 3 competitions including university annual hackathon.',
      icon: Award
    },
    {
      title: 'Teaching Assistant',
      role: 'Web Development TA',
      period: '2023 - Present',
      description: 'Assisting professor with lectures and helping students with assignments and projects.',
      icon: BookOpen
    }
  ]

  const courses = [
    { name: ' Data Analytics Job Simulation', provider: 'Deloitte', year: '2025' },
    { name: 'Oracle Gen AI Professional', provider: 'Oracle', year: '2025' },
    { name: 'Network Fundamentals', provider: 'Infosys', year: '2024' },
    { name: 'Oracle DevOps', provider: 'Oracle', year: '2025' },
    { name: 'AWS Certified Solutions Architect', provider: 'AWS', year: '2025' },
    { name: 'Software Development', provider: 'Infosys', year: '2024' },
  ]

  return (
    <section id="education" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            My <span className="text-gradient">Education</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Academic background and continuous learning journey
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Education Timeline */}
          <div className="space-y-12 mb-20">
            {education.map((edu, index) => (
              <div key={edu.id} className="relative">
                <div className="bg-gradient-to-br from-primary-50 to-purple-50 rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Info */}
                    <div className="lg:col-span-2">
                      <div className="flex items-start gap-4 mb-6">
                        <div className="w-16 h-16 bg-gradient-to-r from-primary-400 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                          {edu.logo}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-gray-800 mb-2">{edu.degree}</h3>
                          <p className="text-xl text-primary-600 font-semibold mb-2">{edu.school}</p>
                          <div className="flex flex-wrap gap-4 text-gray-600 mb-4">
                            <div className="flex items-center gap-1">
                              <Calendar size={16} />
                              {edu.period}
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin size={16} />
                              {edu.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <GraduationCap size={16} />
                              GPA: {edu.gpa}
                            </div>
                          </div>
                          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                            edu.status === 'Final Year' 
                              ? 'bg-blue-100 text-blue-700' 
                              : 'bg-green-100 text-green-700'
                          }`}>
                            {edu.status}
                          </span>
                        </div>
                      </div>

                      <p className="text-gray-600 leading-relaxed mb-6">
                        {edu.description}
                      </p>

                      {/* Achievements */}
                      <div className="mb-6">
                        <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                          <Award size={18} className="text-primary-600" />
                          Key Achievements
                        </h4>
                        <div className="grid sm:grid-cols-2 gap-2">
                          {edu.achievements.map((achievement, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-gray-600">
                              <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                              {achievement}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Coursework */}
                    <div className="lg:col-span-1">
                      <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <BookOpen size={18} className="text-primary-600" />
                        Relevant Coursework
                      </h4>
                      <div className="space-y-2">
                        {edu.coursework.map((course, idx) => (
                          <div key={idx} className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
                            <span className="text-gray-700 text-sm font-medium">{course}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Activities & Leadership */}
          {/*<div className="mb-20">
            <h3 className="text-3xl font-bold text-gray-800 text-center mb-12">
              Activities & <span className="text-gradient">Leadership</span>
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              {activities.map((activity, index) => {
                const Icon = activity.icon
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-400 to-purple-500 rounded-lg flex items-center justify-center text-white mb-4">
                      <Icon size={24} />
                    </div>
                    <h4 className="font-bold text-gray-800 mb-2">{activity.title}</h4>
                    <p className="text-primary-600 font-medium mb-2">{activity.role}</p>
                    <p className="text-gray-500 text-sm mb-3">{activity.period}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{activity.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
          */}

          {/* Online Courses & Certifications */}
          <div>
            <h3 className="text-3xl font-bold text-gray-800 text-center mb-12">
              Continuous <span className="text-gradient">Learning</span>
            </h3>
            
            <div className="bg-gradient-to-br from-primary-50 to-purple-50 rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="text-center mb-8">
                <h4 className="text-xl font-bold text-gray-800 mb-2">Online Courses & Certifications</h4>
                <p className="text-gray-600">Staying updated with the latest technologies and industry trends</p>
              </div>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {courses.map((course, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
                  >
                    <h5 className="font-semibold text-gray-800 mb-2">{course.name}</h5>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-primary-600 font-medium">{course.provider}</span>
                      <span className="text-gray-500">{course.year}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="text-center mt-8">
                <p className="text-gray-600 mb-4">
                  I believe in lifelong learning and regularly take courses to stay current with technology trends.
                </p>
                <button className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-full font-medium transition-all duration-300">
                  View All Certificates
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}