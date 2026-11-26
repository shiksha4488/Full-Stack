export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-white p-1.5 rounded-xl">
                <img src="https://upload.wikimedia.org/wikipedia/en/4/42/GLA_University_logo.png" alt="GLA University Logo" className="h-10 w-auto" />
              </div>
              <div>
                <span className="block font-display font-bold text-xl leading-none">GLA University</span>
                <span className="block text-sm font-medium text-gray-400 mt-1">BCA Alumni Portal</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering students to achieve their full potential and connecting our global network of successful alumni.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4 font-display">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-400 hover:text-white transition-colors text-sm">About University</a></li>
              <li><a href="#highlights" className="text-gray-400 hover:text-white transition-colors text-sm">Placement Highlights</a></li>
              <li><a href="#history" className="text-gray-400 hover:text-white transition-colors text-sm">Placement History</a></li>
              <li><a href="#directory" className="text-gray-400 hover:text-white transition-colors text-sm">Alumni Directory</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4 font-display">Contact Us</h4>
            <address className="not-italic text-sm text-gray-400 space-y-2">
              <p>GLA University,</p>
              <p>17km Stone, NH-2, Mathura-Delhi Road</p>
              <p>P.O. Chaumuhan, Mathura-281 406 (U.P.) INDIA</p>
              <p className="pt-2">Email: info@gla.ac.in</p>
              <p>Phone: +91-XXX-XXXXXXX</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} GLA University. All rights reserved.
          </p>
          <div className="text-gray-500 text-sm">
            Developed for BCA Students
          </div>
        </div>
      </div>
    </footer>
  );
}
