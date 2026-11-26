import { placementHistory } from '../data';
import { motion } from 'motion/react';

export default function PlacementHistory() {
  return (
    <section id="history" className="py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Placement History</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A track record of consistent growth and outstanding opportunities for our BCA graduates.
          </p>
        </div>

        <div className="overflow-x-auto shadow-sm ring-1 ring-black ring-opacity-5 rounded-2xl">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="py-4 pl-6 pr-3 text-left text-sm font-semibold text-gray-900 rounded-tl-2xl">Batch</th>
                <th scope="col" className="px-3 py-4 text-left text-sm font-semibold text-gray-900">Students Placed</th>
                <th scope="col" className="px-3 py-4 text-left text-sm font-semibold text-gray-900">Highest Package</th>
                <th scope="col" className="px-3 py-4 text-left text-sm font-semibold text-gray-900 rounded-tr-2xl">Average Package</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {placementHistory.map((item, index) => (
                <motion.tr 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-gray-900">{item.batch}</td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600">{item.studentsPlaced}</td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-green-600">{item.highestPackage}</td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-primary-600">{item.averagePackage}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-400 mt-4 text-center">
          Note: Batch-wise statistics are sample data based on overall university performance indicators.
        </p>
      </div>
    </section>
  );
}
