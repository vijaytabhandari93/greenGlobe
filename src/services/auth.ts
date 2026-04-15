import { supabase } from '../lib/supabase';

const formatPhoneNumber = (phone: string) => {
  // Remove all non-digits
  const cleaned = phone.replace(/[^\d]/g, '');
  
  // Validate phone number length
  if (cleaned.length !== 10 && cleaned.length !== 12) {
    throw new Error('Invalid phone number length');
  }
  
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
    
    // Check Supabase connection
    const { data: healthCheck, error: healthError } = await supabase.from('health_check').select('*').limit(1);
    if (healthError) {
      console.error('Supabase connection error:', healthError);
      return {
        success: false,
        error: 'Unable to connect to the server. Please check your internet connection.',
      };
    }

    const { data, error } = await supabase.auth.signInWithOtp({
      phone: formattedPhone,
    });

    if (error) {
      console.error('Supabase OTP Error:', error);
      
      // Handle specific error cases
      if (error.message.includes('Twilio')) {
        return {
          success: false,
          error: 'SMS service is temporarily unavailable. Please try again later.',
        };
      }
      
      if (error.message.includes('rate limit')) {
        return {
          success: false,
          error: 'Too many attempts. Please wait a few minutes before trying again.',
        };
      }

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
    
    if (error instanceof Error) {
      if (error.message === 'Invalid phone number length') {
        return {
          success: false,
          error: 'Please enter a valid 10-digit phone number',
        };
      }
    }
    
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
    
    // Check Supabase connection
    const { data: healthCheck, error: healthError } = await supabase.from('health_check').select('*').limit(1);
    if (healthError) {
      console.error('Supabase connection error:', healthError);
      return {
        success: false,
        error: 'Unable to connect to the server. Please check your internet connection.',
      };
    }

    const { data, error } = await supabase.auth.verifyOtp({
      phone: formattedPhone,
      token,
      type: 'sms'
    });

    if (error) {
      console.error('Supabase Verify Error:', error);
      
      if (error.message.includes('expired')) {
        return {
          success: false,
          error: 'OTP has expired. Please request a new one.',
        };
      }
      
      if (error.message.includes('invalid')) {
        return {
          success: false,
          error: 'Invalid OTP. Please check and try again.',
        };
      }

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
    
    if (error instanceof Error) {
      if (error.message === 'Invalid phone number length') {
        return {
          success: false,
          error: 'Please enter a valid 10-digit phone number',
        };
      }
    }
    
    return {
      success: false,
      error: 'An unexpected error occurred while verifying OTP',
    };
  }
}; 