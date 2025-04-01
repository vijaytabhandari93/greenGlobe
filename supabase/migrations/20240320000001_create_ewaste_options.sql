-- Create e_waste_options table
CREATE TABLE IF NOT EXISTS public.e_waste_options (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    weight_kg DECIMAL(10,2) NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create an index on is_active for faster queries
CREATE INDEX IF NOT EXISTS idx_ewaste_options_is_active ON public.e_waste_options(is_active);

-- Enable Row Level Security (RLS)
ALTER TABLE public.e_waste_options ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to read active options
CREATE POLICY "Allow public read access to active e-waste options"
    ON public.e_waste_options
    FOR SELECT
    USING (is_active = true);

-- Create a policy that allows authenticated users to manage options
CREATE POLICY "Allow authenticated users to manage e-waste options"
    ON public.e_waste_options
    FOR ALL
    USING (auth.role() = 'authenticated');

-- Create a trigger to automatically update the updated_at timestamp
CREATE TRIGGER set_updated_at
    BEFORE UPDATE ON public.e_waste_options
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- Insert sample data
INSERT INTO public.e_waste_options (name, weight_kg, description, is_active)
VALUES 
    ('Mobile Phone', 0.2, 'Smartphones and feature phones', true),
    ('Laptop', 2.5, 'Notebooks and laptops', true),
    ('Desktop Computer', 5.0, 'Desktop PCs and monitors', true),
    ('Tablet', 0.6, 'Tablets and iPads', true),
    ('Printer', 8.0, 'Printers and scanners', true),
    ('Television', 15.0, 'TV sets of all sizes', true),
    ('Air Conditioner', 25.0, 'AC units and parts', true),
    ('Refrigerator', 40.0, 'Refrigerators and freezers', true),
    ('Washing Machine', 30.0, 'Washing machines and dryers', true),
    ('Microwave Oven', 12.0, 'Microwave ovens', true); 