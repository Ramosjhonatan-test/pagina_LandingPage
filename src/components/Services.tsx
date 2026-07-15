import { Palette, Code, BarChart, Smartphone, Globe, Shield } from 'lucide-react';

const services = [
  {
    icon: <Palette className="w-8 h-8 text-pink-400" />,
    title: "Diseño UI/UX",
    description: "Creamos interfaces hermosas e intuitivas que cautivan a tus usuarios desde el primer segundo."
  },
  {
    icon: <Code className="w-8 h-8 text-blue-400" />,
    title: "Desarrollo Web",
    description: "Sitios rápidos, seguros y escalables construidos con las tecnologías más modernas."
  },
  {
    icon: <Smartphone className="w-8 h-8 text-purple-400" />,
    title: "Apps Móviles",
    description: "Experiencias nativas y multiplataforma diseñadas para el mundo móvil de hoy."
  },
  {
    icon: <BarChart className="w-8 h-8 text-green-400" />,
    title: "Marketing Digital",
    description: "Estrategias basadas en datos para hacer crecer tu marca y alcanzar tus objetivos."
  },
  {
    icon: <Globe className="w-8 h-8 text-yellow-400" />,
    title: "SEO Avanzado",
    description: "Posicionamos tu negocio en los primeros resultados de búsqueda orgánicamente."
  },
  {
    icon: <Shield className="w-8 h-8 text-red-400" />,
    title: "Ciberseguridad",
    description: "Protegemos tus activos digitales con los más altos estándares de seguridad."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Nuestros Servicios</h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Ofrecemos soluciones integrales para llevar tu negocio al siguiente nivel digital.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group p-8 rounded-3xl backdrop-blur-md bg-white/5 border border-white/10 hover:border-white/20 transition-all hover:-translate-y-2 hover:bg-white/10 shadow-xl"
            >
              <div className="mb-6 p-4 bg-white/5 rounded-2xl inline-block group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
