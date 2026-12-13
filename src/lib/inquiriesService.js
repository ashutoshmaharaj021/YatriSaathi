import { supabase } from './supabaseClient';

function assertSupabase() {
  if (!supabase) {
    throw new Error('Supabase is not configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.');
  }
}

export async function submitTourInquiry(inquiry) {
  assertSupabase();
  const { error } = await supabase.from('tour_inquiries').insert({
    inquiry_ref: inquiry.id,
    package_id: inquiry.packageId,
    package_title: inquiry.packageTitle,
    location_label: inquiry.locationLabel,
    duration: inquiry.duration,
    tier_id: inquiry.tierId,
    tier_name: inquiry.tierName,
    pickup_hub: inquiry.pickupHub,
    travel_date: inquiry.travelDate,
    adults: inquiry.adults,
    children: inquiry.children,
    estimated_total: inquiry.totalAmount,
    customer_name: inquiry.customerName,
    phone: inquiry.phone,
    email: inquiry.email,
    city: inquiry.city,
    notes: inquiry.notes || null,
    status: inquiry.status,
  });

  if (error) {
    throw new Error(error.message || 'Unable to save tour inquiry to backend.');
  }
}

export async function submitCustomTripRequest({ destinationRegion, tripStyle, durationRange, phone }) {
  assertSupabase();
  const { error } = await supabase.from('custom_trip_requests').insert({
    destination_region: destinationRegion,
    trip_style: tripStyle,
    duration_range: durationRange,
    phone,
    status: 'New Lead',
  });

  if (error) {
    throw new Error(error.message || 'Unable to save custom trip request to backend.');
  }
}

export async function submitContactMessage({ name, contactInfo, message }) {
  assertSupabase();
  const { error } = await supabase.from('contact_messages').insert({
    name,
    contact_info: contactInfo,
    message: message || null,
    status: 'Unread',
  });

  if (error) {
    throw new Error(error.message || 'Unable to save contact message to backend.');
  }
}
