import { motion } from "framer-motion";
import { MapPin, Clock } from "lucide-react";
import data from "@/data/websiteData.json";

const ScheduleSection = () => {
  const { schedule } = data;

  return (
    <section id="schedule" className="section-padding section-alt">
      <div className="container max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-2">Availability</p>
          <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">Chamber Schedule</h2>
        </motion.div>

        <div className="space-y-6">
          {schedule.map((loc, i) => (
            <motion.div
              key={loc.chamber}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl p-6 card-shadow border border-border"
            >
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-serif text-lg text-foreground">{loc.chamber}</h3>
                  <p className="text-sm text-muted-foreground">{loc.address}</p>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                {loc.schedule.map((s) => (
                  <div
                    key={s.day}
                    className="flex items-center justify-between py-2 px-3 rounded-lg bg-accent/50"
                  >
                    <span className="text-sm font-medium text-foreground">{s.day}</span>
                    <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {s.time}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;