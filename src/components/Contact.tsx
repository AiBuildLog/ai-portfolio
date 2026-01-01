import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      content: 'alex.morgan@example.com',
      link: 'mailto:alex.morgan@example.com'
    },
    {
      icon: Phone,
      title: 'Phone',
      content: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: MapPin,
      title: 'Location',
      content: 'San Francisco, CA',
      link: null
    },
  ];

  return (
    <section id="contact" className="py-32 bg-gradient-to-br from-[#f8f9fa] to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl md:text-6xl font-bold text-[#1a1a2e]">
            Let's Connect
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how we can work together
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8 animate-slideInLeft">
            <div className="space-y-6">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                const content = info.link ? (
                  <a
                    href={info.link}
                    className="text-gray-600 hover:text-[#4a90e2] transition-colors"
                  >
                    {info.content}
                  </a>
                ) : (
                  <span className="text-gray-600">{info.content}</span>
                );

                return (
                  <div key={info.title} className="flex items-start space-x-4">
                    <div className="bg-[#4a90e2] p-3 rounded-2xl text-white">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1a1a2e] mb-1">
                        {info.title}
                      </h3>
                      {content}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-gradient-to-br from-[#1a1a2e] to-[#2c2c54] rounded-3xl p-8 text-white mt-8">
              <h3 className="text-2xl font-bold mb-4">
                Why work with me?
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-[#4a90e2] rounded-full mr-3 mt-2"></div>
                  <span>8+ years of industry experience</span>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-[#4a90e2] rounded-full mr-3 mt-2"></div>
                  <span>Proven track record of successful projects</span>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-[#4a90e2] rounded-full mr-3 mt-2"></div>
                  <span>Fast turnaround and excellent communication</span>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 bg-[#4a90e2] rounded-full mr-3 mt-2"></div>
                  <span>Dedicated to delivering exceptional results</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="animate-slideInRight">
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-xl space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-[#1a1a2e] mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#4a90e2] focus:outline-none focus:ring-2 focus:ring-[#4a90e2]/20 transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-[#1a1a2e] mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#4a90e2] focus:outline-none focus:ring-2 focus:ring-[#4a90e2]/20 transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-[#1a1a2e] mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#4a90e2] focus:outline-none focus:ring-2 focus:ring-[#4a90e2]/20 transition-all resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#1a1a2e] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#2c2c54] transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <span>Send Message</span>
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
