export interface Hotel {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  gstPercentage: number;
  serviceChargePercentage: number;
  adminName: string;
  username: string;
  password: string;
  createdAt: string;
}

export interface Room {
  id: string;
  hotelId: string;
  roomNumber: string;
  roomType: string;
  floor: number;
  basePrice: number;
  amenities: string[];
  status: 'available' | 'booked' | 'blocked' | 'maintenance';
}

export interface Customer {
  id: string;
  hotelId: string;
  name: string;
  phone: string;
  email: string;
  idType: 'pan' | 'aadhaar';
  idNumber: string;
  totalBookings: number;
  createdAt: string;
}

export interface Booking {
  id: string;
  hotelId: string;
  roomId: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  idType: 'pan' | 'aadhaar';
  idNumber: string;
  checkInDate: string;
  checkOutDate: string;
  baseAmount: number;
  serviceCharge: number;
  gst: number;
  totalAmount: number;
  status: 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}

export interface RoomCalendarDay {
  date: string;
  status: 'available' | 'booked' | 'blocked' | 'maintenance';
  bookingId?: string;
}
