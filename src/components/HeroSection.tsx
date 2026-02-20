import { motion } from "framer-motion";
import { CalendarCheck, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import data from "@/data/websiteData.json";

const HeroSection = () => {
  const { doctor, contact } = data;

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={doctor.heroImage}
          alt={`${doctor.name}`}
          className="w-full h-full object-cover object-top"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-transparent" />
      </div>

      <div className="container relative z-10 pt-20">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-primary-foreground/80 text-sm font-medium tracking-widest uppercase mb-4"
          >
            {doctor.subtitle}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif text-primary-foreground leading-tight mb-6"
          >
            {doctor.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed"
          >
            {doctor.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="#booking">
              <Button size="lg" className="gap-2 w-full sm:w-auto">
                <CalendarCheck className="w-5 h-5" />
                Book Appointment
              </Button>
            </a>
            <a href={`tel:+${contact.phone}`}>
              <Button
                size="lg"
                className="gap-2 w-full sm:w-auto bg-white text-gray-900 hover:bg-gray-100 border-none"
              >
                <Phone className="w-5 h-5" />
                Contact
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
