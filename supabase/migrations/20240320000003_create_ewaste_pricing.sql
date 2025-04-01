-- Drop table if exists
DROP TABLE IF EXISTS e_waste_pricing;

-- Create e_waste_pricing table
CREATE TABLE e_waste_pricing (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    price_per_kg DECIMAL(10,2) NOT NULL,
    minimum_weight DECIMAL(10,2) NOT NULL DEFAULT 5.00, -- Minimum weight in kg for cash reward
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create index for faster queries
CREATE INDEX idx_ewaste_pricing_is_active ON e_waste_pricing(is_active);

-- Enable Row Level Security
ALTER TABLE e_waste_pricing ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Allow public read access" ON e_waste_pricing
    FOR SELECT
    TO public
    USING (true);

CREATE POLICY "Allow authenticated users to manage pricing" ON e_waste_pricing
    FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for updated_at
CREATE TRIGGER set_updated_at
    BEFORE UPDATE ON e_waste_pricing
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data
INSERT INTO e_waste_pricing (price_per_kg, minimum_weight) VALUES (50.00, 5.00); 