-- Create home_content table
CREATE TABLE IF NOT EXISTS public.home_content (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    subtitle TEXT NOT NULL,
    video_url TEXT NOT NULL,
    video_thumbnail_url TEXT,
    cta_button_text TEXT NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create an index on is_active for faster queries
CREATE INDEX IF NOT EXISTS idx_home_content_is_active ON public.home_content(is_active);

-- Enable Row Level Security (RLS)
ALTER TABLE public.home_content ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to read active content
CREATE POLICY "Allow public read access to active home content"
    ON public.home_content
    FOR SELECT
    USING (is_active = true);

-- Create a policy that allows authenticated users to manage content
CREATE POLICY "Allow authenticated users to manage home content"
    ON public.home_content
    FOR ALL
    USING (auth.role() = 'authenticated');

-- Create a trigger to automatically update the updated_at timestamp
CREATE TRIGGER set_updated_at
    BEFORE UPDATE ON public.home_content
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- Insert sample data
INSERT INTO public.home_content (
    title,
    subtitle,
    video_url,
    video_thumbnail_url,
    cta_button_text,
    is_active
) VALUES (
    'Welcome to GreenGlobe',
    'Join us in making the world a better place through responsible e-waste management.',
    'https://storage.googleapis.com/greenglobe-assets/videos/welcome.mp4',
    'https://storage.googleapis.com/greenglobe-assets/thumbnails/welcome.jpg',
    'Start Recycling Now',
    true
); 