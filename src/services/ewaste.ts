import { supabase } from '../lib/supabase';
import { EWasteOption } from '../types';

export const getEWasteOptions = async () => {
  try {
    const { data, error } = await supabase
      .from('e_waste_options')
      .select('*')
      .eq('is_active', true)
      .order('name');

    if (error) {
      return {
        success: false,
        error: error.message,
        data: null,
      };
    }

    return {
      success: true,
      data: data as EWasteOption[],
      error: null,
    };
  } catch (error) {
    console.error('Error fetching e-waste options:', error);
    return {
      success: false,
      error: 'Failed to fetch e-waste options',
      data: null,
    };
  }
}; 