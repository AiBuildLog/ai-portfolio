import { GraduationCap, Award, BookOpen, Briefcase, CheckCircle, ExternalLink, Calendar } from 'lucide-react';

export default function Education() {
  const formalEducation = [
    {
      degree: 'Master of Science in Computer Science',
      institution: 'Stanford University',
      location: 'Stanford, CA',
      period: '2012 - 2014',
      gpa: '3.9/4.0',
      description: 'Specialized in Human-Computer Interaction and Software Engineering. Thesis on "Designing Intuitive User Interfaces for Complex Systems"',
      achievements: [
        'Dean\'s List for Academic Excellence',
        'Graduate Research Assistant',
        'Published 2 papers in HCI conferences'
      ],
      image: 'https://images.pexels.com/photos/1595391/pexels-photo-1595391.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      degree: 'Bachelor of Science in Software Engineering',
      institution: 'University of California, Berkeley',
      location: 'Berkeley, CA',
      period: '2008 - 2012',
      gpa: '3.8/4.0',
      description: 'Comprehensive foundation in software development, algorithms, and system design with focus on web technologies',
      achievements: [
        'Summa Cum Laude graduate',
        'Computer Science Honor Society member',
        'Led university hackathon team to 1st place'
      ],
      image: 'https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const certifications = [
    {
      title: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: 'March 2023',
      credentialId: 'AWS-CSA-2023-45678',
      level: 'Professional',
      description: 'Advanced certification demonstrating expertise in designing distributed systems on AWS',
      skills: ['Cloud Architecture', 'AWS Services', 'Security', 'Scalability']
    },
    {
      title: 'Google UX Design Professional Certificate',
      issuer: 'Google / Coursera',
      date: 'January 2023',
      credentialId: 'GUXD-2023-12345',
      level: 'Professional',
      description: 'Comprehensive program covering user research, wireframing, prototyping, and usability testing',
      skills: ['User Research', 'Prototyping', 'Figma', 'Design Thinking']
    },
    {
      title: 'Meta Front-End Developer',
      issuer: 'Meta / Coursera',
      date: 'November 2022',
      credentialId: 'META-FED-2022-98765',
      level: 'Professional',
      description: 'Advanced front-end development skills including React, responsive design, and modern JavaScript',
      skills: ['React', 'JavaScript ES6+', 'HTML/CSS', 'Responsive Design']
    },
    {
      title: 'Certified Scrum Master (CSM)',
      issuer: 'Scrum Alliance',
      date: 'August 2022',
      credentialId: 'CSM-2022-54321',
      level: 'Professional',
      description: 'Certification in Agile methodology and Scrum framework for project management',
      skills: ['Agile', 'Scrum', 'Team Leadership', 'Sprint Planning']
    }
  ];

  const onlineCourses = [
    {
      title: 'Advanced React and Redux',
      platform: 'Udemy',
      instructor: 'Stephen Grider',
      completed: 'September 2023',
      duration: '40 hours',
      learnings: [
        'Advanced React patterns and hooks',
        'State management with Redux Toolkit',
        'Testing React applications',
        'Performance optimization techniques'
      ]
    },
    {
      title: 'The Complete Node.js Developer Course',
      platform: 'Udemy',
      instructor: 'Andrew Mead',
      completed: 'July 2023',
      duration: '35 hours',
      learnings: [
        'RESTful API development',
        'Authentication and authorization',
        'Database integration (MongoDB, PostgreSQL)',
        'Deployment and DevOps basics'
      ]
    },
    {
      title: 'UI/UX Design Specialization',
      platform: 'Coursera',
      instructor: 'California Institute of the Arts',
      completed: 'May 2023',
      duration: '60 hours',
      learnings: [
        'Visual design principles',
        'User research methodologies',
        'Information architecture',
        'Interaction design patterns'
      ]
    },
    {
      title: 'TypeScript: The Complete Developer\'s Guide',
      platform: 'Udemy',
      instructor: 'Stephen Grider',
      completed: 'March 2023',
      duration: '25 hours',
      learnings: [
        'TypeScript fundamentals and advanced types',
        'Generics and decorators',
        'Integration with React and Node.js',
        'Type-safe application architecture'
      ]
    }
  ];

  const workshops = [
    {
      title: 'Design Systems Masterclass',
      organizer: 'Figma',
      date: 'October 2023',
      type: 'Workshop',
      focus: 'Building scalable design systems for enterprise applications'
    },
    {
      title: 'Modern Web Performance',
      organizer: 'Google Developers',
      date: 'August 2023',
      type: 'Conference',
      focus: 'Optimizing web applications for speed and user experience'
    },
    {
      title: 'Accessible Design Workshop',
      organizer: 'A11y Collective',
      date: 'June 2023',
      type: 'Workshop',
      focus: 'Creating inclusive digital experiences for all users'
    },
    {
      title: 'React Performance Optimization',
      organizer: 'React Summit',
      date: 'April 2023',
      type: 'Conference',
      focus: 'Advanced techniques for building performant React applications'
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-[#1a1a2e]">
            Education & Learning
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A commitment to continuous learning and professional development through formal education,
            certifications, and hands-on training
          </p>
        </div>

        <div className="space-y-20">
          <section>
            <div className="flex items-center mb-8">
              <GraduationCap className="w-8 h-8 text-[#4a90e2] mr-3" />
              <h2 className="text-3xl font-bold text-[#1a1a2e]">Formal Education</h2>
            </div>

            <div className="space-y-8">
              {formalEducation.map((edu, index) => (
                <div
                  key={edu.degree}
                  className="bg-gradient-to-br from-[#f8f9fa] to-white rounded-3xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 animate-fadeIn"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-1">
                      <img
                        src={edu.image}
                        alt={edu.institution}
                        className="w-full h-full object-cover min-h-[300px]"
                      />
                    </div>
                    <div className="md:col-span-2 p-8">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-[#1a1a2e] mb-2">
                            {edu.degree}
                          </h3>
                          <p className="text-lg text-[#4a90e2] font-semibold mb-1">
                            {edu.institution}
                          </p>
                          <p className="text-gray-600">{edu.location}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-semibold text-gray-700">{edu.period}</div>
                          <div className="text-sm text-gray-600">GPA: {edu.gpa}</div>
                        </div>
                      </div>

                      <p className="text-gray-700 mb-4 leading-relaxed">{edu.description}</p>

                      <div className="space-y-2">
                        <h4 className="font-semibold text-[#1a1a2e]">Key Achievements:</h4>
                        <ul className="space-y-2">
                          {edu.achievements.map((achievement) => (
                            <li key={achievement} className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-[#50c878] mr-2 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center mb-8">
              <Award className="w-8 h-8 text-[#4a90e2] mr-3" />
              <h2 className="text-3xl font-bold text-[#1a1a2e]">Professional Certifications</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <div
                  key={cert.title}
                  className="bg-white border border-gray-200 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-fadeIn"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-[#4a90e2] rounded-2xl">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <span className="inline-block px-3 py-1 bg-[#50c878] text-white text-xs font-semibold rounded-full">
                          {cert.level}
                        </span>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[#1a1a2e] mb-2">{cert.title}</h3>
                  <p className="text-[#4a90e2] font-semibold mb-1">{cert.issuer}</p>
                  <div className="flex items-center text-sm text-gray-600 mb-3">
                    <Calendar className="w-4 h-4 mr-1" />
                    {cert.date}
                  </div>

                  <p className="text-gray-700 mb-4 leading-relaxed">{cert.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-[#f8f9fa] text-gray-700 text-xs font-medium rounded-full border border-gray-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="text-xs text-gray-500">
                    Credential ID: {cert.credentialId}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center mb-8">
              <BookOpen className="w-8 h-8 text-[#4a90e2] mr-3" />
              <h2 className="text-3xl font-bold text-[#1a1a2e]">Online Courses</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {onlineCourses.map((course, index) => (
                <div
                  key={course.title}
                  className="bg-gradient-to-br from-[#f8f9fa] to-white rounded-3xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 animate-fadeIn"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-[#1a1a2e] mb-2">{course.title}</h3>
                    <div className="flex items-center justify-between">
                      <p className="text-[#4a90e2] font-semibold">{course.platform}</p>
                      <span className="text-sm text-gray-600">{course.duration}</span>
                    </div>
                    <p className="text-gray-600 text-sm mt-1">by {course.instructor}</p>
                    <p className="text-gray-600 text-sm">Completed: {course.completed}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#1a1a2e] mb-2">Key Learnings:</h4>
                    <ul className="space-y-2">
                      {course.learnings.map((learning) => (
                        <li key={learning} className="flex items-start">
                          <CheckCircle className="w-4 h-4 text-[#4a90e2] mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{learning}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center mb-8">
              <Briefcase className="w-8 h-8 text-[#4a90e2] mr-3" />
              <h2 className="text-3xl font-bold text-[#1a1a2e]">Workshops & Conferences</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {workshops.map((workshop, index) => (
                <div
                  key={workshop.title}
                  className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-fadeIn"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="inline-block px-3 py-1 bg-[#4a90e2] text-white text-xs font-semibold rounded-full mb-4">
                    {workshop.type}
                  </div>
                  <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">{workshop.title}</h3>
                  <p className="text-[#4a90e2] font-semibold text-sm mb-2">{workshop.organizer}</p>
                  <p className="text-gray-600 text-sm mb-3">{workshop.date}</p>
                  <p className="text-gray-700 text-sm leading-relaxed">{workshop.focus}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="bg-gradient-to-r from-[#1a1a2e] to-[#2c2c54] rounded-3xl p-12 text-white text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Lifelong Learner
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Education doesn't stop at graduation. I'm continuously expanding my knowledge
              and staying ahead of industry trends.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div>
                <div className="text-4xl font-bold">2</div>
                <div className="text-gray-400 mt-1">Degrees</div>
              </div>
              <div>
                <div className="text-4xl font-bold">25+</div>
                <div className="text-gray-400 mt-1">Certifications</div>
              </div>
              <div>
                <div className="text-4xl font-bold">50+</div>
                <div className="text-gray-400 mt-1">Courses</div>
              </div>
              <div>
                <div className="text-4xl font-bold">20+</div>
                <div className="text-gray-400 mt-1">Workshops</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
