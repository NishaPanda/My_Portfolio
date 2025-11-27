'use client'

import { Briefcase, Calendar, MapPin, Award } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      id: 1,
      title: 'Software Development Intern',
      company: 'TechCorp Solutions',
      location: 'New York, NY',
      period: 'Jun 2023 - Aug 2023',
      type: 'Internship',
      description: 'Developed and maintained web applications using React and Node.js. Collaborated with senior developers on feature implementation and bug fixes.',
      achievements: [
        'Built 3 major features that improved user engagement by 25%',
        'Optimized database queries reducing load time by 40%',
        'Participated in code reviews and agile development processes',
        'Mentored 2 junior interns on best practices'
      ],
      technologies: ['React', 'Node.js', 'MongoDB', 'Git', 'Agile'],
      logo: 'TC'
    },
  ]

  const certifications = [
    {
      name: 'Software Engineering Job Simulation',
      issuer: 'J.P. Morgan',
      date: '2025',
      credentialId: 'X8i5HFBz7sLEzFY5L'
    },
    {
      name: 'AWS Services Fundamental',
      issuer: 'Simplilearn',
      date: '2025',
      credentialId: ''
    },
    {
      name: 'Introduction to MS Excel',
      issuer: 'Microsoft',
      date: '2025',
      credentialId: ''
    }
  ]

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            My <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Professional journey and key achievements in software development
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Experience Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-primary-200"></div>

            {experiences.map((exp, index) => (
              <div key={exp.id} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}>
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg z-10"></div>

                {/* Content Card */}
                <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                  }`}>
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-primary-400 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold">
                          {exp.logo}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">{exp.title}</h3>
                          <p className="text-primary-600 font-semibold">{exp.company}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${exp.type === 'Internship'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-green-100 text-green-700'
                        }`}>
                        {exp.type}
                      </span>
                    </div>

                    {/* Meta Info */}
                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        {exp.location}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {exp.description}
                    </p>

                    {/* Achievements */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <Award size={18} className="text-primary-600" />
                        Key Achievements
                      </h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-gray-600">
                            <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-3">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications Section */}
          <div className="mt-20">
            <h3 className="text-3xl font-bold text-gray-800 text-center mb-12">
              Certifications & <span className="text-gradient">Achievements</span>
            </h3>

            <div className="grid md:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 text-center"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-primary-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                    <Award size={24} />
                  </div>
                  <h4 className="font-bold text-gray-800 mb-2">{cert.name}</h4>
                  <p className="text-primary-600 font-medium mb-2">{cert.issuer}</p>
                  <p className="text-gray-500 text-sm mb-3">{cert.date}</p>
                  <p className="text-xs text-gray-400">ID: {cert.credentialId}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready for New Opportunities</h3>
              <p className="text-gray-600 mb-6">
                I'm actively seeking full-time opportunities where I can contribute my skills and continue growing
                as a software developer. Let's discuss how I can add value to your team.
              </p>
              <a
                href="https://www.linkedin.com/in/nisha-panda-973587287/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Let's Connect
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}