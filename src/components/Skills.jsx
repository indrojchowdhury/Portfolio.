import { motion } from "framer-motion";
import { useState } from "react";
import { 
  CodeBracketIcon, 
  ServerIcon, 
  CircleStackIcon,
  ShieldCheckIcon,
  WrenchScrewdriverIcon,
  SparklesIcon,
  CheckCircleIcon
} from "@heroicons/react/24/outline";

const skillGroups = [
  {
    title: "Frontend",
    icon: CodeBracketIcon,
    skills: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "React Router", "Context API"],
    bgColor: "bg-blue-50 dark:bg-blue-900/20",
    iconColor: "text-blue-600 dark:text-blue-400",
    borderColor: "border-blue-200 dark:border-blue-800"
  },
  {
    title: "Backend",
    icon: ServerIcon,
    skills: ["Python", "Django", "Django REST Framework", "Node.js", "Express.js", "REST API Development", "API Design", "Celery", "Redis"],
    bgColor: "bg-emerald-50 dark:bg-emerald-900/20",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    borderColor: "border-emerald-200 dark:border-emerald-800"
  },
  {
    title: "Database",
    icon: CircleStackIcon,
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Django ORM", "Query Optimization"],
    bgColor: "bg-amber-50 dark:bg-amber-900/20",
    iconColor: "text-amber-600 dark:text-amber-400",
    borderColor: "border-amber-200 dark:border-amber-800"
  },
  {
    title: "Security & Authentication",
    icon: ShieldCheckIcon,
    skills: ["JWT Authentication", "Role-Based Access Control (RBAC)", "Email Verification", "Password Reset", "API Throttling"],
    bgColor: "bg-purple-50 dark:bg-purple-900/20",
    iconColor: "text-purple-600 dark:text-purple-400",
    borderColor: "border-purple-200 dark:border-purple-800"
  },
  {
    title: "API & Integration",
    icon: SparklesIcon,
    skills: ["Payment Integration (SSLCommerz)", "AI Integration (Google Gemini API)", "API Pagination & Filtering", "PDF Processing", "Image Processing"],
    bgColor: "bg-cyan-50 dark:bg-cyan-900/20",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    borderColor: "border-cyan-200 dark:border-cyan-800"
  },
  {
    title: "Tools & DevOps",
    icon: WrenchScrewdriverIcon,
    skills: ["Git", "GitHub", "Postman", "Docker", "Vercel", "Render"],
    bgColor: "bg-gray-50 dark:bg-gray-800/50",
    iconColor: "text-gray-600 dark:text-gray-400",
    borderColor: "border-gray-200 dark:border-gray-700"
  },
  {
    title: "Core Concepts & Workflow",
    icon: CodeBracketIcon,
    skills: ["Object-Oriented Programming (OOP)", "Data Structures & Algorithms (DSA)", "AI-Assisted Development"],
    bgColor: "bg-rose-50 dark:bg-rose-900/20",
    iconColor: "text-rose-600 dark:text-rose-400",
    borderColor: "border-rose-200 dark:border-rose-800"
  },
];

const Skills = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section
      id="skills"
      className="py-10 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900"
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
            MY SKILLS
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
            Tech <span className="text-[#2457A6] dark:text-[#75A8F5]">Stack</span>
          </h2>
          <div className="w-16 h-1 bg-[#2457A6] dark:bg-[#75A8F5] rounded-full mx-auto mt-3"></div>
          <p className="mt-4 text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Technologies and tools I work with to build modern web applications
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-6 md:mb-8">
          {skillGroups.map((group, index) => {
            const IconComponent = group.icon;
            return (
              <motion.button
                key={group.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                viewport={{ once: true }}
                onClick={() => setActiveTab(index)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 flex items-center gap-1.5 sm:gap-2 ${
                  activeTab === index
                    ? `bg-[#2457A6] text-white shadow-sm`
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                }`}
              >
                <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>{group.title}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Skills Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6"
        >
          <div className="grid md:grid-cols-3 gap-6">
            {/* Main Skills List */}
            <div className="md:col-span-2 h-full">
              <div className="h-full bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm">
                <div className="flex items-center gap-3 mb-5">
                  <div className={`p-2.5 rounded-lg ${skillGroups[activeTab].bgColor}`}>
                    {(() => {
                      const IconComponent = skillGroups[activeTab].icon;
                      return <IconComponent className={`w-5 h-5 ${skillGroups[activeTab].iconColor}`} />;
                    })()}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {skillGroups[activeTab].title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {skillGroups[activeTab].skills.length} skills
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {skillGroups[activeTab].skills.map((skill, idx) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05, duration: 0.3 }}
                      className="flex items-center gap-2.5 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/30 border border-gray-100 dark:border-gray-700 hover:border-[#2457A6] dark:hover:border-[#75A8F5] transition-colors duration-200"
                    >
                      <CheckCircleIcon className={`w-4 h-4 ${skillGroups[activeTab].iconColor} shrink-0`} />
                      <span className="text-sm text-gray-700 dark:text-gray-300">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Stats - Without Percentages */}
            <div className="space-y-4 h-full">
              <div className="h-full bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-200 dark:border-gray-700 shadow-sm">
                <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                  Skill Categories
                </h4>
                <div className="space-y-2.5">
                  {skillGroups.map((group, idx) => (
                    <div key={group.title} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`p-1.5 rounded ${group.bgColor}`}>
                          {(() => {
                            const IconComponent = group.icon;
                            return <IconComponent className={`w-3.5 h-3.5 ${group.iconColor}`} />;
                          })()}
                        </div>
                        <span className="text-sm text-gray-700 dark:text-gray-300">{group.title}</span>
                      </div>
                      <span className="text-xs font-medium text-[#2457A6] dark:text-[#75A8F5]">
                        {group.skills.length} skills
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;