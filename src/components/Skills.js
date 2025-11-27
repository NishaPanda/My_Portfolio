'use client'

import { useState } from 'react'
import { Code, Database, Palette, Server, Smartphone, Brain } from 'lucide-react'

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('frontend')

  const skillCategories = [
    {
      id: 'frontend',
      name: 'Frontend',
      icon: Code,
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'React', level: 90, description: 'Building interactive UIs' },
        { name: 'Next.js', level: 85, description: 'Full-stack React framework' },
        { name: 'JavaScript', level: 88, description: 'ES6+ and modern JS' },
        { name: 'TypeScript', level: 80, description: 'Type-safe development' },
        { name: 'Tailwind CSS', level: 95, description: 'Utility-first CSS' },
        { name: 'HTML/CSS', level: 100, description: 'Semantic markup & styling' },
      ]
    },
    {
      id: 'backend',
      name: 'Backend',
      icon: Server,
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: 'Node.js', level: 85, description: 'Server-side JavaScript' },
        { name: 'Express.js', level: 82, description: 'Web application framework' },
        { name: 'Python', level: 88, description: 'Versatile programming' },
        // { name: 'Django', level: 75, description: 'Python web framework' },
        // { name: 'REST APIs', level: 80, description: 'API design & development' },
        // { name: 'GraphQL', level: 70, description: 'Query language for APIs' },
      ]
    },
    {
      id: 'database',
      name: 'Database',
      icon: Database,
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'MongoDB', level: 85, description: 'NoSQL database' },
        { name: 'PostgreSQL', level: 70, description: 'Relational database' },
        { name: 'MySQL', level: 70, description: 'Popular SQL database' },
        // { name: 'Redis', level: 70, description: 'In-memory data store' },
        // { name: 'Prisma', level: 75, description: 'Database ORM' },
        // { name: 'Firebase', level: 82, description: 'Backend-as-a-Service' },
      ]
    },
    {
      id: 'tools',
      name: 'Tools & Others',
      icon: Brain,
      color: 'from-orange-500 to-red-500',
      skills: [
        { name: 'Git', level: 90, description: 'Version control' },
        { name: 'GitHub', level: 90, description: 'Code hosting & collaboration' },
        { name: 'VS Code', level: 100, description: 'Code editor' },
        { name: 'Postman', level: 90, description: 'API testing & debugging' },
        { name: 'MongoDB Compass', level: 80, description: 'Database GUI' },
        { name: 'Jupyter Notebook', level: 85, description: 'Data analysis & Python experiments' },
        { name: 'Vercel', level: 85, description: 'Frontend deployment' },
        // { name: 'Docker', level: 75, description: 'Containerization' },
        // { name: 'AWS', level: 70, description: 'Cloud services' },
      ]
    }
  ]

  const currentCategory = skillCategories.find(cat => cat.id === activeCategory)

  return (
    <section id="skills" className="py-12 md:py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            My <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Technologies and tools I've mastered throughout my learning journey
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {skillCategories.map((category) => {
              const Icon = category.icon
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center gap-3 px-6 py-3 rounded-full font-medium transition-all duration-300 ${activeCategory === category.id
                      ? `bg-gradient-to-r ${category.color} text-white shadow-lg transform scale-105`
                      : 'bg-white text-gray-600 hover:bg-gray-50 shadow-md hover:shadow-lg'
                    }`}
                >
                  <Icon size={20} />
                  {category.name}
                </button>
              )
            })}
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentCategory.skills.map((skill, index) => (
              <div
                key={skill.name}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">{skill.name}</h3>
                  <span className="text-sm font-medium text-gray-500">{skill.level}%</span>
                </div>

                <p className="text-gray-600 text-sm mb-4">{skill.description}</p>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${currentCategory.color} rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 text-center">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Always Learning</h3>
              <p className="text-gray-600 leading-relaxed">
                Technology evolves rapidly, and I'm committed to continuous learning. I regularly take online courses,
                participate in coding challenges, and experiment with new frameworks and tools. Currently exploring
                machine learning, cloud architecture, and advanced React patterns.
              </p>
              <div className="flex flex-wrap justify-center gap-3 mt-6">
                {['Machine Learning', 'DevOps', 'Artificial Intelligence'].map((learning) => (
                  <span
                    key={learning}
                    className="px-4 py-2 bg-gradient-to-r from-primary-100 to-purple-100 text-primary-700 rounded-full text-sm font-medium"
                  >
                    Currently Learning: {learning}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}