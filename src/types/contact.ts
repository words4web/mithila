export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface EnquiryRecord extends ContactFormData {
  id: string;
  created_at: string;
}
