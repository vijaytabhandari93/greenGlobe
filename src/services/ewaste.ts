import { supabase } from '../lib/supabase';
import { EWasteOption } from '../types';

export const getEWasteOptions = async () => {
  try {
    const { data, error } = await supabase
      .from('e_waste_options')
      .select('*')
      .eq('is_active', true)
      .order('name');

    if (error) throw error;

    return {
      success: true,
      data: data as EWasteOption[],
    };
  } catch (error) {
    console.error('Error fetching e-waste options:', error);
    return {
      success: false,
      error: 'Failed to fetch e-waste options',
    };
  }
};

export const getEWastePrice = async (totalWeight: number) => {
  try {
    const { data, error } = await supabase
      .from('e_waste_pricing')
      .select('price_per_kg, minimum_weight')
      .eq('is_active', true)
      .single();

    if (error) throw error;

    const isEligibleForCash = totalWeight >= data.minimum_weight;
    const totalPrice = isEligibleForCash ? data.price_per_kg * totalWeight : 0;

    return {
      success: true,
      data: {
        pricePerKg: data.price_per_kg,
        minimumWeight: data.minimum_weight,
        totalPrice,
        isEligibleForCash,
      },
    };
  } catch (error) {
    console.error('Error fetching e-waste price:', error);
    return {
      success: false,
      error: 'Failed to fetch e-waste price',
    };
  }
}; 