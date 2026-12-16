export interface BookingFormData {
  name: string;
  phone: string;
  email: string;
  dateTime: string;
  people: number;
  specialRequest?: string;
}

export interface BookingRecord extends BookingFormData {
  id: string;
  created_at: string;
}
