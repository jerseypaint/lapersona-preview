import { motion } from "framer-motion";
import { HolographicCard } from "./glass-card";
import { 
  Cpu, 
  Zap, 
  Target, 
  Shield, 
  Headphones, 
  Award,
  Camera,
  Palette,
  Users,
  Bell
} from "lucide-react";

export default function RevolutionaryFeatures() {
  return (
    <section className="relative z-10 container mx-auto px-4 py-40">
      {/* Advanced Features Grid */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 2.2 }}
        className="mb-32"
      >
        <div className="text-center mb-24">
          <h3 className="text-5xl md:text-7xl font-thin text-white mb-8 tracking-[0.2em]">
            TRANSCENDENT FEATURES
          </h3>
          <div className="w-48 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-12"></div>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto font-extralight leading-relaxed">
            Experience capabilities that defy the laws of digital physics and redefine the boundaries of fashion intelligence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 max-w-8xl mx-auto">
          {[
            {
              icon: Camera,
              title: "Live Fashion Shows",
              description: "Attend exclusive runway shows from parallel fashion universes in real-time VR experiences",
              tech: "QUANTUM VR · TEMPORAL STREAMING"
            },
            {
              icon: Headphones,
              title: "Sonic Style Therapy",
              description: "AI-generated soundscapes that enhance your fashion sense through neural audio manipulation",
              tech: "NEURAL AUDIO · BRAINWAVE SYNC"
            },
            {
              icon: Users,
              title: "Collective Fashion Consciousness",
              description: "Connect with a global hive mind of fashion enthusiasts across infinite dimensions",
              tech: "HIVE MIND · QUANTUM NETWORKING"
            },
            {
              icon: Bell,
              title: "Prophetic Alerts",
              description: "Receive notifications about fashion events before they happen in our timeline",
              tech: "TEMPORAL MESSAGING · FUTURE SYNC"
            },
            {
              icon: Palette,
              title: "Chromatic Transcendence",
              description: "Experience colors that don't exist in human perception through advanced neural interfaces",
              tech: "IMPOSSIBLE COLORS · NEURAL INTERFACE"
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.0, delay: 2.4 + index * 0.15 }}
            >
              <HolographicCard className="p-8 group hover:scale-110 transition-all duration-700 bg-gradient-to-br from-black via-gray-900 to-gray-800 backdrop-blur-2xl border border-white/20 hover:border-white/60 shadow-2xl hover:shadow-white/40 relative overflow-hidden">
                {/* Futuristic background animation */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/2 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 transform skew-x-12 translate-x-full group-hover:translate-x-[-200%]"></div>
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-white/30 to-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-180 group-hover:scale-125 transition-all duration-700">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h4 className="text-xl font-extralight text-white mb-4 tracking-wide leading-tight">
                    {feature.title}
                  </h4>
                  
                  <p className="text-gray-400 leading-relaxed mb-6 text-sm font-light">
                    {feature.description}
                  </p>
                  
                  <div className="text-white text-xs opacity-60 font-extralight tracking-[0.15em]">
                    {feature.tech}
                  </div>
                </div>
              </HolographicCard>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Ultra-Advanced Technology Grid */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 2.8 }}
      >
        <div className="text-center mb-20">
          <h3 className="text-4xl md:text-6xl font-thin text-white mb-6 tracking-[0.3em]">
            IMPOSSIBLE ARCHITECTURES
          </h3>
          <div className="w-40 h-px bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-10"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 max-w-7xl mx-auto">
          {[
            {
              icon: Cpu,
              title: "Quantum Processing Core",
              description: "Computation that exists outside space-time, processing infinite fashion possibilities simultaneously across parallel universes.",
              specs: ["∞ THz Processing", "Quantum Entanglement", "Parallel Reality Access", "Time-Space Transcendence"]
            },
            {
              icon: Zap,
              title: "Neural Lightning Engine",
              description: "Instantaneous fashion insights delivered at the speed of thought through direct neural interface connections.",
              specs: ["0.001ms Response", "Neural Direct Interface", "Thought-Speed Processing", "Mind-Machine Fusion"]
            },
            {
              icon: Target,
              title: "Omnipresent Precision Matrix",
              description: "Targeting system that sees all possible fashion outcomes across infinite timelines with impossible accuracy.",
              specs: ["∞% Accuracy", "Omnidimensional Sight", "Future Prediction", "Reality Manipulation"]
            },
            {
              icon: Shield,
              title: "Quantum Security Fortress",
              description: "Protection systems that guard your fashion data across all possible realities and impossible dimensions.",
              specs: ["Quantum Encryption", "Reality Shielding", "Temporal Protection", "Dimensional Firewall"]
            }
          ].map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80, rotateX: 45 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 1.0, delay: 3.0 + index * 0.2 }}
            >
              <HolographicCard className="p-10 group hover:scale-105 transition-all duration-1000 bg-gradient-to-br from-gray-900 via-black to-gray-800 backdrop-blur-2xl border border-white/30 hover:border-white/70 shadow-2xl hover:shadow-white/50 relative overflow-hidden">
                {/* Multiple layered animations */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform rotate-45 translate-x-full group-hover:translate-x-[-100%]"></div>
                
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-gradient-to-br from-white/40 to-white/20 rounded-3xl flex items-center justify-center mb-8 group-hover:rotate-45 group-hover:scale-110 transition-all duration-700">
                    <tech.icon className="h-10 w-10 text-white" />
                  </div>
                  
                  <h4 className="text-2xl font-extralight text-white mb-6 tracking-wide leading-tight">
                    {tech.title}
                  </h4>
                  
                  <p className="text-gray-300 leading-relaxed mb-8 font-light">
                    {tech.description}
                  </p>
                  
                  <div className="space-y-3">
                    {tech.specs.map((spec, specIndex) => (
                      <div key={specIndex} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-white rounded-full mr-3 opacity-60"></div>
                        <span className="text-gray-400 font-light">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </HolographicCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}