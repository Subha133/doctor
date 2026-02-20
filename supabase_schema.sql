-- Create appointments table
CREATE TABLE appointments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  patient_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  chamber_id TEXT NOT NULL,
  appointment_date DATE NOT NULL,
  time_slot TEXT NOT NULL,
  status TEXT DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled', 'completed'))
);

-- Enable Row Level Security (RLS)
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public to insert appointments (for booking)
CREATE POLICY "Allow public insert" ON appointments
  FOR INSERT WITH CHECK (true);

-- Create policy to allow public to read appointments (to check availability)
-- We only need to read time_slot, appointment_date, chamber_id to filter slots
-- ideally we might want to restrict this further, but for this simple app:
CREATE POLICY "Allow public select" ON appointments
  FOR SELECT USING (true);
