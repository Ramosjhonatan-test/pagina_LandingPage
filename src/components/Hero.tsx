import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-blue-600/30 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-medium text-blue-200">Innovación en cada pixel</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight leading-tight">
            Creamos Experiencias <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500">
              Digitales de Impacto
            </span>
          </h1>

          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Transformamos tus ideas en soluciones tecnológicas modernas con el mejor diseño glassmorphism y una experiencia de usuario inigualable.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold flex items-center group transition-all hover:scale-105">
              Empezar Proyecto
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="backdrop-blur-md bg-white/5 border border-white/10 text-white px-8 py-4 rounded-2xl font-bold transition-all hover:bg-white/10">
              Ver Portfolio
            </button>
          </div>
        </motion.div>

        {/* Hero Image Mockup (Glassy) */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 relative mx-auto max-w-5xl"
        >
          <div className="backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-4 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200" 
              alt="Dashboard Preview" 
              className="rounded-2xl w-full h-auto opacity-80"
            />
          </div>
          {/* Floating elements */}
          <div className="absolute -top-10 -right-10 hidden lg:block backdrop-blur-2xl bg-white/10 border border-white/20 p-6 rounded-2xl shadow-xl animate-bounce-slow">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <Sparkles className="text-white" />
              </div>
              <div>
                <p className="text-white font-bold">+99%</p>
                <p className="text-white/60 text-xs">Satisfacción</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
