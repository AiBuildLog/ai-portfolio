import { ExternalLink, Github, Calendar, Tag } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'FinanceFlow - Financial Management Platform',
      category: 'Web Application',
      description: 'A comprehensive financial management platform with real-time analytics, automated reporting, and intelligent insights. Features include budget tracking, expense categorization, investment portfolio management, and predictive financial forecasting.',
      image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Chart.js'],
      date: 'December 2023',
      role: 'Lead Developer & Designer',
      duration: '4 months',
      client: 'FinTech Startup',
      highlights: [
        'Reduced financial reporting time by 75%',
        'Achieved 99.9% uptime with optimized architecture',
        'Onboarded 10,000+ users in first 3 months',
        'Integrated with 15+ banking APIs'
      ],
      color: 'from-blue-500 to-cyan-500',
      demoUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'MindSpace - Mental Wellness App',
      category: 'Mobile Application',
      description: 'Mental wellness mobile application focusing on meditation, mood tracking, and personalized mindfulness exercises. Includes AI-powered mood analysis, guided meditation sessions, and a supportive community platform.',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tags: ['React Native', 'Firebase', 'AI/ML', 'Figma'],
      date: 'September 2023',
      role: 'UI/UX Designer & Developer',
      duration: '5 months',
      client: 'Healthcare Startup',
      highlights: [
        '4.8-star rating on App Store',
        'Featured in "Apps We Love" section',
        '50,000+ downloads in first 2 months',
        'Reduced user anxiety scores by 40%'
      ],
      color: 'from-purple-500 to-pink-500',
      demoUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'EcoMarket - Sustainable Marketplace',
      category: 'E-commerce Platform',
      description: 'Sustainable marketplace connecting eco-conscious consumers with ethical brands worldwide. Features include carbon footprint tracking, sustainability ratings, and blockchain-based supply chain verification.',
      image: 'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tags: ['Next.js', 'Tailwind CSS', 'Stripe', 'MongoDB', 'Blockchain'],
      date: 'July 2023',
      role: 'Full-Stack Developer',
      duration: '6 months',
      client: 'Green Commerce Inc.',
      highlights: [
        '$2M+ in transactions within 6 months',
        'Connected 500+ sustainable brands',
        'Offset 10,000+ tons of CO2',
        'Award for Best Sustainable Platform 2023'
      ],
      color: 'from-green-500 to-emerald-500',
      demoUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'TravelLux - Premium Travel Platform',
      category: 'Booking Platform',
      description: 'Premium travel booking experience with AI-powered recommendations and seamless itinerary planning. Features luxury hotel bookings, flight reservations, personalized travel guides, and virtual concierge services.',
      image: 'https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tags: ['Vue.js', 'Python', 'AWS', 'Design System'],
      date: 'April 2023',
      role: 'Senior Frontend Developer',
      duration: '5 months',
      client: 'Luxury Travel Agency',
      highlights: [
        'Increased bookings by 120%',
        'Average session time increased to 12 minutes',
        'Featured in TechCrunch',
        'Won Best Travel UX Award 2023'
      ],
      color: 'from-orange-500 to-red-500',
      demoUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'CodeCollab - Developer Collaboration Tool',
      category: 'Developer Tool',
      description: 'Real-time collaborative coding environment with integrated video chat and code review features. Includes pair programming capabilities, live code sharing, syntax highlighting for 50+ languages, and integrated terminal.',
      image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tags: ['React', 'WebRTC', 'Socket.io', 'Node.js', 'Docker'],
      date: 'January 2023',
      role: 'Technical Lead',
      duration: '7 months',
      client: 'EdTech Company',
      highlights: [
        '100,000+ developers using the platform',
        'Processing 1M+ collaborative sessions monthly',
        'Featured on Product Hunt #1',
        '15ms average latency globally'
      ],
      color: 'from-indigo-500 to-blue-500',
      demoUrl: '#',
      githubUrl: '#'
    },
    {
      title: 'FitTrack Pro - Fitness Tracking System',
      category: 'Mobile & Web Application',
      description: 'Comprehensive fitness tracking with workout plans, nutrition guidance, and progress analytics. Features include AI-powered personal trainer, meal planning, social fitness challenges, and wearable device integration.',
      image: 'https://images.pexels.com/photos/4164761/pexels-photo-4164761.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tags: ['React Native', 'Express', 'PostgreSQL', 'Health APIs'],
      date: 'October 2022',
      role: 'Lead Mobile Developer',
      duration: '6 months',
      client: 'Fitness Brand',
      highlights: [
        '200,000+ active users',
        'Average 4.7-star rating',
        'Users achieved 85% of fitness goals',
        'Integrated with 10+ wearable devices'
      ],
      color: 'from-red-500 to-orange-500',
      demoUrl: '#',
      githubUrl: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-[#1a1a2e]">
            Featured Projects
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A showcase of my best work across web development, mobile applications,
            and digital product design
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`bg-white rounded-3xl overflow-hidden border border-gray-200 hover:shadow-2xl transition-all duration-500 animate-fadeIn ${
                index % 2 === 0 ? '' : ''
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 0 ? '' : 'lg:grid-flow-dense'}`}>
                <div className={`relative h-[400px] lg:h-auto overflow-hidden ${index % 2 === 0 ? '' : 'lg:col-start-2'}`}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20`}></div>
                  <div className="absolute top-6 right-6 flex gap-3">
                    <a
                      href={project.demoUrl}
                      className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-lg"
                      title="View Demo"
                    >
                      <ExternalLink className="w-5 h-5 text-[#1a1a2e]" />
                    </a>
                    <a
                      href={project.githubUrl}
                      className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-lg"
                      title="View Code"
                    >
                      <Github className="w-5 h-5 text-[#1a1a2e]" />
                    </a>
                  </div>
                </div>

                <div className={`p-8 lg:p-12 flex flex-col justify-center ${index % 2 === 0 ? '' : 'lg:col-start-1'}`}>
                  <div className="space-y-6">
                    <div>
                      <span className="inline-block px-4 py-1 bg-[#4a90e2]/10 text-[#4a90e2] text-sm font-semibold rounded-full mb-4">
                        {project.category}
                      </span>
                      <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-4">
                        {project.title}
                      </h2>
                      <p className="text-gray-700 leading-relaxed text-lg">
                        {project.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-4 py-4 border-y border-gray-200">
                      <div>
                        <div className="text-sm text-gray-600">Role</div>
                        <div className="font-semibold text-[#1a1a2e]">{project.role}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Duration</div>
                        <div className="font-semibold text-[#1a1a2e]">{project.duration}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Client</div>
                        <div className="font-semibold text-[#1a1a2e]">{project.client}</div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-[#1a1a2e] mb-3">Key Highlights:</h3>
                      <ul className="grid grid-cols-1 gap-2">
                        {project.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start">
                            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.color} mr-3 mt-2`}></div>
                            <span className="text-gray-700">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-4 py-2 bg-[#f8f9fa] text-gray-700 text-sm font-medium rounded-full border border-gray-200 hover:border-[#4a90e2] hover:text-[#4a90e2] transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center text-sm text-gray-600 pt-2">
                      <Calendar className="w-4 h-4 mr-2" />
                      {project.date}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-r from-[#4a90e2] to-[#50c878] rounded-3xl p-12 text-white text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Have a project in mind?
          </h3>
          <p className="text-xl text-blue-50 mb-8 max-w-2xl mx-auto">
            Let's work together to create something exceptional that exceeds your expectations
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-[#1a1a2e] px-8 py-4 rounded-full font-semibold hover:bg-[#f8f9fa] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Start Your Project
          </a>
        </div>
      </div>
    </div>
  );
}
