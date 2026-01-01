import { Code, Database, Layout, Server, Tool, Palette, Users, MessageSquare, Target, Lightbulb, Clock, TrendingUp } from 'lucide-react';

export default function Skills() {
  const technicalSkills = [
    {
      category: 'Frontend Development',
      icon: Layout,
      color: 'from-blue-500 to-cyan-500',
      skills: [
        { name: 'React / React Native', level: 95, proficiency: 'Advanced' },
        { name: 'TypeScript', level: 90, proficiency: 'Advanced' },
        { name: 'HTML5 & CSS3', level: 95, proficiency: 'Advanced' },
        { name: 'Tailwind CSS', level: 90, proficiency: 'Advanced' },
        { name: 'Vue.js', level: 80, proficiency: 'Intermediate' },
        { name: 'Next.js', level: 85, proficiency: 'Advanced' }
      ]
    },
    {
      category: 'Backend Development',
      icon: Server,
      color: 'from-green-500 to-emerald-500',
      skills: [
        { name: 'Node.js', level: 85, proficiency: 'Advanced' },
        { name: 'Express.js', level: 85, proficiency: 'Advanced' },
        { name: 'Python', level: 75, proficiency: 'Intermediate' },
        { name: 'REST APIs', level: 90, proficiency: 'Advanced' },
        { name: 'GraphQL', level: 70, proficiency: 'Intermediate' },
        { name: 'Microservices', level: 75, proficiency: 'Intermediate' }
      ]
    },
    {
      category: 'Database & Cloud',
      icon: Database,
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'PostgreSQL', level: 85, proficiency: 'Advanced' },
        { name: 'MongoDB', level: 80, proficiency: 'Advanced' },
        { name: 'Supabase', level: 90, proficiency: 'Advanced' },
        { name: 'Firebase', level: 85, proficiency: 'Advanced' },
        { name: 'AWS', level: 70, proficiency: 'Intermediate' },
        { name: 'Docker', level: 75, proficiency: 'Intermediate' }
      ]
    },
    {
      category: 'Design & Tools',
      icon: Palette,
      color: 'from-orange-500 to-red-500',
      skills: [
        { name: 'Figma', level: 95, proficiency: 'Advanced' },
        { name: 'Adobe XD', level: 85, proficiency: 'Advanced' },
        { name: 'Photoshop', level: 80, proficiency: 'Advanced' },
        { name: 'Illustrator', level: 75, proficiency: 'Intermediate' },
        { name: 'Sketch', level: 70, proficiency: 'Intermediate' },
        { name: 'Webflow', level: 85, proficiency: 'Advanced' }
      ]
    }
  ];

  const softSkills = [
    {
      icon: Users,
      title: 'Team Leadership',
      description: 'Leading cross-functional teams to deliver exceptional results',
      level: 90,
      color: 'bg-blue-500'
    },
    {
      icon: MessageSquare,
      title: 'Communication',
      description: 'Clear, effective communication with stakeholders and team members',
      level: 95,
      color: 'bg-green-500'
    },
    {
      icon: Target,
      title: 'Problem Solving',
      description: 'Analytical thinking to tackle complex technical challenges',
      level: 92,
      color: 'bg-purple-500'
    },
    {
      icon: Lightbulb,
      title: 'Creative Thinking',
      description: 'Innovative solutions that push boundaries and exceed expectations',
      level: 88,
      color: 'bg-orange-500'
    },
    {
      icon: Clock,
      title: 'Time Management',
      description: 'Efficient prioritization and deadline management',
      level: 90,
      color: 'bg-cyan-500'
    },
    {
      icon: TrendingUp,
      title: 'Adaptability',
      description: 'Quick learner, embracing new technologies and methodologies',
      level: 93,
      color: 'bg-pink-500'
    }
  ];

  const getProficiencyColor = (level: number) => {
    if (level >= 85) return 'text-green-600';
    if (level >= 70) return 'text-blue-600';
    return 'text-orange-600';
  };

  return (
    <div className="min-h-screen bg-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-[#1a1a2e]">
            Skills & Expertise
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive overview of my technical capabilities and professional soft skills
            developed over 8+ years of experience
          </p>
        </div>

        <div className="space-y-16">
          <div>
            <h2 className="text-3xl font-bold text-[#1a1a2e] mb-8 flex items-center">
              <Code className="w-8 h-8 mr-3 text-[#4a90e2]" />
              Technical Skills
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {technicalSkills.map((category, index) => {
                const Icon = category.icon;
                return (
                  <div
                    key={category.category}
                    className="bg-white border border-gray-200 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 animate-fadeIn"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center space-x-4 mb-6">
                      <div className={`p-3 bg-gradient-to-br ${category.color} rounded-2xl`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-[#1a1a2e]">
                        {category.category}
                      </h3>
                    </div>

                    <div className="space-y-5">
                      {category.skills.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium text-gray-700">{skill.name}</span>
                            <span className={`text-sm font-semibold ${getProficiencyColor(skill.level)}`}>
                              {skill.proficiency}
                            </span>
                          </div>
                          <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className={`absolute top-0 left-0 h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 ease-out`}
                              style={{ width: `${skill.level}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-12">
            <h2 className="text-3xl font-bold text-[#1a1a2e] mb-8 flex items-center">
              <Users className="w-8 h-8 mr-3 text-[#4a90e2]" />
              Soft Skills
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {softSkills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <div
                    key={skill.title}
                    className="bg-gradient-to-br from-[#f8f9fa] to-white p-8 rounded-3xl border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-fadeIn"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className={`inline-flex p-4 ${skill.color} rounded-2xl text-white mb-4`}>
                      <Icon className="w-8 h-8" />
                    </div>

                    <h3 className="text-xl font-bold text-[#1a1a2e] mb-2">
                      {skill.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {skill.description}
                    </p>

                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Proficiency</span>
                        <span className="text-sm font-bold text-[#1a1a2e]">{skill.level}%</span>
                      </div>
                      <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`absolute top-0 left-0 h-full ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#4a90e2] to-[#50c878] rounded-3xl p-12 text-white text-center mt-16">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Continuously Learning & Growing
            </h3>
            <p className="text-xl text-blue-50 mb-8 max-w-3xl mx-auto">
              I'm committed to staying current with the latest technologies and best practices
              through continuous learning and professional development
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div>
                <div className="text-4xl font-bold">25+</div>
                <div className="text-blue-100 mt-1">Certifications</div>
              </div>
              <div>
                <div className="text-4xl font-bold">100+</div>
                <div className="text-blue-100 mt-1">Courses Completed</div>
              </div>
              <div>
                <div className="text-4xl font-bold">15+</div>
                <div className="text-blue-100 mt-1">Technologies Mastered</div>
              </div>
              <div>
                <div className="text-4xl font-bold">500+</div>
                <div className="text-blue-100 mt-1">Hours Learning</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
