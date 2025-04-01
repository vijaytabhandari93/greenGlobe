import { supabase } from '../lib/supabase';
import { Banner } from '../types';

export const getBanners = async (): Promise<{ success: boolean; data?: Banner[]; error?: string }> => {
  try {
    const { data, error } = await supabase
      .from('banners')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return {
      success: true,
      data: data as Banner[],
    };
  } catch (error) {
    console.error('Error fetching banners:', error);
    return {
      success: false,
      error: 'Failed to fetch banners',
    };
  }
}; 