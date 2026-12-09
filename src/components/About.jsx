import { motion } from "framer-motion";
import { 
  ShieldCheckIcon, 
  ServerIcon, 
  CubeIcon,
  CodeBracketIcon,
  UserGroupIcon,
  SparklesIcon
} from "@heroicons/react/24/outline";

const highlights = [
  {
    title: "Secure Systems",
    desc: "Implementing JWT authentication and role-based access control with Django, using ownership checks so users can only access their own data.",
    icon: ShieldCheckIcon,
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    iconColor: "text-blue-600 dark:text-blue-400",
    borderColor: "border-blue-200 dark:border-blue-800"
  },
  {
    title: "Scalable Backends",
    desc: "Building RESTful APIs with Python, Django, and PostgreSQL, focusing on filtering, pagination, and transaction-safe order handling.",
    icon: ServerIcon,
    bgColor: "bg-indigo-50 dark:bg-indigo-900/20",
    iconColor: "text-indigo-600 dark:text-indigo-400",
    borderColor: "border-indigo-200 dark:border-indigo-800"
  },
  {
    title: "Smart Web Apps",
    desc: "Developing responsive React frontends backed by Celery and Redis background processing, plus optional Gemini-powered AI features.",
    icon: CubeIcon,
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    iconColor: "text-blue-600 dark:text-blue-400",
    borderColor: "border-blue-200 dark:border-blue-800"
  },
];

const stats = [
  { number: "1+", label: "Years of Learning", icon: UserGroupIcon },
  { number: "20+", label: "Projects Completed", icon: CodeBracketIcon },
  { number: "10+", label: "Technologies", icon: SparklesIcon },
  { number: "100%", label: "Commitment", icon: ShieldCheckIcon },
];

const expertise = [
  { category: "Backend", skills: ["Python", "Django", "Django REST Framework", "Celery", "Redis"] },
  { category: "Frontend", skills: ["JavaScript (ES6+)", "React", "Tailwind CSS", "HTML5", "CSS3"] },
  { category: "Database", skills: ["PostgreSQL", "MySQL"] },
  { category: "API & Integration", skills: ["REST APIs", "JWT Authentication", "SSLCommerz", "Google Gemini API"] },
  { category: "Tools & Version Control", skills: ["Git", "GitHub"] },
  { category: "Core Concepts", skills: ["Object-Oriented Programming (OOP)", "Data Structures & Algorithms"] },
];

const About = () => {
  return (
    <section
      id="about"
      className="py-10 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900 relative"
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-10"
        >
          <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wider text-[#2457A6] dark:text-[#75A8F5] bg-[#2457A6]/10 dark:bg-[#75A8F5]/15 rounded-full">
            ABOUT ME
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
            Know Me <span className="text-[#2457A6] dark:text-[#75A8F5]">Better</span>
          </h2>
          <div className="w-16 h-1 bg-[#2457A6] dark:bg-[#75A8F5] rounded-full mx-auto mt-3"></div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-5 gap-8 md:gap-12 mb-10">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <p className="text-sm sm:text-base md:text-lg text-gray-700 dark:text-gray-300 leading-relaxed text-justify">
            I build full-stack web applications, from designing backend systems and REST APIs to developing responsive user interfaces. My work includes authentication, database management, payment processing, AI-powered features, and background task automation using Python, Django, React, PostgreSQL, Celery, and Redis. I also work on application architecture, API integration, and writing maintainable code.
            </p>
            
            <div className="mt-6 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 p-3 sm:p-4">
              <div className="space-y-2.5">
                {expertise.map((group, index) => (
                  <motion.div
                    key={group.category}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.08, duration: 0.4 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap items-center gap-x-2 gap-y-1.5"
                  >
                    <h3 className="w-28 shrink-0 text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                      {group.category}
                    </h3>
                    <div className="flex flex-1 flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 text-[10px] sm:text-xs text-gray-700 dark:text-gray-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-2 grid grid-cols-2 gap-3 sm:gap-4"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="bg-emerald-50 dark:bg-emerald-900/30 rounded-xl p-4 text-center border border-emerald-200 dark:border-emerald-800 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <stat.icon className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
                <div className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{stat.number}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Highlights Cards */}
        <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-3">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -6 }}
              className={`${item.bgColor} rounded-xl p-5 sm:p-6 border ${item.borderColor} hover:shadow-lg transition-all duration-300`}
            >
              <div className={`w-12 h-12 rounded-lg ${item.bgColor} flex items-center justify-center mb-3`}>
                <item.icon className={`w-6 h-6 ${item.iconColor}`} />
              </div>

              <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-1.5">
                {item.title}
              </h3>

              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed text-justify">
                {item.desc}
              </p>

              <div className={`mt-3 w-10 h-0.5 ${item.iconColor} rounded-full`}></div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;