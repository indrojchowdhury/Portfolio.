import { motion } from "framer-motion";
import { 
  Mail, 
  Github, 
  Linkedin, 
  MapPin, 
  Clock
} from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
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
            CONTACT
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
            Get In <span className="text-[#2457A6] dark:text-[#75A8F5]">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-[#2457A6] dark:bg-[#75A8F5] rounded-full mx-auto mt-3"></div>
          <p className="mt-4 text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Interested in working together or discussing opportunities?  
            Feel free to reach out through any of these channels.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-8"
        >
          {[
            {
              icon: Mail,
              label: "Email",
              value: "indrojchowdhurys@gmail.com",
              href: "mailto:indrojchowdhurys@gmail.com",
              iconColor: "text-blue-600 dark:text-blue-400",
              bgColor: "bg-blue-50 dark:bg-blue-900/20"
            },
            {
              icon: MapPin,
              label: "Location",
              value: "Available for Remote Work",
              href: null,
              iconColor: "text-emerald-600 dark:text-emerald-400",
              bgColor: "bg-emerald-50 dark:bg-emerald-900/20"
            },
            {
              icon: Clock,
              label: "Response Time",
              value: "Within 24 hours",
              href: null,
              iconColor: "text-purple-600 dark:text-purple-400",
              bgColor: "bg-purple-50 dark:bg-purple-900/20"
            }
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.08, duration: 0.4 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className={`${item.bgColor} rounded-xl p-5 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all duration-300`}
            >
              <div className={`w-10 h-10 rounded-lg ${item.bgColor} flex items-center justify-center mb-3`}>
                <item.icon className={`w-5 h-5 ${item.iconColor}`} />
              </div>
              <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                {item.label}
              </h3>
              {item.href ? (
                <a
                  href={item.href}
                  className="text-sm sm:text-base text-gray-900 dark:text-white font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-sm sm:text-base text-gray-900 dark:text-white font-medium">
                  {item.value}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Social Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
              href="https://github.com/indrojchowdhury"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition-all duration-300 shadow-sm text-sm font-medium"
          >
            <Github size={17} />
            GitHub
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
              href="https://www.linkedin.com/in/indrojchowdhury/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition-all duration-300 shadow-sm text-sm font-medium"
          >
            <Linkedin size={17} />
            LinkedIn
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
              href="mailto:indrojchowdhurys@gmail.com"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition-all duration-300 shadow-sm text-sm font-medium"
          >
            <Mail size={17} />
            Email Me
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;