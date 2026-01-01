import { Palette, Code, Layers, Smartphone, Zap, TrendingUp } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Creating intuitive, beautiful interfaces that users love. From wireframes to high-fidelity prototypes.',
      features: ['User Research', 'Wireframing', 'Visual Design', 'Prototyping']
    },
    {
      icon: Code,
      title: 'Web Development',
      description: 'Building fast, responsive websites with modern technologies and best practices.',
      features: ['React & Vue', 'TypeScript', 'API Integration', 'Performance Optimization']
    },
    {
      icon: Smartphone,
      title: 'Mobile Design',
      description: 'Designing native and cross-platform mobile experiences that delight users.',
      features: ['iOS & Android', 'React Native', 'App Store Optimization', 'User Testing']
    },
    {
      icon: Layers,
      title: 'Design Systems',
      description: 'Creating scalable design systems that ensure consistency across all touchpoints.',
      features: ['Component Libraries', 'Documentation', 'Style Guides', 'Accessibility']
    },
    {
      icon: Zap,
      title: 'Brand Identity',
      description: 'Crafting memorable brand identities that resonate with your target audience.',
      features: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Marketing Materials']
    },
    {
      icon: TrendingUp,
      title: 'Consulting',
      description: 'Strategic guidance to help your product succeed in competitive markets.',
      features: ['Product Strategy', 'UX Audit', 'Team Training', 'Growth Planning']
    },
  ];

  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl md:text-6xl font-bold text-[#1a1a2e]">
            Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions to bring your digital vision to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group bg-gradient-to-br from-[#f8f9fa] to-white p-8 rounded-3xl border border-gray-200 hover:border-[#4a90e2] transition-all duration-500 hover:shadow-xl transform hover:-translate-y-2 animate-fadeIn"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-6">
                  <div className="inline-flex p-4 bg-[#4a90e2] rounded-2xl text-white group-hover:bg-[#1a1a2e] transition-colors duration-300">
                    <Icon className="w-8 h-8" />
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-[#1a1a2e] mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-[#4a90e2] rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-[#1a1a2e] to-[#2c2c54] rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to start your project?
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how I can help bring your vision to life with exceptional design and development
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-block bg-white text-[#1a1a2e] px-8 py-4 rounded-full font-semibold hover:bg-[#f8f9fa] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  );
}
