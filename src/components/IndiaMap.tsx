import photo2 from '../assets/pexels-bijenamatya-36517201.jpg';
import photo3 from '../assets/images (3).jpeg';
import photo4 from '../assets/photo1.jpeg';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import { MapPin, X, Users, Target } from 'lucide-react';

const geoUrl = "https://raw.githubusercontent.com/deldersveld/topojson/master/countries/india/india-states.json";

const projects = [
  {
    id: 1,
    name: 'Rampur Education Initiative',
    state: 'Uttar Pradesh',
    coordinates: [80.9462, 26.8467] as [number, number], // Approx UP
    image: photo2,
    beneficiaries: 1200,
    progress: 85,
    description: 'Constructed 3 new schools and trained 45 local teachers. Introduced digital literacy programs for middle school students.'
  },
  {
    id: 2,
    name: 'Bhilwara Solar Farm',
    state: 'Rajasthan',
    coordinates: [74.6399, 25.3463] as [number, number], // Approx RJ
    image: photo3,
    beneficiaries: 850,
    progress: 100,
    description: 'Installed solar water pumps for 50 farming families, ensuring year-round water supply and doubling crop yields.'
  },
  {
    id: 3,
    name: 'Sundarbans Women Coop',
    state: 'West Bengal',
    coordinates: [88.3639, 22.5726] as [number, number], // Approx WB
    image: photo4,
    beneficiaries: 400,
    progress: 60,
    description: 'Established a handicraft cooperative enabling 400 women to achieve financial independence through fair-trade markets.'
  }
];

const IndiaMap = () => {
  const [activeProject, setActiveProject] = useState<any>(null);

  return (
    <section id="map" className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Our Footprint in <span className="font-serif text-primary font-normal italic">India</span>
          </h2>
          <p className="text-xl text-gray-600">
            Explore our active projects across the nation. Click on a location to see our impact.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center bg-cream rounded-3xl p-8 border border-gray-100 shadow-sm relative overflow-hidden">
          
          {/* Map Container */}
          <div className="w-full lg:w-3/5 h-[500px] bg-sky/5 rounded-2xl relative">
            <ComposableMap
              projection="geoMercator"
              projectionConfig={{
                scale: 800,
                center: [82.8, 22.5] // Center of India
              }}
              style={{ width: "100%", height: "100%" }}
            >
              <Geographies geography={geoUrl}>
                {({ geographies }) =>
                  geographies.map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill="#E2E8F0"
                      stroke="#FFFFFF"
                      strokeWidth={1}
                      style={{
                        default: { outline: 'none' },
                        hover: { fill: '#CBD5E1', outline: 'none' },
                        pressed: { fill: '#94A3B8', outline: 'none' },
                      }}
                    />
                  ))
                }
              </Geographies>

              {projects.map((project) => (
                <Marker key={project.id} coordinates={project.coordinates} onClick={() => setActiveProject(project)}>
                  <motion.g
                    whileHover={{ scale: 1.5 }}
                    className="cursor-pointer"
                  >
                    <circle cx={0} cy={0} r={8} fill="#2563EB" className="animate-pulse" />
                    <circle cx={0} cy={0} r={4} fill="#FFFFFF" />
                  </motion.g>
                </Marker>
              ))}
            </ComposableMap>
            
            {!activeProject && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none text-charcoal/40 font-medium flex flex-col items-center gap-2">
                <MapPin className="w-8 h-8 animate-bounce" />
                Select a project on the map
              </div>
            )}
          </div>

          {/* Project Details Panel */}
          <div className="w-full lg:w-2/5 h-[500px] relative">
            <AnimatePresence mode="wait">
              {activeProject ? (
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="h-full bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col border border-gray-100"
                >
                  <div className="h-48 relative shrink-0">
                    <img src={activeProject.image} alt={activeProject.name} className="w-full h-full object-cover" />
                    <button 
                      onClick={() => setActiveProject(null)}
                      className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/40 transition-colors"
                    >
                      <X size={20} />
                    </button>
                    <div className="absolute bottom-4 left-4 inline-block px-3 py-1 rounded-full bg-primary/80 backdrop-blur-md text-white text-xs font-semibold">
                      {activeProject.state}
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-2xl font-bold text-charcoal mb-4">{activeProject.name}</h3>
                    <p className="text-gray-600 mb-6 flex-1">
                      {activeProject.description}
                    </p>
                    
                    <div className="space-y-4 shrink-0">
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 text-gray-500 font-medium">
                          <Users size={16} className="text-primary" /> Beneficiaries
                        </span>
                        <span className="font-bold text-charcoal">{activeProject.beneficiaries}+</span>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="flex items-center gap-2 text-gray-500 font-medium">
                            <Target size={16} className="text-emerald" /> Project Progress
                          </span>
                          <span className="font-bold text-emerald">{activeProject.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${activeProject.progress}%` }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="bg-emerald h-full rounded-full"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="h-full bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 p-8 text-center">
                  <MapPin className="w-12 h-12 mb-4 opacity-50" />
                  <p className="text-lg font-medium">Interactive Map Data</p>
                  <p className="text-sm mt-2">Click on the pulsating markers to view specific project details and impact metrics.</p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default IndiaMap;
