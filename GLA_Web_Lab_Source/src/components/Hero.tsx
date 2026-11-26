import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-24 pb-32">
      <div className="absolute inset-0 bg-[url('https://www.gla.ac.in/images-home/mathura-campus.webp')] bg-cover bg-center opacity-[0.07]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary-50 text-primary-700 text-sm font-semibold tracking-wide mb-6">
              Welcome to the Official Portal
            </span>
            <h1 className="text-5xl md:text-6xl font-display font-extrabold text-gray-900 tracking-tight mb-8">
              Empowering the Next Generation of <span className="text-primary-600">Tech Leaders</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
              Discover the incredible journeys of GLA University BCA alumni. Explore placement records, top recruiters, and connect with our growing network of professionals.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#directory" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-medium rounded-xl text-white bg-primary-600 hover:bg-primary-700 transition-colors shadow-sm hover:shadow-md">
                <Users className="w-5 h-5 mr-2" />
                View Alumni Directory
              </a>
              <a href="#history" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border border-gray-200 text-base font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 hover:border-gray-300 transition-colors shadow-sm">
                <BookOpen className="w-5 h-5 mr-2" />
                Explore Placement History
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
