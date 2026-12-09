import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaReact } from "react-icons/fa";
import { SiDjango, SiGit, SiJavascript, SiPostgresql } from "react-icons/si";
import { CodeBracketIcon } from "@heroicons/react/24/outline";
import pythonLogo from "../assets/images/python-logo.png";

const techCards = [
  { name: "Python", description: "Backend Programming", image: pythonLogo, background: "bg-white" },
  { name: "Django", description: "Backend APIs", icon: SiDjango, color: "text-white", background: "bg-[#092f24]" },
  { name: "JavaScript", description: "Programming Language", icon: SiJavascript, color: "text-yellow-500", background: "bg-yellow-50 dark:bg-yellow-900/20" },
  { name: "React", description: "Frontend Development", icon: FaReact, color: "text-cyan-600 dark:text-cyan-400", background: "bg-cyan-50 dark:bg-cyan-900/20" },
  { name: "PostgreSQL", description: "Database", icon: SiPostgresql, color: "text-blue-700 dark:text-blue-400", background: "bg-blue-50 dark:bg-blue-900/20" },
  { name: "Git & GitHub", description: "Version Control", icon: SiGit, color: "text-orange-600 dark:text-orange-400", background: "bg-orange-50 dark:bg-orange-900/20" },
];

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 px-4 sm:px-6 lg:px-8 relative py-6 sm:py-0"
    >
      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-8 lg:gap-16 items-center py-6 sm:py-8 lg:py-12">
        
        {/* Left Column - Main Content - Now order-1 for mobile (appears first) */}
        <div className="order-1 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-3 lg:mb-4 justify-center lg:justify-start">
              <span className="w-1.5 h-1.5 lg:w-2 lg:h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                Available for opportunities
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight text-center lg:text-left"
          >
            Hi, I'm{" "}
            <span className="text-[#2457A6] dark:text-[#75A8F5] block sm:inline">
              Indrojit Chowdhury
            </span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-2 lg:mt-3 max-w-[22rem] mx-auto sm:max-w-none lg:mx-0 text-[clamp(0.875rem,4.1vw,1rem)] sm:text-xl lg:text-2xl font-medium text-gray-700 dark:text-gray-300 text-left sm:text-center lg:text-left"
          >
            Full Stack Developer | Python, Django & React
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-3 lg:mt-4 text-[clamp(0.6875rem,3.1vw,0.75rem)] sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed max-w-[22rem] sm:max-w-md mx-auto lg:mx-0 text-left sm:text-center lg:text-justify whitespace-nowrap sm:whitespace-normal"
          >
            Building clean, scalable, and user-friendly web applications.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-6 lg:mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-6 py-2.5 lg:py-3 bg-[#2457A6] text-white font-medium rounded-lg hover:bg-[#1D478A] transition-all duration-300 shadow-sm hover:shadow-md w-full sm:w-auto"
            >
              Explore My Work
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>

            <a
              href="/pdf/Indrojit_Resume.pdf"
              download="Indrojit_Resume.pdf"
              className="inline-flex items-center justify-center px-6 py-2.5 lg:py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 w-full sm:w-auto"
            >
              Download Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="mt-6 lg:mt-8 flex gap-4 justify-center lg:justify-start"
          >
            <a
              href="https://github.com/indrojchowdhury"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="GitHub"
            >
              <FaGithub size={22} />
            </a>
            <a
              href="https://www.linkedin.com/in/indrojchowdhury/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={22} />
            </a>
            <a
              href="mailto:indrojchowdhurys@gmail.com"
              className="p-2.5 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Email"
            >
              <FaEnvelope size={22} />
            </a>
          </motion.div>
        </div>

        {/* Right Column - Tech Cards - Now order-2 for mobile (appears after content) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="order-2 lg:order-2 mt-2 lg:mt-4"
        >
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {techCards.map((tech, index) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.05, duration: 0.4 }}
                  whileHover={{ y: -3 }}
                  className="bg-white dark:bg-gray-800 rounded-xl p-2.5 sm:p-3 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg ${tech.background} flex items-center justify-center mb-1.5 sm:mb-2`}>
                    {tech.image ? (
                      <img src={tech.image} alt="" className="w-full h-full rounded-lg object-contain" />
                    ) : (
                      <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${tech.color}`} aria-hidden="true" />
                    )}
                  </div>
                  <h4 className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-white">{tech.name}</h4>
                  <p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-400 mt-0.5 leading-tight">{tech.description}</p>
                </motion.div>
              );
            })}

            {/* Tech Stack Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="col-span-2 flex items-center justify-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700"
            >
              <CodeBracketIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600 dark:text-gray-400" />
              <span className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-400">Full Stack Development</span>
              <span className="w-px h-3 sm:h-4 bg-gray-300 dark:bg-gray-600"></span>
              <span className="text-[10px] sm:text-xs font-medium text-gray-700 dark:text-gray-300">7+ Projects</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;