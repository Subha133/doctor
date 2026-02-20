import { motion } from "framer-motion";
import { Heart, Brain, Stethoscope, Activity, Award, Clock, Users, GraduationCap } from "lucide-react";
import data from "@/data/websiteData.json";

const iconMap: Record<string, any> = {
  Heart, Brain, Stethoscope, Activity, Award, Clock, Users, GraduationCap
};

const SpecialtySection = () => {
  const { specialties, stats } = data;

  return (
    <section id="specialties" className="section-padding">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-2">Expertise</p>
          <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">Specialties & Experience</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Dedicated to providing world-class medical care with a patient-first approach.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => {
            const Icon = iconMap[stat.iconName] || Activity;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-xl bg-card card-shadow"
              >
                <Icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <p className="text-2xl md:text-3xl font-serif text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Specialties Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {specialties.map((item, i) => {
            const Icon = iconMap[item.iconName] || Activity;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-6 rounded-xl bg-card card-shadow hover:card-shadow-hover transition-shadow duration-300 border border-border"
              >
                <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center mb-4 group-hover:hero-gradient transition-colors duration-300">
                  <Icon className="w-6 h-6 text-accent-foreground group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-serif text-lg text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SpecialtySection;
