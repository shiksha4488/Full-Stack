/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Highlights from './components/Highlights';
import Recruiters from './components/Recruiters';
import PlacementHistory from './components/PlacementHistory';
import AlumniDirectory from './components/AlumniDirectory';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans selection:bg-primary-100 selection:text-primary-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Highlights />
        <Recruiters />
        <PlacementHistory />
        <AlumniDirectory />
      </main>
      <Footer />
    </div>
  );
}
