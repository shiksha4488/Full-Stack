export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <img src="https://upload.wikimedia.org/wikipedia/en/4/42/GLA_University_logo.png" alt="GLA University Logo" className="h-12 w-auto" />
            <div className="hidden sm:block">
              <span className="block font-display font-bold text-xl text-gray-900 leading-none">GLA University</span>
              <span className="block text-sm font-medium text-primary-600 mt-1">BCA Alumni Portal</span>
            </div>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">About</a>
            <a href="#highlights" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Highlights</a>
            <a href="#history" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">History</a>
            <a href="#directory" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Alumni Directory</a>
          </div>
        </div>
      </div>
    </nav>
  );
}
