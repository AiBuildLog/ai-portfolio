import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f8f9fa] to-white pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="text-center space-y-8 animate-fadeIn">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-[#1a1a2e] leading-tight">
              Crafting Digital
              <br />
              <span className="text-[#4a90e2]">Experiences</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              A product designer and creative developer focused on building beautiful,
              functional interfaces that users love.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group bg-[#1a1a2e] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#2c2c54] transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <span>View My Work</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group border-2 border-[#1a1a2e] text-[#1a1a2e] px-8 py-4 rounded-full font-semibold hover:bg-[#1a1a2e] hover:text-white transition-all duration-300 flex items-center space-x-2"
            >
              <span>Get In Touch</span>
            </a>
          </div>

          <div className="pt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#1a1a2e]">50+</div>
              <div className="text-gray-600 mt-2">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#1a1a2e]">8+</div>
              <div className="text-gray-600 mt-2">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#1a1a2e]">30+</div>
              <div className="text-gray-600 mt-2">Happy Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
