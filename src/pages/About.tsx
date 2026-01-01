import { Briefcase, Heart, Target, Zap, Award, Users } from 'lucide-react';

export default function About() {
  const experience = [
    {
      title: 'Senior Product Designer',
      company: 'TechCorp Inc.',
      period: '2020 - Present',
      location: 'San Francisco, CA',
      description: 'Leading design initiatives for enterprise SaaS products, managing a team of 5 designers, and establishing design systems that improved development efficiency by 40%.',
      achievements: [
        'Led redesign of flagship product, increasing user engagement by 65%',
        'Established company-wide design system adopted by 100+ developers',
        'Mentored 8 junior designers to senior positions'
      ]
    },
    {
      title: 'Lead UI/UX Designer',
      company: 'Digital Innovations',
      period: '2017 - 2020',
      location: 'San Francisco, CA',
      description: 'Spearheaded design for multiple client projects, from startups to Fortune 500 companies, delivering solutions that consistently exceeded client expectations.',
      achievements: [
        'Delivered 30+ successful projects across various industries',
        'Achieved 98% client satisfaction rating',
        'Won 5 industry awards for design excellence'
      ]
    },
    {
      title: 'Frontend Developer & Designer',
      company: 'Creative Studio',
      period: '2014 - 2017',
      location: 'Oakland, CA',
      description: 'Developed and designed responsive web applications, collaborating with cross-functional teams to deliver pixel-perfect implementations.',
      achievements: [
        'Built 50+ responsive websites and web applications',
        'Reduced page load times by 60% through optimization',
        'Implemented accessibility standards achieving WCAG 2.1 AA compliance'
      ]
    }
  ];

  const values = [
    {
      icon: Heart,
      title: 'User-Centric Design',
      description: 'Every decision starts with understanding user needs and creating solutions that genuinely improve their lives.'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Constantly exploring new technologies and methodologies to deliver cutting-edge solutions.'
    },
    {
      icon: Target,
      title: 'Attention to Detail',
      description: 'Obsessing over every pixel and interaction to ensure a polished, professional end product.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Believing in the power of teamwork and open communication to achieve extraordinary results.'
    }
  ];

  const approach = [
    {
      number: '01',
      title: 'Research & Discovery',
      description: 'Understanding the problem space, user needs, and business objectives through thorough research and stakeholder interviews.'
    },
    {
      number: '02',
      title: 'Strategy & Planning',
      description: 'Developing a comprehensive strategy and project roadmap that aligns with goals and ensures successful execution.'
    },
    {
      number: '03',
      title: 'Design & Prototype',
      description: 'Creating wireframes, mockups, and interactive prototypes to visualize and test solutions before development.'
    },
    {
      number: '04',
      title: 'Development & Testing',
      description: 'Building the solution with clean, maintainable code while conducting rigorous testing to ensure quality.'
    },
    {
      number: '05',
      title: 'Launch & Iterate',
      description: 'Deploying the product and continuously gathering feedback to refine and improve the user experience.'
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-6 animate-slideInLeft">
            <h1 className="text-5xl md:text-6xl font-bold text-[#1a1a2e]">
              About Me
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              I'm Alex Morgan, a passionate product designer and developer based in San Francisco
              with over 8 years of experience creating digital products that users love.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              My journey began with a fascination for how technology can solve real-world problems
              and improve people's lives. Today, I combine design thinking with technical expertise
              to build products that are not only beautiful but also functional and scalable.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              I believe in the power of simplicity, attention to detail, and user-centered design.
              My approach focuses on understanding the 'why' behind every project, ensuring that
              solutions are grounded in real user needs and business objectives.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              When I'm not designing or coding, you'll find me exploring new coffee shops,
              hiking in the Bay Area, or contributing to open-source projects.
            </p>
          </div>

          <div className="relative animate-slideInRight">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Workspace"
                className="rounded-3xl shadow-2xl w-full h-[600px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#4a90e2] rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#1a1a2e]">15+</div>
                    <div className="text-sm text-gray-600">Awards Won</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="mb-20">
          <h2 className="text-4xl font-bold text-[#1a1a2e] mb-12 text-center">
            Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="text-center space-y-4 animate-fadeIn"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="inline-flex p-4 bg-[#4a90e2] rounded-2xl text-white">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1a1a2e]">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-4xl font-bold text-[#1a1a2e] mb-4 text-center">
            Professional Experience
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            Over 8 years of experience working with innovative companies and talented teams
          </p>

          <div className="space-y-8">
            {experience.map((exp, index) => (
              <div
                key={exp.title}
                className="bg-gradient-to-br from-[#f8f9fa] to-white rounded-3xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300 animate-fadeIn"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-[#1a1a2e] mb-2">{exp.title}</h3>
                    <p className="text-lg text-[#4a90e2] font-semibold">{exp.company}</p>
                    <p className="text-gray-600">{exp.location}</p>
                  </div>
                  <div className="mt-2 md:mt-0">
                    <span className="inline-block px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-full font-semibold">
                      {exp.period}
                    </span>
                  </div>
                </div>

                <p className="text-gray-700 mb-4 leading-relaxed">{exp.description}</p>

                <div>
                  <h4 className="font-semibold text-[#1a1a2e] mb-2">Key Achievements:</h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement) => (
                      <li key={achievement} className="flex items-start">
                        <Briefcase className="w-5 h-5 text-[#4a90e2] mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-4xl font-bold text-[#1a1a2e] mb-4 text-center">
            My Approach
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            A proven methodology that delivers exceptional results
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {approach.map((step, index) => (
              <div
                key={step.number}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-fadeIn"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-5xl font-bold text-[#4a90e2] mb-4 opacity-30">
                  {step.number}
                </div>
                <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-20 bg-gradient-to-r from-[#1a1a2e] to-[#2c2c54] rounded-3xl p-12 text-white text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Let's work together
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-[#1a1a2e] px-8 py-4 rounded-full font-semibold hover:bg-[#f8f9fa] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </div>
  );
}
