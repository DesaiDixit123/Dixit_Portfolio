/* eslint-disable react/prop-types */
import { motion } from 'framer-motion';
import { LuLightbulb, LuLayers, LuGlobe, LuChevronRight } from 'react-icons/lu';

const services = [
  {
    title: 'Concept',
    icon: <LuLightbulb className="w-8 h-8" />,
    description: 'Conceptualize Your Dream.',
    color: 'text-amber-600',
    points: [
      'Reviewing existing branding',
      'Audience & competitor research',
      'Developing core strategy'
    ]
  },
  {
    title: 'Design',
    icon: <LuLayers className="w-8 h-8" />,
    description: 'Craft a Stunning Design.',
    color: 'text-blue-600',
    points: [
      'Wireframes and prototypes',
      'Typography & color palettes',
      'Refining visual identity'
    ]
  },
  {
    title: 'Development',
    icon: <LuGlobe className="w-8 h-8" />,
    description: 'Bring it to Life.',
    color: 'text-emerald-600',
    points: [
      'Robust full stack architecture',
      'Responsive & interactive UI',
      'Thorough testing & launch'
    ]
  }
];

const ServiceBox = ({ title, description, points, icon, color, index }) => {
  return (
    <motion.div
      className="glass p-8 rounded-[2.5rem] border border-slate-200/60 hover:border-blue-500/30 transition-all duration-500 group shadow-xl shadow-blue-500/5"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className={`mb-6 p-4 rounded-2xl bg-white shadow-lg shadow-blue-500/5 inline-block ${color}`}>
        {icon}
      </div>
      <h2 className="text-2xl font-bold mb-2 text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{title}</h2>
      <p className="mb-6 text-slate-600 font-bold text-lg">{description}</p>

      <ul className="space-y-4">
        {points.map((point, i) => (
          <li key={i} className="flex items-center gap-3 text-slate-700">
            <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center">
              <LuChevronRight className="w-3 h-3 text-blue-600" />
            </div>
            <span className="text-sm font-semibold">{point}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

const ServicesSection = () => {
  return (
    <section className="min-h-screen pt-32 pb-20 px-6 relative overflow-hidden bg-white">
      {/* Background Accents */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-blue-500/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-emerald-500/5 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto max-w-7xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-slate-900">
            Your Vision <span className="text-gradient">Realized</span>
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto font-medium">
            A comprehensive approach to building digital products, from initial concept to final launch.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {services.map((service, index) => (
            <ServiceBox
              key={index}
              index={index}
              title={service.title}
              description={service.description}
              points={service.points}
              icon={service.icon}
              color={service.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
