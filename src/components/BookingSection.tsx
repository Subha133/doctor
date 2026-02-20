import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CalendarCheck, Clock, MapPin, User, Phone, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import data from "@/data/websiteData.json";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

const BookingSection = () => {
  const [date, setDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedChamber, setSelectedChamber] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [fetchingSlots, setFetchingSlots] = useState(false);

  const { chambers, timeSlots } = data.booking;
  const { appointmentMessage } = data;
  const { phone: doctorPhone } = data.contact;

  // Fetch booked slots and subscribe to real-time updates
  useEffect(() => {
    if (!date || !selectedChamber) {
      setBookedSlots([]);
      return;
    }

    const formattedDate = format(date, "yyyy-MM-dd");

    const fetchBookedSlots = async () => {
      setFetchingSlots(true);
      const { data: appointments, error } = await supabase
        .from("appointments")
        .select("time_slot")
        .eq("chamber_id", selectedChamber)
        .eq("appointment_date", formattedDate)
        .in("status", ["confirmed", "completed"]);

      if (error) {
        console.error("Error fetching slots:", error);
        toast.error("Failed to check availability. Please try again.");
      } else {
        setBookedSlots(appointments.map(a => a.time_slot));
      }
      setFetchingSlots(false);
    };

    fetchBookedSlots();

    // Real-time subscription
    const channel = supabase
      .channel('booking-updates')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'appointments',
          filter: `chamber_id=eq.${selectedChamber}` // Filter by chamber to reduce noise
        },
        (payload) => {
          // If the change is for the selected date, refresh the slots
          const newData = payload.new as any;
          const oldData = payload.old as any;

          if (
            (newData && newData.appointment_date === formattedDate) ||
            (oldData && oldData.appointment_date === formattedDate)
          ) {
            fetchBookedSlots();
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [date, selectedChamber]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !selectedTime || !selectedChamber || !name || !phone) return;

    setLoading(true);
    const chamberName = chambers.find((c) => c.id === selectedChamber)?.name || selectedChamber;
    const formattedDate = format(date, "yyyy-MM-dd"); // ISO for DB
    const displayDate = format(date, "PPP"); // User friendly

    // Insert into Supabase
    const { error } = await supabase.from("appointments").insert({
      patient_name: name,
      phone_number: phone,
      chamber_id: selectedChamber,
      appointment_date: formattedDate,
      time_slot: selectedTime,
      status: "confirmed"
    });

    if (error) {
      console.error("Booking error:", error);
      toast.error("Failed to book appointment. Please try again.");
      setLoading(false);
      return;
    }

    // Success - Open WhatsApp
    const msg = appointmentMessage
      .replace("{name}", name)
      .replace("{phone}", phone)
      .replace("{chamber}", chamberName)
      .replace("{date}", displayDate)
      .replace("{time}", selectedTime);

    // Short delay to allow popup blocker check or just UX
    setTimeout(() => {
      const whatsappUrl = `https://wa.me/${doctorPhone}?text=${msg}`;
      window.open(whatsappUrl, "_blank");
      setSubmitted(true);
      setLoading(false);
    }, 500);
  };

  if (submitted) {
    return (
      <section id="booking" className="section-padding">
        <div className="container max-w-lg">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center bg-card rounded-2xl p-8 md:p-12 card-shadow border border-border"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-serif text-foreground mb-3">Booking Confirmed!</h3>
            <p className="text-muted-foreground mb-6">
              Your appointment has been booked for{" "}
              <span className="text-foreground font-medium">{format(date!, "PPP")}</span> at{" "}
              <span className="text-foreground font-medium">{selectedTime}</span>.
            </p>
            <Button onClick={() => {
              setSubmitted(false);
              setDate(undefined);
              setSelectedTime("");
              setName("");
              setPhone("");
            }}>Book Another</Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="section-padding">
      <div className="container max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-primary text-sm font-medium tracking-widest uppercase mb-2">Appointment</p>
          <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">Book Your Visit</h2>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="bg-card rounded-2xl p-6 md:p-8 card-shadow border border-border space-y-6"
        >
          {/* Chamber Selection */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" /> Select Chamber
            </label>
            <div className="grid sm:grid-cols-2 gap-3 mt-2">
              {chambers.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setSelectedChamber(c.id);
                    setSelectedTime(""); // Reset time when chamber changes
                  }}
                  className={cn(
                    "p-4 rounded-lg border text-left transition-all",
                    selectedChamber === c.id
                      ? "border-primary bg-accent"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <p className="font-medium text-sm text-foreground">{c.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{c.address}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Date Picker */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
              <CalendarCheck className="w-4 h-4 text-primary" /> Select Date
            </label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn("w-full justify-start text-left font-normal mt-2", !date && "text-muted-foreground")}
                >
                  <CalendarCheck className="w-4 h-4 mr-2" />
                  {date ? format(date, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(d) => {
                    setDate(d);
                    setSelectedTime(""); // Reset time when date changes
                  }}
                  disabled={(d) => d < new Date() || d.getDay() === 5}
                  initialFocus
                  className="p-3 pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Time Slots */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" /> Select Time
              {fetchingSlots && <Loader2 className="w-3 h-3 animate-spin ml-2" />}
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mt-2">
              {timeSlots.map((time) => {
                const isBooked = bookedSlots.includes(time);
                return (
                  <button
                    key={time}
                    type="button"
                    disabled={isBooked || !date || !selectedChamber}
                    onClick={() => setSelectedTime(time)}
                    className={cn(
                      "py-2 px-3 rounded-lg border text-xs font-medium transition-all",
                      selectedTime === time
                        ? "border-primary bg-primary text-primary-foreground"
                        : isBooked
                          ? "border-border bg-muted text-muted-foreground cursor-not-allowed decoration-slice line-through opacity-50"
                          : "border-border text-muted-foreground hover:border-primary/50"
                    )}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
            {(!date || !selectedChamber) && (
              <p className="text-xs text-muted-foreground mt-2">Please select a chamber and date to see available slots.</p>
            )}
          </div>

          {/* Patient Info */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-primary" /> Full Name
              </label>
              <Input
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={100}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-2">
                <Phone className="w-4 h-4 text-primary" /> Phone Number
              </label>
              <Input
                placeholder="01XXXXXXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                maxLength={15}
                type="tel"
              />
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={!date || !selectedTime || !selectedChamber || !name || !phone || loading}
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
            Confirm Appointment
          </Button>
        </motion.form>
      </div>
    </section>
  );
};

export default BookingSection;
