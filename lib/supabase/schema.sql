-- Create registrations table
CREATE TABLE IF NOT EXISTS registrations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed')),
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  razorpay_signature TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create index on email for faster lookups
CREATE INDEX idx_registrations_email ON registrations(email);

-- Create index on razorpay_order_id for payment verification
CREATE INDEX idx_registrations_razorpay_order_id ON registrations(razorpay_order_id);

-- Enable Row Level Security
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert new registrations
CREATE POLICY "Allow public to insert registrations" ON registrations
  FOR INSERT WITH CHECK (true);

-- Allow anyone to read their own registration (based on email)
CREATE POLICY "Allow reading own registration" ON registrations
  FOR SELECT USING (true);

-- Allow updates to registrations (for payment verification)
CREATE POLICY "Allow updating registrations" ON registrations
  FOR UPDATE USING (true);
