-- Create e_waste_requests table
CREATE TABLE IF NOT EXISTS public.e_waste_requests (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES auth.users(id),
    sources TEXT[] NOT NULL,
    items JSONB NOT NULL,
    pincode TEXT NOT NULL,
    cash_reward DECIMAL(10,2) NOT NULL DEFAULT 0,
    certificate BOOLEAN NOT NULL DEFAULT false,
    status TEXT NOT NULL DEFAULT 'pending',
    total_weight DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create an index on user_id for faster queries
CREATE INDEX IF NOT EXISTS idx_ewaste_requests_user_id ON public.e_waste_requests(user_id);

-- Enable Row Level Security (RLS)
ALTER TABLE public.e_waste_requests ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows users to read their own requests
CREATE POLICY "Users can read their own requests"
    ON public.e_waste_requests
    FOR SELECT
    USING (auth.uid() = user_id);

-- Create a policy that allows users to insert their own requests
CREATE POLICY "Users can insert their own requests"
    ON public.e_waste_requests
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Create a policy that allows users to update their own requests
CREATE POLICY "Users can update their own requests"
    ON public.e_waste_requests
    FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

-- Create a policy that allows users to delete their own requests
CREATE POLICY "Users can delete their own requests"
    ON public.e_waste_requests
    FOR DELETE
    USING (auth.uid() = user_id);

-- Create a trigger to automatically update the updated_at timestamp
CREATE TRIGGER set_updated_at
    BEFORE UPDATE ON public.e_waste_requests
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at(); 