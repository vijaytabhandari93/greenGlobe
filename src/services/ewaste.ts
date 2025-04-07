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

export interface EWasteRequest {
  source: string[];
  items: Array<{
    id: string;
    name: string;
    quantity: number;
    weight_kg: number;
  }>;
  pincode: string;
  cashReward: number;
  certificate: boolean;
  userId: string;
  total_weight: number;
}

export const createEWasteRequest = async (request: EWasteRequest) => {
  try {
    if (!request.userId) {
      throw new Error('User ID is required');
    }

    console.log('Creating request with data:', {
      user_id: request.userId,
      sources: request.source,
      items: request.items,
      pincode: request.pincode,
      cash_reward: request.cashReward,
      certificate: request.certificate,
    });

    const { data, error } = await supabase
      .from('e_waste_requests')
      .insert([
        {
          user_id: request.userId,
          sources: request.source,
          items: request.items,
          pincode: request.pincode,
          cash_reward: request.cashReward,
          certificate: request.certificate,
          status: 'pending',
          created_at: new Date().toISOString(),
          total_weight: request.total_weight
        }
      ])
      .select('id, status')
      .single();

    console.log('Supabase response:', { data, error });

    if (error) {
      console.error('Supabase error:', error);
      throw error;
    }

    if (!data) {
      throw new Error('No data returned from Supabase');
    }

    return {
      success: true,
      data: {
        requestId: data.id,
        status: data.status,
      },
    };
  } catch (error) {
    console.error('Error creating e-waste request:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create e-waste request',
    };
  }
}; 