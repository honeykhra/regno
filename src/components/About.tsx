import React from 'react';
import { Users, Award, Clock, Target } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: Users, value: '50+', label: 'Happy Clients' },
    { icon: Award, value: '150+', label: 'Projects Completed' },
    { icon: Clock, value: '5+', label: 'Years Experience' },
    { icon: Target, value: '98%', label: 'Success Rate' }
  ];

  const values = [
    {
      title: 'Innovation First',
      description: 'We stay ahead of technology trends to deliver cutting-edge solutions that give you a competitive advantage.'
    },
    {
      title: 'Quality Focused',
      description: 'Every project undergoes rigorous testing and quality assurance to ensure exceptional performance and reliability.'
    },
    {
      title: 'Client Partnership',
      description: 'We believe in collaborative relationships, working closely with clients to understand and exceed their expectations.'
    },
    {
      title: 'Results Driven',
      description: 'Our strategies are built around measurable outcomes that directly impact your business growth and success.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            About <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Regno</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            A digital agency dedicated to transforming businesses through innovative technology and exceptional design
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="text-center group">
                <div className="inline-flex p-4 rounded-2xl bg-white shadow-lg group-hover:shadow-xl transition-shadow duration-300 mb-4">
                  <IconComponent className="h-8 w-8 text-blue-600 group-hover:scale-110 transition-transform duration-200" />
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-2">{stat.value}</div>
                <div className="text-slate-600 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* About Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold text-slate-900 mb-6">
              Crafting Digital Excellence Since 2019
            </h3>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Regno was founded with a simple mission: to help businesses unlock their full potential through innovative digital solutions. We combine strategic thinking with technical expertise to deliver results that matter.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Our team of passionate designers, developers, and strategists work collaboratively to create digital experiences that not only look stunning but also drive real business outcomes.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl">
              Meet Our Team
            </button>
          </div>
          
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-32 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg"></div>
                <div className="h-24 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl shadow-lg"></div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="h-24 bg-gradient-to-br from-orange-500 to-pink-600 rounded-2xl shadow-lg"></div>
                <div className="h-32 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl shadow-lg"></div>
              </div>
            </div>
            <div className="absolute inset-0 bg-white/10 rounded-3xl backdrop-blur-sm"></div>
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-3xl font-bold text-center text-slate-900 mb-12">Our Core Values</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <h4 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h4>
                <p className="text-slate-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;