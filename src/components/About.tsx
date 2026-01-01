export default function About() {
  const skills = [
    { category: 'Design', items: ['UI/UX Design', 'Product Design', 'Prototyping', 'Design Systems'] },
    { category: 'Development', items: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS'] },
    { category: 'Tools', items: ['Figma', 'Adobe Creative Suite', 'Git', 'Webflow'] },
  ];

  return (
    <section id="about" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6 animate-slideInLeft">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-6xl font-bold text-[#1a1a2e]">
                Hi, I'm Alex Morgan
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                A passionate designer and developer with 8+ years of experience creating
                digital products that combine beautiful aesthetics with seamless functionality.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <p className="text-gray-600 leading-relaxed">
                I believe in the power of simplicity and attention to detail. My approach
                focuses on understanding user needs and translating them into intuitive,
                elegant solutions that exceed expectations.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Currently working with startups and established companies to build
                next-generation digital experiences that drive business growth and
                user satisfaction.
              </p>
            </div>

            <div className="pt-6">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-block bg-[#4a90e2] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#357abd] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Let's Work Together
              </a>
            </div>
          </div>

          <div className="space-y-8 animate-slideInRight">
            <div className="bg-gradient-to-br from-[#f8f9fa] to-white p-8 rounded-3xl border border-gray-200">
              {skills.map((skillGroup, index) => (
                <div
                  key={skillGroup.category}
                  className={`${index !== 0 ? 'mt-8 pt-8 border-t border-gray-200' : ''}`}
                >
                  <h3 className="text-xl font-bold text-[#1a1a2e] mb-4">
                    {skillGroup.category}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {skillGroup.items.map((item) => (
                      <span
                        key={item}
                        className="bg-white px-4 py-2 rounded-full text-sm font-medium text-gray-700 border border-gray-200 hover:border-[#4a90e2] hover:text-[#4a90e2] transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-[#1a1a2e] p-6 rounded-2xl text-white">
                <div className="text-3xl font-bold">98%</div>
                <div className="text-gray-400 mt-2">Client Satisfaction</div>
              </div>
              <div className="bg-[#4a90e2] p-6 rounded-2xl text-white">
                <div className="text-3xl font-bold">15+</div>
                <div className="text-blue-100 mt-2">Awards Won</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
