-- Create Orders Table
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  product_name TEXT NOT NULL,
  product_id INTEGER,
  price DECIMAL NOT NULL,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  pickup_date DATE,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'cancelled'))
);

-- Enable Real-time for orders
ALTER PUBLICATION supabase_realtime ADD TABLE orders;

-- Create Products Table (Optional but recommended)
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  brand TEXT,
  category TEXT,
  price DECIMAL,
  image TEXT,
  stock INTEGER DEFAULT 0,
  is_new BOOLEAN DEFAULT false
);
