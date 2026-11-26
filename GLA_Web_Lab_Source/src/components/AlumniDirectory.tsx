import { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import { alumniData } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function AlumniDirectory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBatch, setSelectedBatch] = useState<string>("All");

  const batches = ["All", ...Array.from(new Set(alumniData.map(a => a.batch))).sort().reverse()];

  const filteredAlumni = useMemo(() => {
    return alumniData.filter(alumnus => {
      const matchesSearch = alumnus.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            alumnus.company.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBatch = selectedBatch === "All" || alumnus.batch.toString() === selectedBatch;
      return matchesSearch && matchesBatch;
    });
  }, [searchQuery, selectedBatch]);

  return (
    <section id="directory" className="py-24 bg-gray-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Alumni Directory</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Connect with our successful graduates working across the globe.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search by name or company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm shadow-sm transition-shadow"
            />
          </div>
          
          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              className="block w-full md:w-auto pl-3 pr-10 py-3 text-base border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-xl bg-white shadow-sm border"
            >
              {batches.map(batch => (
                <option key={batch} value={batch}>
                  {batch === "All" ? "All Batches" : `Batch ${batch}`}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredAlumni.length > 0 ? (
              filteredAlumni.map((alumnus) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  key={alumnus.id}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{alumnus.name}</h3>
                      <p className="text-sm font-medium text-primary-600">Batch {alumnus.batch}</p>
                    </div>
                    <div className="bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
                      <span className="text-sm font-semibold text-gray-700">{alumnus.package} LPA</span>
                    </div>
                  </div>
                  
                  <div className="mt-auto">
                    <p className="text-sm text-gray-500 mb-1">Company</p>
                    <p className="text-base font-semibold text-gray-900 mb-3">{alumnus.company}</p>
                    
                    <p className="text-sm text-gray-500 mb-1">Role</p>
                    <p className="text-sm font-medium text-gray-800">{alumnus.jobRole}</p>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500 text-lg">No alumni found matching your criteria.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
