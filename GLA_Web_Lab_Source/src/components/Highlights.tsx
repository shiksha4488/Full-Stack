import { motion } from 'motion/react';
import { Award, Briefcase, GraduationCap, TrendingUp } from 'lucide-react';
import { highlights } from '../data';

export default function Highlights() {
  const cards = [
    {
      title: "Highest Package",
      value: highlights.highestPackage,
      icon: TrendingUp,
      color: "text-green-600",
      bg: "bg-green-50"
    },
    {
      title: "Average Package",
      value: highlights.averagePackage,
      icon: Award,
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      title: "Placement Offers",
      value: highlights.placementOffers,
      icon: Briefcase,
      color: "text-purple-600",
      bg: "bg-purple-50"
    },
    {
      title: "Top Recruiters",
      value: highlights.recruiters,
      icon: GraduationCap,
      color: "text-orange-600",
      bg: "bg-orange-50"
    }
  ];

  return (
    <section id="highlights" className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">University Placement Highlights</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our BCA students consistently secure positions at top tech companies worldwide, reflecting the quality of our curriculum and training.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
              >
                <div className={`inline-flex p-3 rounded-xl ${card.bg} ${card.color} mb-6`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-gray-500 font-medium text-sm mb-1">{card.title}</h3>
                <p className="text-3xl font-bold text-gray-900">{card.value}</p>
                <div className="absolute -bottom-4 -right-4 opacity-5">
                  <Icon className="w-32 h-32" />
                </div>
              </motion.div>
            );
          })}
        </div>
        
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 shadow-sm">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            Overall Placement Record: <strong className="text-gray-900">{highlights.placementRecord}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
