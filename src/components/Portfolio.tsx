import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "E-commerce Premium",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Fintech Dashboard",
    category: "UI/UX App",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Branding Corporativo",
    category: "Identity",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Social Media Platform",
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800",
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 bg-slate-900/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-4xl font-bold text-white mb-4">Nuestro Portfolio</h2>
            <p className="text-slate-400 max-w-xl text-lg">
              Echa un vistazo a algunos de nuestros trabajos más recientes.
            </p>
          </div>
          <button className="text-blue-400 font-bold hover:text-blue-300 transition-colors flex items-center">
            Ver todos los proyectos <ExternalLink className="ml-2 w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="relative group overflow-hidden rounded-3xl backdrop-blur-md bg-white/5 border border-white/10"
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent opacity-90 transition-opacity" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <span className="text-blue-400 text-sm font-bold tracking-widest uppercase mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
