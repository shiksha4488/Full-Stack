export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img 
                src="https://www.gla.ac.in/images-home/mathura-campus.webp" 
                alt="GLA University Mathura Campus" 
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">About GLA University</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              GLA University, located in Mathura, is renowned for its academic excellence and state-of-the-art infrastructure. Our Bachelor of Computer Applications (BCA) program is designed to create innovative tech professionals.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              With a strong focus on practical learning, industry exposure, and holistic development, we ensure our graduates are well-equipped to meet the dynamic challenges of the global IT industry. Our alumni network spans across top multinational corporations, reflecting our commitment to quality education.
            </p>
            <div className="flex gap-4">
              <div className="border-l-4 border-primary-600 pl-4">
                <p className="text-2xl font-bold text-gray-900">20+ Years</p>
                <p className="text-sm text-gray-500">of Academic Excellence</p>
              </div>
              <div className="border-l-4 border-primary-600 pl-4">
                <p className="text-2xl font-bold text-gray-900">NAAC A+</p>
                <p className="text-sm text-gray-500">Accredited University</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
