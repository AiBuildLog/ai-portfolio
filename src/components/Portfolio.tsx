import { ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const projects = [
    {
      title: 'FinanceFlow',
      category: 'Web Application',
      description: 'A comprehensive financial management platform with real-time analytics and automated reporting.',
      image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tags: ['React', 'TypeScript', 'Node.js'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'MindSpace',
      category: 'Mobile App Design',
      description: 'Mental wellness app focusing on meditation, mood tracking, and personalized mindfulness exercises.',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tags: ['UI/UX', 'Figma', 'Prototyping'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'EcoMarket',
      category: 'E-commerce Platform',
      description: 'Sustainable marketplace connecting eco-conscious consumers with ethical brands worldwide.',
      image: 'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tags: ['Next.js', 'Tailwind', 'Stripe'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'TravelLux',
      category: 'Booking Platform',
      description: 'Premium travel booking experience with AI-powered recommendations and seamless itinerary planning.',
      image: 'https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tags: ['Vue.js', 'Design System', 'API'],
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'CodeCollab',
      category: 'Developer Tool',
      description: 'Real-time collaborative coding environment with integrated video chat and code review features.',
      image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tags: ['WebRTC', 'Socket.io', 'React'],
      color: 'from-indigo-500 to-blue-500'
    },
    {
      title: 'FitTrack Pro',
      category: 'Fitness App',
      description: 'Comprehensive fitness tracking with workout plans, nutrition guidance, and progress analytics.',
      image: 'https://images.pexels.com/photos/4164761/pexels-photo-4164761.jpeg?auto=compress&cs=tinysrgb&w=1200',
      tags: ['React Native', 'Mobile', 'Health'],
      color: 'from-red-500 to-orange-500'
    },
  ];

  return (
    <section id="work" className="py-32 bg-gradient-to-br from-[#f8f9fa] to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl md:text-6xl font-bold text-[#1a1a2e]">
            Featured Work
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A selection of projects that showcase my expertise in design and development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fadeIn"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ExternalLink className="w-5 h-5 text-[#1a1a2e]" />
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <div className="text-sm text-[#4a90e2] font-semibold mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-bold text-[#1a1a2e] mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-[#f8f9fa] text-gray-700 px-3 py-1 rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-block border-2 border-[#1a1a2e] text-[#1a1a2e] px-8 py-4 rounded-full font-semibold hover:bg-[#1a1a2e] hover:text-white transition-all duration-300"
          >
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
}
