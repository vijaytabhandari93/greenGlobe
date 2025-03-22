import { supabase } from '../lib/supabase';

const formatPhoneNumber = (phone: string) => {
  // Remove all non-digits
  const cleaned = phone.replace(/[^\d]/g, '');
  
  // If number already includes country code (91)
  if (cleaned.startsWith('91')) {
    return `+${cleaned}`;
  }
  
  // Add country code if not present
  return `+91${cleaned}`;
};

export const sendOTP = async (phoneNumber: string) => {
  try {
    // Format the phone number
    const formattedPhone = formatPhoneNumber(phoneNumber);
    
    console.log('Attempting to send OTP to:', formattedPhone);
    const { data, error } = await supabase.auth.signInWithOtp({
      phone: formattedPhone,
    });

    if (error) {
      console.error('Supabase OTP Error:', error);
      return {
        success: false,
        error: error.message,
      };
    }

    console.log('OTP sent successfully');
    return {
      success: true,
      data,
    };
  } catch (error) {
    console.error('Unexpected error in sendOTP:', error);
    return {
      success: false,
      error: 'An unexpected error occurred while sending OTP',
    };
  }
};

export const verifyOTP = async (phoneNumber: string, token: string) => {
  try {
    // Format the phone number
    const formattedPhone = formatPhoneNumber(phoneNumber);

    console.log('Attempting to verify OTP for:', formattedPhone);
    const { data, error } = await supabase.auth.verifyOtp({
      phone: formattedPhone,
      token,
      type: 'sms'
    });

    if (error) {
      console.error('Supabase Verify Error:', error);
      return {
        success: false,
        error: error.message,
      };
    }

    console.log('OTP verified successfully');
    return {
      success: true,
      data,
    };
  } catch (error) {
    console.error('Unexpected error in verifyOTP:', error);
    return {
      success: false,
      error: 'An unexpected error occurred while verifying OTP',
    };
  }
}; 