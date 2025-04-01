import { supabase } from '../lib/supabase';
import { HomeContent } from '../types';

export const getHomeContent = async () => {
  try {
    const { data, error } = await supabase
      .from('home_content')
      .select('*')
      .eq('is_active', true)
      .single();

    if (error) {
      return {
        success: false,
        error: error.message,
        data: null,
      };
    }

    return {
      success: true,
      data: data as HomeContent,
      error: null,
    };
  } catch (error) {
    console.error('Error fetching home content:', error);
    return {
      success: false,
      error: 'Failed to fetch home content',
      data: null,
    };
  }
}; 