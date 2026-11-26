import { topRecruiters } from '../data';

export default function Recruiters() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-2">Our Top Recruiters</h2>
          <p className="text-gray-500">Leading companies that hire our talented BCA graduates</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {topRecruiters.map((company, index) => (
            <div 
              key={index}
              className="px-6 py-3 bg-gray-50 border border-gray-100 rounded-full text-gray-700 font-medium hover:bg-primary-50 hover:text-primary-700 hover:border-primary-100 transition-colors shadow-sm"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
