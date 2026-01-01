import { ArrowRight, Award, Code, Users, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const highlights = [
    {
      icon: Code,
      title: '50+ Projects',
      description: 'Successfully delivered'
    },
    {
      icon: Award,
      title: '15+ Awards',
      description: 'Industry recognition'
    },
    {
      icon: Users,
      title: '30+ Clients',
      description: 'Worldwide partnerships'
    },
    {
      icon: Briefcase,
      title: '8+ Years',
      description: 'Professional experience'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#f8f9fa] via-white to-[#e8f4f8]"></div>

        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#4a90e2] rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#50c878] rounded-full filter blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6 md:space-y-8 animate-slideInLeft">
              <div className="space-y-4">
                <div className="inline-block bg-[#4a90e2]/10 text-[#4a90e2] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold">
                  Available for Freelance
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-[#1a1a2e] leading-tight">
                  Alex Morgan
                </h1>
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-[#4a90e2]">
                  Product Designer & Developer
                </h2>
                <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
                  I craft exceptional digital experiences that combine stunning design
                  with powerful functionality. Specializing in UI/UX design, web development,
                  and creative solutions that drive business growth.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/projects"
                  className="group bg-[#1a1a2e] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#2c2c54] transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/contact"
                  className="group border-2 border-[#1a1a2e] text-[#1a1a2e] px-8 py-4 rounded-full font-semibold hover:bg-[#1a1a2e] hover:text-white transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>Get In Touch</span>
                </Link>
              </div>

              <div className="flex gap-6 pt-4">
                <a href="#" className="text-gray-600 hover:text-[#4a90e2] transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-600 hover:text-[#4a90e2] transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-600 hover:text-[#4a90e2] transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div className="relative animate-slideInRight mt-8 lg:mt-0">
              <div className="relative px-8 lg:px-0">
                <div className="absolute inset-0 bg-gradient-to-br from-[#4a90e2] to-[#50c878] rounded-3xl transform rotate-3"></div>
                <img
                  src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Creative workspace"
                  className="relative rounded-3xl shadow-2xl w-full h-[400px] sm:h-[500px] lg:h-[600px] object-cover"
                />
                <div className="absolute bottom-2 left-2 sm:-bottom-6 sm:-left-6 bg-white p-4 sm:p-6 rounded-2xl shadow-xl">
                  <div className="flex items-center space-x-2 sm:space-x-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#4a90e2] rounded-full flex items-center justify-center">
                      <Award className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-bold text-[#1a1a2e]">98%</div>
                      <div className="text-xs sm:text-sm text-gray-600">Satisfaction</div>
                    </div>
                  </div>
                </div>
                <div className="absolute top-2 right-2 sm:-top-6 sm:-right-6 bg-white p-3 sm:p-4 rounded-2xl shadow-xl">
                  <div className="text-2xl sm:text-3xl font-bold text-[#1a1a2e]">8+</div>
                  <div className="text-xs sm:text-sm text-gray-600">Years Exp.</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mt-12 sm:mt-16 md:mt-20 lg:mt-24">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="text-center space-y-2 sm:space-y-3 p-4 sm:p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-fadeIn"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="inline-flex p-2 sm:p-3 bg-[#4a90e2]/10 rounded-xl">
                    <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-[#4a90e2]" />
                  </div>
                  <div className="text-lg sm:text-xl md:text-2xl font-bold text-[#1a1a2e]">{item.title}</div>
                  <div className="text-xs sm:text-sm md:text-base text-gray-600">{item.description}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#1a1a2e] to-[#2c2c54]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to bring your ideas to life?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's collaborate on your next project and create something extraordinary together
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white text-[#1a1a2e] px-8 py-4 rounded-full font-semibold hover:bg-[#f8f9fa] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Start a Project
          </Link>
        </div>
      </section>
    </div>
  );
}
