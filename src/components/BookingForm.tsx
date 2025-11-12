// import { useState, useEffect } from 'react';
// import { getCurrentUser, getRooms, addBooking, updateRoom, getCustomers, addCustomer, updateCustomer, hasBookingConflict } from '@/lib/storage';
// import { Booking, Customer } from '@/types/hotel';
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';

// interface BookingFormProps {
//   roomId: string;
//   preSelectedDate?: string | null;
//   onClose: () => void;
//   onSuccess: () => void;
// }

// const BookingForm = ({ roomId, preSelectedDate, onClose, onSuccess }: BookingFormProps) => {
//   const { toast } = useToast();
//   const currentUser = getCurrentUser();
//   const rooms = getRooms(currentUser?.id);
//   const room = rooms.find(r => r.id === roomId);
//   const customers = getCustomers(currentUser?.id);

//   const [formData, setFormData] = useState({
//     customerName: '',
//     customerPhone: '',
//     customerEmail: '',
//     idType: 'pan' as 'pan' | 'aadhaar',
//     idNumber: '',
//     checkInDate: preSelectedDate || '',
//     checkOutDate: '',
//     baseAmount: room?.basePrice || 0,
//   });

//   useEffect(() => {
//     if (room) {
//       setFormData(prev => ({ ...prev, baseAmount: room.basePrice }));
//     }
//   }, [room]);

//   const calculateCharges = () => {
//     const serviceCharge = (formData.baseAmount * (currentUser?.serviceChargePercentage || 10)) / 100;
//     const gst = ((formData.baseAmount + serviceCharge) * (currentUser?.gstPercentage || 12)) / 100;
//     const total = formData.baseAmount + serviceCharge + gst;

//     return { serviceCharge, gst, total };
//   };

//   const charges = calculateCharges();

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!currentUser || !room) return;

//     // Check for booking conflicts
//     if (hasBookingConflict(roomId, formData.checkInDate, formData.checkOutDate)) {
//       toast({
//         title: 'Booking Conflict',
//         description: 'This room is already booked for the selected dates.',
//         variant: 'destructive',
//       });
//       return;
//     }

//     // Find or create customer
//     let customer = customers.find(
//       c => c.phone === formData.customerPhone || c.email === formData.customerEmail
//     );

//     if (customer) {
//       customer.totalBookings += 1;
//       updateCustomer(customer);
//     } else {
//       customer = {
//         id: Date.now().toString(),
//         hotelId: currentUser.id,
//         name: formData.customerName,
//         phone: formData.customerPhone,
//         email: formData.customerEmail,
//         idType: formData.idType,
//         idNumber: formData.idNumber,
//         totalBookings: 1,
//         createdAt: new Date().toISOString(),
//       };
//       addCustomer(customer);
//     }

//     // Create booking
//     const booking: Booking = {
//       id: Date.now().toString(),
//       hotelId: currentUser.id,
//       roomId: room.id,
//       customerId: customer.id,
//       customerName: formData.customerName,
//       customerPhone: formData.customerPhone,
//       customerEmail: formData.customerEmail,
//       idType: formData.idType,
//       idNumber: formData.idNumber,
//       checkInDate: formData.checkInDate,
//       checkOutDate: formData.checkOutDate,
//       baseAmount: formData.baseAmount,
//       serviceCharge: charges.serviceCharge,
//       gst: charges.gst,
//       totalAmount: charges.total,
//       status: 'confirmed',
//       createdAt: new Date().toISOString(),
//     };

//     addBooking(booking);

//     // Update room status
//     updateRoom({ ...room, status: 'booked' });

//     toast({
//       title: 'Booking Confirmed',
//       description: `Room ${room.roomNumber} has been booked successfully!`,
//     });

//     onSuccess();
//   };

//   const handleChange = (field: string, value: string | number) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//   };

//   if (!room) return null;

//   return (
//     <Dialog open={true} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Book Room {room.roomNumber}</DialogTitle>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="customerName">Customer Name *</Label>
//               <Input
//                 id="customerName"
//                 value={formData.customerName}
//                 onChange={(e) => handleChange('customerName', e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="customerPhone">Phone *</Label>
//               <Input
//                 id="customerPhone"
//                 type="tel"
//                 value={formData.customerPhone}
//                 onChange={(e) => handleChange('customerPhone', e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="customerEmail">Email *</Label>
//               <Input
//                 id="customerEmail"
//                 type="email"
//                 value={formData.customerEmail}
//                 onChange={(e) => handleChange('customerEmail', e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="idType">ID Type *</Label>
//               <select
//                 id="idType"
//                 value={formData.idType}
//                 onChange={(e) => handleChange('idType', e.target.value)}
//                 className="w-full px-3 py-2 border border-input rounded-lg bg-background"
//                 required
//               >
//                 <option value="pan">PAN</option>
//                 <option value="aadhaar">Aadhaar</option>
//               </select>
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="idNumber">ID Number *</Label>
//               <Input
//                 id="idNumber"
//                 value={formData.idNumber}
//                 onChange={(e) => handleChange('idNumber', e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="baseAmount">Base Amount (₹) *</Label>
//               <Input
//                 id="baseAmount"
//                 type="number"
//                 value={formData.baseAmount}
//                 onChange={(e) => handleChange('baseAmount', Number(e.target.value))}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="checkInDate">Check-In Date *</Label>
//               <Input
//                 id="checkInDate"
//                 type="date"
//                 value={formData.checkInDate}
//                 onChange={(e) => handleChange('checkInDate', e.target.value)}
//                 min={new Date().toISOString().split('T')[0]}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="checkOutDate">Check-Out Date *</Label>
//               <Input
//                 id="checkOutDate"
//                 type="date"
//                 value={formData.checkOutDate}
//                 onChange={(e) => handleChange('checkOutDate', e.target.value)}
//                 min={formData.checkInDate || new Date().toISOString().split('T')[0]}
//                 required
//               />
//             </div>
//           </div>

//           <div className="border-t pt-4 space-y-2">
//             <h4 className="font-semibold">Payment Summary</h4>
//             <div className="space-y-2 bg-secondary p-4 rounded-lg">
//               <div className="flex justify-between">
//                 <span>Base Amount</span>
//                 <span>₹{formData.baseAmount.toLocaleString()}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span>Service Charge ({currentUser?.serviceChargePercentage}%)</span>
//                 <span>₹{charges.serviceCharge.toLocaleString()}</span>
//               </div>
//               <div className="flex justify-between">
//                 <span>GST ({currentUser?.gstPercentage}%)</span>
//                 <span>₹{charges.gst.toLocaleString()}</span>
//               </div>
//               <div className="flex justify-between font-bold text-lg border-t pt-2">
//                 <span>Total Amount</span>
//                 <span>₹{charges.total.toLocaleString()}</span>
//               </div>
//             </div>
//           </div>

//           <div className="flex gap-3 justify-end pt-4">
//             <Button type="button" variant="outline" onClick={onClose}>
//               Cancel
//             </Button>
//             <Button type="submit">Confirm Booking</Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default BookingForm;


// import { useState, useEffect } from 'react';
// import { Booking } from '@/types/hotel';
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';

// interface BookingFormProps {
//   roomId: string;
//   preSelectedDate?: string | null;
//   spreadsheetId: string; // mandatory for backend
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
//   onSuccess: () => void;
// }

// const GOOGLE_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbwxjqFqIwnnt8n6f9mhlTIFwaWi0bW2VMQE2vGcn19Frf5D6XQ-J1naegCcwCKvwcEJ/exec';

// function jsonpRequest(url: string) {
//   return new Promise<any>((resolve, reject) => {
//     const callbackName = 'jsonp_callback_' + Math.round(100000 * Math.random());
//     (window as any)[callbackName] = function (data: any) {
//       delete (window as any)[callbackName];
//       document.body.removeChild(script);
//       resolve(data);
//     };
//     const script = document.createElement('script');
//     script.src = `${url}&callback=${callbackName}`;
//     script.onerror = () => reject(new Error('JSONP request failed'));
//     document.body.appendChild(script);
//   });
// }

// const BookingForm = ({
//   roomId,
//   preSelectedDate,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
//   onSuccess,
// }: BookingFormProps) => {
//   const { toast } = useToast();

//   const [formData, setFormData] = useState({
//     customerName: '',
//     customerPhone: '',
//     customerEmail: '',
//     idType: 'pan' as 'pan' | 'aadhaar',
//     idNumber: '',
//     checkInDate: preSelectedDate || '',
//     checkOutDate: '',
//     baseAmount: 0,
//   });

//   const [isSubmitting, setIsSubmitting] = useState(false);

//   // Fetch room base price
//   useEffect(() => {
//     if (!spreadsheetId || !roomId) return;
//     const url = `${GOOGLE_SCRIPT_URL}?action=getRooms&spreadsheetid=${spreadsheetId}`;
//     jsonpRequest(url)
//       .then((data) => {
//         if (data.rooms) {
//           const room = data.rooms.find((r: any) => r.roomId === roomId);
//           if (room) setFormData((prev) => ({ ...prev, baseAmount: Number(room.price || 0) }));
//         }
//       })
//       .catch(() => {
//         toast({ title: 'Error', description: 'Failed to fetch room data', variant: 'destructive' });
//       });
//   }, [roomId, spreadsheetId, toast]);

//   const calculateCharges = () => {
//     const serviceCharge = (formData.baseAmount * 10) / 100; // 10%
//     const gst = ((formData.baseAmount + serviceCharge) * 12) / 100; // 12%
//     const total = formData.baseAmount + serviceCharge + gst;
//     return { serviceCharge, gst, total };
//   };

//   const charges = calculateCharges();

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     const payload: Booking = {
//       id: Date.now().toString(),
//       hotelId,
//       customerId,
//       roomId,
//       customerName: formData.customerName,
//       customerPhone: formData.customerPhone,
//       customerEmail: formData.customerEmail,
//       idType: formData.idType,
//       idNumber: formData.idNumber,
//       checkInDate: formData.checkInDate,
//       checkOutDate: formData.checkOutDate,
//       baseAmount: formData.baseAmount,
//       serviceCharge: charges.serviceCharge,
//       gst: charges.gst,
//       totalAmount: charges.total,
//       status: 'confirmed',
//       createdAt: new Date().toISOString(),
//     };

//     const params = new URLSearchParams({
//       action: 'addBooking',
//       spreadsheetid: spreadsheetId,
//       booking: JSON.stringify(payload),
//     });

//     try {
//       const data = await jsonpRequest(`${GOOGLE_SCRIPT_URL}?${params.toString()}`);
//       if (data.success) {
//         toast({ title: 'Booking Confirmed', description: `Room booked successfully!` });
//         onSuccess();
//         onClose();
//       } else {
//         toast({ title: 'Error', description: data.message || data.error, variant: 'destructive' });
//       }
//     } catch (err: any) {
//       toast({ title: 'Error', description: err.message || 'Failed to book room', variant: 'destructive' });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleChange = (field: string, value: string | number) =>
//     setFormData((prev) => ({ ...prev, [field]: value }));

//   return (
//     <Dialog open={true} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Book Room</DialogTitle>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             {/* All input fields */}
//             <div className="space-y-2">
//               <Label htmlFor="customerName">Customer Name *</Label>
//               <Input
//                 id="customerName"
//                 value={formData.customerName}
//                 onChange={(e) => handleChange('customerName', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="customerPhone">Phone *</Label>
//               <Input
//                 id="customerPhone"
//                 type="tel"
//                 value={formData.customerPhone}
//                 onChange={(e) => handleChange('customerPhone', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="customerEmail">Email *</Label>
//               <Input
//                 id="customerEmail"
//                 type="email"
//                 value={formData.customerEmail}
//                 onChange={(e) => handleChange('customerEmail', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="idType">ID Type *</Label>
//               <select
//                 id="idType"
//                 value={formData.idType}
//                 onChange={(e) => handleChange('idType', e.target.value)}
//                 className="w-full px-3 py-2 border border-input rounded-lg bg-background"
//               >
//                 <option value="pan">PAN</option>
//                 <option value="aadhaar">Aadhaar</option>
//               </select>
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="idNumber">ID Number *</Label>
//               <Input
//                 id="idNumber"
//                 value={formData.idNumber}
//                 onChange={(e) => handleChange('idNumber', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="checkInDate">Check-In Date *</Label>
//               <Input
//                 id="checkInDate"
//                 type="date"
//                 value={formData.checkInDate}
//                 onChange={(e) => handleChange('checkInDate', e.target.value)}
//                 min={new Date().toISOString().split('T')[0]}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="checkOutDate">Check-Out Date *</Label>
//               <Input
//                 id="checkOutDate"
//                 type="date"
//                 value={formData.checkOutDate}
//                 onChange={(e) => handleChange('checkOutDate', e.target.value)}
//                 min={formData.checkInDate || new Date().toISOString().split('T')[0]}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Base Amount (₹)</Label>
//               <Input id="baseAmount" value={formData.baseAmount} readOnly />
//             </div>
//             <div className="space-y-2">
//               <Label>Service Charge (10%)</Label>
//               <Input id="serviceCharge" value={charges.serviceCharge.toFixed(2)} readOnly />
//             </div>
//             <div className="space-y-2">
//               <Label>GST (12%)</Label>
//               <Input id="gst" value={charges.gst.toFixed(2)} readOnly />
//             </div>
//             <div className="space-y-2">
//               <Label>Total Amount</Label>
//               <Input id="totalAmount" value={charges.total.toFixed(2)} readOnly />
//             </div>
//           </div>

//           <div className="flex gap-3 justify-end pt-4">
//             <Button type="button" variant="outline" onClick={onClose}>
//               Cancel
//             </Button>
//             <Button type="submit" disabled={isSubmitting}>
//               {isSubmitting ? 'Booking...' : 'Confirm Booking'}
//             </Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default BookingForm;


// import { useState, useEffect } from 'react';
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';
// import { Booking } from '@/types/hotel';

// interface BookingFormProps {
//   roomId: string;
//   preSelectedDate?: string | null;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
//   onSuccess: () => void;
// }

// const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwCJDMGVSeWHeMWGSRZ9rLWdp0oNXMxqH5kKuNQS2QS67modyFh9sowm6naNhywdIY/exec';

// function jsonpRequest(url: string) {
//   return new Promise<any>((resolve, reject) => {
//     const callbackName = 'jsonp_callback_' + Math.round(100000 * Math.random());
//     (window as any)[callbackName] = function (data: any) {
//       delete (window as any)[callbackName];
//       document.body.removeChild(script);
//       resolve(data);
//     };
//     const script = document.createElement('script');
//     script.src = `${url}&callback=${callbackName}`;
//     script.onerror = () => reject(new Error('JSONP request failed'));
//     document.body.appendChild(script);
//   });
// }

// export default function BookingForm({ roomId, preSelectedDate, spreadsheetId, hotelId, customerId, onClose, onSuccess }: BookingFormProps) {
//   const { toast } = useToast();

//   const [formData, setFormData] = useState({
//     customerName: '',
//     customerPhone: '',
//     customerEmail: '',
//     idType: 'pan' as 'pan' | 'aadhaar',
//     idNumber: '',
//     checkInDate: preSelectedDate || '',
//     checkOutDate: '',
//     baseAmount: 0,
//   });

//   const [isSubmitting, setIsSubmitting] = useState(false);

//   useEffect(() => {
//     if (!spreadsheetId || !roomId) return;
//     jsonpRequest(`${GOOGLE_SCRIPT_URL}?action=getRooms&spreadsheetid=${spreadsheetId}`)
//       .then((data) => {
//         if (data.rooms) {
//           const room = data.rooms.find((r: any) => r.roomId === roomId);
//           if (room) setFormData(prev => ({ ...prev, baseAmount: Number(room.price || 0) }));
//         }
//       })
//       .catch(() => toast({ title: 'Error', description: 'Failed to fetch room data', variant: 'destructive' }));
//   }, [roomId, spreadsheetId, toast]);

//   const calculateCharges = () => {
//     const serviceCharge = (formData.baseAmount * 10) / 100;
//     const gst = ((formData.baseAmount + serviceCharge) * 12) / 100;
//     const total = formData.baseAmount + serviceCharge + gst;
//     return { serviceCharge, gst, total };
//   };

//   const charges = calculateCharges();

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     const payload: Booking = {
//       id: Date.now().toString(),
//       hotelId,
//       customerId,
//       roomId,
//       customerName: formData.customerName,
//       customerPhone: formData.customerPhone,
//       customerEmail: formData.customerEmail,
//       idType: formData.idType,
//       idNumber: formData.idNumber,
//       checkInDate: formData.checkInDate,
//       checkOutDate: formData.checkOutDate,
//       baseAmount: formData.baseAmount,
//       serviceCharge: charges.serviceCharge,
//       gst: charges.gst,
//       totalAmount: charges.total,
//       status: 'confirmed',
//       createdAt: new Date().toISOString(),
//     };

//     const params = new URLSearchParams({
//       action: 'addBooking',
//       spreadsheetid: spreadsheetId,
//       booking: JSON.stringify(payload),
//     });

//     try {
//       const data = await jsonpRequest(`${GOOGLE_SCRIPT_URL}?${params.toString()}`);
//       if (data.success) {
//         toast({ title: 'Booking Confirmed', description: `Room booked successfully!` });
//         onSuccess();
//         onClose();
//       } else {
//         toast({ title: 'Error', description: data.message || data.error, variant: 'destructive' });
//       }
//     } catch (err: any) {
//       toast({ title: 'Error', description: err.message || 'Failed to book room', variant: 'destructive' });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleChange = (field: string, value: string | number) => setFormData(prev => ({ ...prev, [field]: value }));

//   return (
//     <Dialog open={true} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Book Room</DialogTitle>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="customerName">Customer Name *</Label>
//               <Input id="customerName" value={formData.customerName} onChange={e => handleChange('customerName', e.target.value)} required />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="customerPhone">Phone *</Label>
//               <Input id="customerPhone" type="tel" value={formData.customerPhone} onChange={e => handleChange('customerPhone', e.target.value)} required />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="customerEmail">Email *</Label>
//               <Input id="customerEmail" type="email" value={formData.customerEmail} onChange={e => handleChange('customerEmail', e.target.value)} required />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="idType">ID Type *</Label>
//               <select id="idType" value={formData.idType} onChange={e => handleChange('idType', e.target.value)} className="w-full px-3 py-2 border border-input rounded-lg bg-background">
//                 <option value="pan">PAN</option>
//                 <option value="aadhaar">Aadhaar</option>
//               </select>
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="idNumber">ID Number *</Label>
//               <Input id="idNumber" value={formData.idNumber} onChange={e => handleChange('idNumber', e.target.value)} required />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="checkInDate">Check-In Date *</Label>
//               <Input id="checkInDate" type="date" value={formData.checkInDate} onChange={e => handleChange('checkInDate', e.target.value)} min={new Date().toISOString().split('T')[0]} required />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="checkOutDate">Check-Out Date *</Label>
//               <Input id="checkOutDate" type="date" value={formData.checkOutDate} onChange={e => handleChange('checkOutDate', e.target.value)} min={formData.checkInDate || new Date().toISOString().split('T')[0]} required />
//             </div>
//             <div className="space-y-2"><Label>Base Amount (₹)</Label><Input id="baseAmount" value={formData.baseAmount} readOnly /></div>
//             <div className="space-y-2"><Label>Service Charge (10%)</Label><Input id="serviceCharge" value={charges.serviceCharge.toFixed(2)} readOnly /></div>
//             <div className="space-y-2"><Label>GST (12%)</Label><Input id="gst" value={charges.gst.toFixed(2)} readOnly /></div>
//             <div className="space-y-2"><Label>Total Amount</Label><Input id="totalAmount" value={charges.total.toFixed(2)} readOnly /></div>
//           </div>

//           <div className="flex gap-3 justify-end pt-4">
//             <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
//             <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Booking...' : 'Confirm Booking'}</Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// }


// import { useState, useEffect } from 'react';
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';

// interface BookingFormProps {
//   roomId: string;
//   preSelectedDate?: string | null;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
//   onSuccess: () => void;
// }

// const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwCJDMGVSeWHeMWGSRZ9rLWdp0oNXMxqH5kKuNQS2QS67modyFh9sowm6naNhywdIY/exec';

// function jsonpRequest(url: string) {
//   return new Promise<any>((resolve, reject) => {
//     const callbackName = 'cb_' + Math.random().toString(36).substring(2, 15);
//     (window as any)[callbackName] = (data: any) => {
//       delete (window as any)[callbackName];
//       document.body.removeChild(script);
//       resolve(data);
//     };
//     const script = document.createElement('script');
//     script.src = `${url}&callback=${callbackName}`;
//     script.onerror = () => reject(new Error('JSONP request failed'));
//     document.body.appendChild(script);
//   });
// }

// export default function BookingForm({ roomId, preSelectedDate, spreadsheetId, hotelId, customerId, onClose, onSuccess }: BookingFormProps) {
//   const { toast } = useToast();
//   const [formData, setFormData] = useState({
//     customerName: '',
//     customerPhone: '',
//     customerEmail: '',
//     idType: 'pan' as 'pan' | 'aadhaar',
//     idNumber: '',
//     checkInDate: preSelectedDate || '',
//     checkOutDate: '',
//     baseAmount: 0,
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const calculateCharges = () => {
//     const serviceCharge = (formData.baseAmount * 10) / 100;
//     const gst = ((formData.baseAmount + serviceCharge) * 12) / 100;
//     const total = formData.baseAmount + serviceCharge + gst;
//     return { serviceCharge, gst, total };
//   };

//   const charges = calculateCharges();

//   const handleChange = (field: string, value: string | number) =>
//     setFormData(prev => ({ ...prev, [field]: value }));

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     try {
//       // 1️⃣ Add customer
//       const customerPayload = {
//         id: Date.now().toString(),
//         name: formData.customerName,
//         phone: formData.customerPhone,
//         email: formData.customerEmail,
//         idNumber: formData.idNumber,
//         createdAt: new Date().toISOString(),
//       };
//       await jsonpRequest(`${APPS_SCRIPT_URL}?action=addCustomer&spreadsheetid=${spreadsheetId}&customer=${JSON.stringify(customerPayload)}`);

//       // 2️⃣ Add booking
//       const bookingPayload = {
//         bookingId: Date.now().toString(),
//         roomId,
//         customerId: customerPayload.id,
//         fromDate: formData.checkInDate,
//         toDate: formData.checkOutDate,
//         status: 'booked',
//         amount: formData.baseAmount,
//         service: charges.serviceCharge,
//         gst: charges.gst,
//         total: charges.total,
//         createdAt: new Date().toISOString(),
//       };
//       await jsonpRequest(`${APPS_SCRIPT_URL}?action=addBooking&spreadsheetid=${spreadsheetId}&booking=${JSON.stringify(bookingPayload)}`);

//       // 3️⃣ Update room status
//       await jsonpRequest(`${APPS_SCRIPT_URL}?action=updateRoomStatus&spreadsheetid=${spreadsheetId}&roomId=${roomId}&status=booked`);

//       toast({ title: 'Booking Confirmed', description: 'Room booked successfully!' });
//       onSuccess();
//       onClose();
//     } catch (err: any) {
//       toast({ title: 'Error', description: err.message || 'Failed to book room', variant: 'destructive' });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <Dialog open={true} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Book Room</DialogTitle>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label>Name *</Label>
//               <Input value={formData.customerName} onChange={e => handleChange('customerName', e.target.value)} required />
//             </div>
//             <div className="space-y-2">
//               <Label>Phone *</Label>
//               <Input value={formData.customerPhone} onChange={e => handleChange('customerPhone', e.target.value)} required />
//             </div>
//             <div className="space-y-2">
//               <Label>Email *</Label>
//               <Input value={formData.customerEmail} onChange={e => handleChange('customerEmail', e.target.value)} required />
//             </div>
//             <div className="space-y-2">
//               <Label>ID Type *</Label>
//               <select value={formData.idType} onChange={e => handleChange('idType', e.target.value)} className="w-full border rounded p-2">
//                 <option value="pan">PAN</option>
//                 <option value="aadhaar">Aadhaar</option>
//               </select>
//             </div>
//             <div className="space-y-2">
//               <Label>ID Number *</Label>
//               <Input value={formData.idNumber} onChange={e => handleChange('idNumber', e.target.value)} required />
//             </div>
//             <div className="space-y-2">
//               <Label>Check-In *</Label>
//               <Input type="date" value={formData.checkInDate} min={new Date().toISOString().split('T')[0]} onChange={e => handleChange('checkInDate', e.target.value)} required />
//             </div>
//             <div className="space-y-2">
//               <Label>Check-Out *</Label>
//               <Input type="date" value={formData.checkOutDate} min={formData.checkInDate} onChange={e => handleChange('checkOutDate', e.target.value)} required />
//             </div>
//           </div>

//           <div className="flex justify-end gap-3 pt-4">
//             <Button variant="outline" onClick={onClose}>Cancel</Button>
//             <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Booking...' : 'Confirm Booking'}</Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// }


// import { useState } from 'react';
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';

// interface BookingFormProps {
//   roomId: string;
//   preSelectedDate?: string | null;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
//   onSuccess: () => void;
// }

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbzTlqfh5eomjHoihvRlkIiOxDoJ_s0_J5Wp8teEo17Qwmg-7998Tu_X0ko84-Ypz1I/exec';

// function jsonpRequest(url: string) {
//   return new Promise<any>((resolve, reject) => {
//     const callbackName = 'cb_' + Math.random().toString(36).substring(2, 15);
//     (window as any)[callbackName] = (data: any) => {
//       delete (window as any)[callbackName];
//       document.body.removeChild(script);
//       resolve(data);
//     };
//     const script = document.createElement('script');
//     script.src = `${url}&callback=${callbackName}`;
//     script.onerror = () => reject(new Error('JSONP request failed'));
//     document.body.appendChild(script);
//   });
// }

// export default function BookingForm({
//   roomId,
//   preSelectedDate,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
//   onSuccess,
// }: BookingFormProps) {
//   const { toast } = useToast();
//   const [formData, setFormData] = useState({
//     customerName: '',
//     customerPhone: '',
//     customerEmail: '',
//     idType: 'pan' as 'pan' | 'aadhaar',
//     idNumber: '',
//     checkInDate: preSelectedDate || '',
//     checkOutDate: '',
//     baseAmount: 0,
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const calculateCharges = () => {
//     const serviceCharge = (formData.baseAmount * 10) / 100;
//     const gst = ((formData.baseAmount + serviceCharge) * 12) / 100;
//     const total = formData.baseAmount + serviceCharge + gst;
//     return { serviceCharge, gst, total };
//   };

//   const charges = calculateCharges();

//   const handleChange = (field: string, value: string | number) =>
//     setFormData((prev) => ({ ...prev, [field]: value }));

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);

//     try {
//       // 1️⃣ Add customer
//       const customerPayload = {
//         name: formData.customerName,
//         phone: formData.customerPhone,
//         email: formData.customerEmail,
//         idNumber: formData.idNumber,
//       };

//       const customerRes = await jsonpRequest(
//         `${APPS_SCRIPT_URL}?action=addCustomer&spreadsheetid=${spreadsheetId}&name=${encodeURIComponent(
//           customerPayload.name
//         )}&phone=${encodeURIComponent(customerPayload.phone)}&email=${encodeURIComponent(
//           customerPayload.email
//         )}&idNumber=${encodeURIComponent(customerPayload.idNumber)}`
//       );

//       const customerId = customerRes.customerId;

//       // 2️⃣ Add booking
//       const bookingPayload = {
//         roomId,
//         customerId,
//         fromDate: formData.checkInDate,
//         toDate: formData.checkOutDate,
//         status: 'booked',
//         amount: formData.baseAmount,
//         service: charges.serviceCharge,
//         gst: charges.gst,
//         total: charges.total,
//       };

//       await jsonpRequest(
//         `${APPS_SCRIPT_URL}?action=addBooking&spreadsheetid=${spreadsheetId}&roomId=${roomId}&customerId=${customerId}&fromDate=${bookingPayload.fromDate}&toDate=${bookingPayload.toDate}&status=${bookingPayload.status}&amount=${bookingPayload.amount}&service=${bookingPayload.service}&gst=${bookingPayload.gst}&total=${bookingPayload.total}`
//       );

//       // 3️⃣ Update room status
//       await jsonpRequest(
//         `${APPS_SCRIPT_URL}?action=updateRoomStatus&spreadsheetid=${spreadsheetId}&roomId=${roomId}&status=booked`
//       );

//       toast({ title: 'Booking Confirmed', description: 'Room booked successfully!' });
//       onSuccess();
//       onClose();
//     } catch (err: any) {
//       toast({
//         title: 'Error',
//         description: err.message || 'Failed to book room',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <Dialog open={true} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Book Room</DialogTitle>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label>Name *</Label>
//               <Input
//                 value={formData.customerName}
//                 onChange={(e) => handleChange('customerName', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Phone *</Label>
//               <Input
//                 value={formData.customerPhone}
//                 onChange={(e) => handleChange('customerPhone', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Email *</Label>
//               <Input
//                 value={formData.customerEmail}
//                 onChange={(e) => handleChange('customerEmail', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>ID Type *</Label>
//               <select
//                 value={formData.idType}
//                 onChange={(e) => handleChange('idType', e.target.value)}
//                 className="w-full border rounded p-2"
//               >
//                 <option value="pan">PAN</option>
//                 <option value="aadhaar">Aadhaar</option>
//               </select>
//             </div>
//             <div className="space-y-2">
//               <Label>ID Number *</Label>
//               <Input
//                 value={formData.idNumber}
//                 onChange={(e) => handleChange('idNumber', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Check-In *</Label>
//               <Input
//                 type="date"
//                 value={formData.checkInDate}
//                 min={new Date().toISOString().split('T')[0]}
//                 onChange={(e) => handleChange('checkInDate', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Check-Out *</Label>
//               <Input
//                 type="date"
//                 value={formData.checkOutDate}
//                 min={formData.checkInDate}
//                 onChange={(e) => handleChange('checkOutDate', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2 col-span-2">
//               <Label>Base Amount *</Label>
//               <Input
//                 type="number"
//                 value={formData.baseAmount}
//                 onChange={(e) => handleChange('baseAmount', parseFloat(e.target.value))}
//                 required
//               />
//             </div>
//           </div>

//           <div className="flex justify-end gap-3 pt-4">
//             <Button variant="outline" onClick={onClose}>
//               Cancel
//             </Button>
//             <Button type="submit" disabled={isSubmitting}>
//               {isSubmitting ? 'Booking...' : 'Confirm Booking'}
//             </Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// }



// import { useState } from 'react';
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';

// interface BookingFormProps {
//   roomId: string;
//   preSelectedDate?: string | null;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
//   onSuccess: () => void;
// }

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbzTlqfh5eomjHoihvRlkIiOxDoJ_s0_J5Wp8teEo17Qwmg-7998Tu_X0ko84-Ypz1I/exec';

// function jsonpRequest(url: string) {
//   return new Promise<any>((resolve, reject) => {
//     const callbackName = 'cb_' + Math.random().toString(36).substring(2, 15);
//     (window as any)[callbackName] = (data: any) => {
//       delete (window as any)[callbackName];
//       document.body.removeChild(script);
//       resolve(data);
//     };
//     const script = document.createElement('script');
//     script.src = `${url}&callback=${callbackName}`;
//     script.onerror = () => reject(new Error('JSONP request failed'));
//     document.body.appendChild(script);
//   });
// }

// export default function BookingForm({
//   roomId,
//   preSelectedDate,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
//   onSuccess,
// }: BookingFormProps) {
//   const { toast } = useToast();
//   const [formData, setFormData] = useState({
//     customerName: '',
//     customerPhone: '',
//     customerEmail: '',
//     idType: 'pan' as 'pan' | 'aadhaar',
//     idNumber: '',
//     checkInDate: preSelectedDate || '',
//     checkOutDate: '',
//     baseAmount: 0,
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const calculateCharges = () => {
//     const serviceCharge = (formData.baseAmount * 10) / 100;
//     const gst = ((formData.baseAmount + serviceCharge) * 12) / 100;
//     const total = formData.baseAmount + serviceCharge + gst;
//     return { serviceCharge, gst, total };
//   };
//   const charges = calculateCharges();

//   const handleChange = (field: string, value: string | number) =>
//     setFormData((prev) => ({ ...prev, [field]: value }));

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);
//     try {
//       const customerRes = await jsonpRequest(
//         `${APPS_SCRIPT_URL}?action=addCustomer&spreadsheetid=${spreadsheetId}&name=${encodeURIComponent(
//           formData.customerName
//         )}&phone=${encodeURIComponent(formData.customerPhone)}&email=${encodeURIComponent(
//           formData.customerEmail
//         )}&idNumber=${encodeURIComponent(formData.idNumber)}`
//       );

//       const newCustomerId = customerRes.customerId;

//       await jsonpRequest(
//         `${APPS_SCRIPT_URL}?action=addBooking&spreadsheetid=${spreadsheetId}&roomId=${roomId}&customerId=${newCustomerId}&fromDate=${formData.checkInDate}&toDate=${formData.checkOutDate}&status=booked&amount=${formData.baseAmount}&service=${charges.serviceCharge}&gst=${charges.gst}&total=${charges.total}`
//       );

//       await jsonpRequest(
//         `${APPS_SCRIPT_URL}?action=updateRoomStatus&spreadsheetid=${spreadsheetId}&roomId=${roomId}&status=booked`
//       );

//       toast({ title: 'Booking Confirmed', description: 'Room booked successfully!' });
//       onSuccess();
//       onClose();
//     } catch (err: any) {
//       toast({
//         title: 'Error',
//         description: err.message || 'Failed to book room',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <Dialog open={true} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Book Room</DialogTitle>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label>Name *</Label>
//               <Input
//                 value={formData.customerName}
//                 onChange={(e) => handleChange('customerName', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Phone *</Label>
//               <Input
//                 value={formData.customerPhone}
//                 onChange={(e) => handleChange('customerPhone', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Email *</Label>
//               <Input
//                 value={formData.customerEmail}
//                 onChange={(e) => handleChange('customerEmail', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>ID Type *</Label>
//               <select
//                 value={formData.idType}
//                 onChange={(e) => handleChange('idType', e.target.value)}
//                 className="w-full border rounded p-2"
//               >
//                 <option value="pan">PAN</option>
//                 <option value="aadhaar">Aadhaar</option>
//               </select>
//             </div>
//             <div className="space-y-2">
//               <Label>ID Number *</Label>
//               <Input
//                 value={formData.idNumber}
//                 onChange={(e) => handleChange('idNumber', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Check-In *</Label>
//               <Input
//                 type="date"
//                 value={formData.checkInDate}
//                 min={new Date().toISOString().split('T')[0]}
//                 onChange={(e) => handleChange('checkInDate', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Check-Out *</Label>
//               <Input
//                 type="date"
//                 value={formData.checkOutDate}
//                 min={formData.checkInDate}
//                 onChange={(e) => handleChange('checkOutDate', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2 col-span-2">
//               <Label>Base Amount *</Label>
//               <Input
//                 type="number"
//                 value={formData.baseAmount}
//                 onChange={(e) => handleChange('baseAmount', parseFloat(e.target.value))}
//                 required
//               />
//             </div>
//           </div>

//           <div className="flex justify-end gap-3 pt-4">
//             <Button variant="outline" onClick={onClose}>
//               Cancel
//             </Button>
//             <Button type="submit" disabled={isSubmitting}>
//               {isSubmitting ? 'Booking...' : 'Confirm Booking'}
//             </Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// }



// import { useState, useEffect } from 'react';
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';

// interface BookingFormProps {
//   roomId: string;
//   room: any; // full room object passed from parent
//   preSelectedDateRange?: { from?: string; to?: string } | null;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
//   onSuccess: () => void;
//   mode?: 'book' | 'block' | 'maintenance';
// }

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbzTlqfh5eomjHoihvRlkIiOxDoJ_s0_J5Wp8teEo17Qwmg-7998Tu_X0ko84-Ypz1I/exec';

// function jsonpRequest(url: string) {
//   return new Promise<any>((resolve, reject) => {
//     const callbackName = 'cb_' + Math.random().toString(36).substring(2, 15);
//     (window as any)[callbackName] = (data: any) => {
//       delete (window as any)[callbackName];
//       if (script.parentNode) document.body.removeChild(script);
//       resolve(data);
//     };
//     const script = document.createElement('script');
//     script.src = `${url}${url.includes('?') ? '&' : '?'}callback=${callbackName}`;
//     script.onerror = () => {
//       if (script.parentNode) document.body.removeChild(script);
//       reject(new Error('JSONP request failed'));
//     };
//     document.body.appendChild(script);
//   });
// }

// export default function BookingForm({
//   roomId,
//   room,
//   preSelectedDateRange,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
//   onSuccess,
//   mode = 'book',
// }: BookingFormProps) {
//   const { toast } = useToast();

//   // default checkout is next day if preselected from exists
//   const defaultCheckIn = preSelectedDateRange?.from ?? '';
//   const defaultCheckOut =
//     preSelectedDateRange?.to ??
//     (preSelectedDateRange?.from
//       ? (() => {
//           const d = new Date(preSelectedDateRange.from);
//           d.setDate(d.getDate() + 1);
//           return d.toISOString().split('T')[0];
//         })()
//       : '');

//   const [formData, setFormData] = useState({
//     customerName: '',
//     customerPhone: '',
//     customerEmail: '',
//     idType: 'pan' as 'pan' | 'aadhaar',
//     idNumber: '',
//     checkInDate: defaultCheckIn,
//     checkOutDate: defaultCheckOut,
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   useEffect(() => {
//     // update defaults if preSelectedDateRange changes
//     setFormData((prev) => ({
//       ...prev,
//       checkInDate: preSelectedDateRange?.from ?? prev.checkInDate,
//       checkOutDate:
//         preSelectedDateRange?.to ??
//         (preSelectedDateRange?.from
//           ? (() => {
//               const d = new Date(preSelectedDateRange.from);
//               d.setDate(d.getDate() + 1);
//               return d.toISOString().split('T')[0];
//             })()
//           : prev.checkOutDate),
//     }));
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [preSelectedDateRange]);

//   const nights = (() => {
//     if (!formData.checkInDate || !formData.checkOutDate) return 0;
//     const a = new Date(formData.checkInDate);
//     const b = new Date(formData.checkOutDate);
//     const diff = Math.ceil((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
//     return diff > 0 ? diff : 0;
//   })();

//   // price calculation based on room.price and number of nights
//   const roomPrice = parseFloat(String(room?.price || 0)) || 0;
//   const calculateCharges = () => {
//     const baseAmount = roomPrice * nights;
//     const serviceCharge = (baseAmount * 10) / 100; // 10%
//     const gst = ((baseAmount + serviceCharge) * 12) / 100; // 12% on (base + service)
//     const total = baseAmount + serviceCharge + gst;
//     return { baseAmount, serviceCharge, gst, total };
//   };
//   const charges = calculateCharges();

//   const handleChange = (field: string, value: string | number) =>
//     setFormData((prev) => ({ ...prev, [field]: value }));

//   const validateDates = () => {
//     if (!formData.checkInDate || !formData.checkOutDate) {
//       toast({ title: 'Dates required', description: 'Please select check-in and check-out dates', variant: 'destructive' });
//       return false;
//     }
//     const ci = new Date(formData.checkInDate);
//     const co = new Date(formData.checkOutDate);
//     if (co <= ci) {
//       toast({ title: 'Invalid dates', description: 'Check-out must be after check-in', variant: 'destructive' });
//       return false;
//     }
//     return true;
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!validateDates()) return;
//     setIsSubmitting(true);
//     try {
//       // For booking mode: create customer then booking with amounts
//       // For block/maintenance: directly create a booking with status = mode and amounts = 0
//       if (mode === 'book') {
//         // basic validation for customer fields
//         if (!formData.customerName || !formData.customerPhone || !formData.customerEmail) {
//           toast({ title: 'Customer required', description: 'Please fill customer details', variant: 'destructive' });
//           setIsSubmitting(false);
//           return;
//         }

//         // add customer
//         const customerRes = await jsonpRequest(
//           `${APPS_SCRIPT_URL}?action=addCustomer&spreadsheetid=${spreadsheetId}&name=${encodeURIComponent(
//             formData.customerName
//           )}&phone=${encodeURIComponent(formData.customerPhone)}&email=${encodeURIComponent(
//             formData.customerEmail
//           )}&idNumber=${encodeURIComponent(formData.idNumber)}`
//         );

//         const newCustomerId = customerRes?.customerId ?? customerId ?? '';

//         // add booking with calculated amounts
//         await jsonpRequest(
//           `${APPS_SCRIPT_URL}?action=addBooking&spreadsheetid=${spreadsheetId}&roomId=${encodeURIComponent(
//             roomId
//           )}&customerId=${encodeURIComponent(newCustomerId)}&fromDate=${encodeURIComponent(
//             formData.checkInDate
//           )}&toDate=${encodeURIComponent(formData.checkOutDate)}&status=booked&amount=${encodeURIComponent(
//             charges.baseAmount.toFixed(2)
//           )}&service=${encodeURIComponent(charges.serviceCharge.toFixed(2))}&gst=${encodeURIComponent(
//             charges.gst.toFixed(2)
//           )}&total=${encodeURIComponent(charges.total.toFixed(2))}`
//         );

//         // update room default status for this room to booked? Usually we'd mark dates only; but if you want default room.status updated:
//         // await jsonpRequest(`${APPS_SCRIPT_URL}?action=updateRoomStatus&spreadsheetid=${spreadsheetId}&roomId=${roomId}&status=booked`);

//         toast({ title: 'Booking Confirmed', description: `Booked ${nights} night(s). Total ₹${charges.total.toFixed(2)}` });
//         onSuccess();
//       } else {
//         // block or maintenance
//         // create a booking-like entry with status = mode (blocked/maintenance) and zero amounts
//         await jsonpRequest(
//           `${APPS_SCRIPT_URL}?action=addBooking&spreadsheetid=${spreadsheetId}&roomId=${encodeURIComponent(
//             roomId
//           )}&customerId=&fromDate=${encodeURIComponent(formData.checkInDate)}&toDate=${encodeURIComponent(
//             formData.checkOutDate
//           )}&status=${encodeURIComponent(mode)}&amount=0&service=0&gst=0&total=0`
//         );

//         toast({ title: mode === 'block' ? 'Blocked' : 'Maintenance set', description: `Room ${mode} from ${formData.checkInDate} to ${formData.checkOutDate}` });
//         onSuccess();
//       }
//     } catch (err: any) {
//       console.error('booking error', err);
//       toast({
//         title: 'Error',
//         description: err?.message || 'Failed to complete action',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const title = mode === 'book' ? 'Book Room' : mode === 'block' ? 'Block Room Dates' : 'Set Under Maintenance';

//   return (
//     <Dialog open={true} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>{title}</DialogTitle>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {/* Show customer fields only for booking */}
//           {mode === 'book' && (
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label>Name *</Label>
//                 <Input
//                   value={formData.customerName}
//                   onChange={(e) => handleChange('customerName', e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label>Phone *</Label>
//                 <Input
//                   value={formData.customerPhone}
//                   onChange={(e) => handleChange('customerPhone', e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label>Email *</Label>
//                 <Input
//                   value={formData.customerEmail}
//                   onChange={(e) => handleChange('customerEmail', e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label>ID Type *</Label>
//                 <select
//                   value={formData.idType}
//                   onChange={(e) => handleChange('idType', e.target.value)}
//                   className="w-full border rounded p-2"
//                 >
//                   <option value="pan">PAN</option>
//                   <option value="aadhaar">Aadhaar</option>
//                 </select>
//               </div>
//               <div className="space-y-2">
//                 <Label>ID Number *</Label>
//                 <Input
//                   value={formData.idNumber}
//                   onChange={(e) => handleChange('idNumber', e.target.value)}
//                   required
//                 />
//               </div>
//             </div>
//           )}

//           {/* Dates - same UI for all modes */}
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label>Check-In *</Label>
//               <Input
//                 type="date"
//                 value={formData.checkInDate}
//                 min={new Date().toISOString().split('T')[0]}
//                 onChange={(e) => {
//                   handleChange('checkInDate', e.target.value);
//                   // if checkout before or equal, auto-set checkout to next day
//                   if (!formData.checkOutDate || new Date(e.target.value) >= new Date(formData.checkOutDate)) {
//                     const d = new Date(e.target.value);
//                     d.setDate(d.getDate() + 1);
//                     handleChange('checkOutDate', d.toISOString().split('T')[0]);
//                   }
//                 }}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Check-Out *</Label>
//               <Input
//                 type="date"
//                 value={formData.checkOutDate}
//                 min={
//                   formData.checkInDate
//                     ? (() => {
//                         const d = new Date(formData.checkInDate);
//                         d.setDate(d.getDate() + 1);
//                         return d.toISOString().split('T')[0];
//                       })()
//                     : new Date().toISOString().split('T')[0]
//                 }
//                 onChange={(e) => handleChange('checkOutDate', e.target.value)}
//                 required
//               />
//             </div>
//           </div>

//           {/* Pricing shown only for booking mode (calculated) */}
//           {mode === 'book' && (
//             <div className="grid grid-cols-1 gap-2 p-2 border rounded">
//               <div className="flex justify-between">
//                 <div>Nights</div>
//                 <div>{nights}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>Base Amount (₹{roomPrice} x {nights})</div>
//                 <div>₹{charges.baseAmount.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>Service Charge (10%)</div>
//                 <div>₹{charges.serviceCharge.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>GST (12%)</div>
//                 <div>₹{charges.gst.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between font-semibold">
//                 <div>Total</div>
//                 <div>₹{charges.total.toFixed(2)}</div>
//               </div>
//             </div>
//           )}

//           <div className="flex justify-end gap-3 pt-4">
//             <Button variant="outline" onClick={onClose}>
//               Cancel
//             </Button>
//             <Button type="submit" disabled={isSubmitting}>
//               {isSubmitting ? (mode === 'book' ? 'Booking...' : 'Processing...') : mode === 'book' ? 'Confirm Booking' : mode === 'block' ? 'Block Dates' : 'Set Maintenance'}
//             </Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// }




// import { useState, useEffect } from 'react';
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';

// interface BookingFormProps {
//   roomId: string;
//   room: any;
//   preSelectedDateRange?: { from?: string; to?: string } | null;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
//   onSuccess: () => void;
//   mode?: 'book' | 'block' | 'maintenance';
// }

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbz1Zah1k7j4KaCMpBOucxofTIFkuyrWQfZBk4NXI0ujxIEPqwstdL3Vh5ejFQm_Mozb/exec';

// function jsonpRequest(url: string) {
//   return new Promise<any>((resolve, reject) => {
//     const callbackName = 'cb_' + Math.random().toString(36).substring(2, 15);
//     (window as any)[callbackName] = (data: any) => {
//       delete (window as any)[callbackName];
//       if (script.parentNode) document.body.removeChild(script);
//       resolve(data);
//     };
//     const script = document.createElement('script');
//     script.src = `${url}${url.includes('?') ? '&' : '?'}callback=${callbackName}`;
//     script.onerror = () => {
//       if (script.parentNode) document.body.removeChild(script);
//       reject(new Error('JSONP request failed'));
//     };
//     document.body.appendChild(script);
//   });
// }

// export default function BookingForm({
//   roomId,
//   room,
//   preSelectedDateRange,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
//   onSuccess,
//   mode = 'book',
// }: BookingFormProps) {
//   const { toast } = useToast();

//   // default checkout is next day if preselected from exists
//   const defaultCheckIn = preSelectedDateRange?.from ?? '';
//   const defaultCheckOut =
//     preSelectedDateRange?.to ??
//     (preSelectedDateRange?.from
//       ? (() => {
//           const d = new Date(preSelectedDateRange.from!);
//           d.setDate(d.getDate() + 1);
//           return d.toISOString().split('T')[0];
//         })()
//       : '');

//   const [formData, setFormData] = useState({
//     customerName: '',
//     customerPhone: '',
//     customerEmail: '',
//     idType: 'pan' as 'pan' | 'aadhaar',
//     idNumber: '',
//     checkInDate: defaultCheckIn,
//     checkOutDate: defaultCheckOut,
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   useEffect(() => {
//     setFormData((prev) => ({
//       ...prev,
//       checkInDate: preSelectedDateRange?.from ?? prev.checkInDate,
//       checkOutDate:
//         preSelectedDateRange?.to ??
//         (preSelectedDateRange?.from
//           ? (() => {
//               const d = new Date(preSelectedDateRange.from!);
//               d.setDate(d.getDate() + 1);
//               return d.toISOString().split('T')[0];
//             })()
//           : prev.checkOutDate),
//     }));
//   }, [preSelectedDateRange]);

//   const nights = (() => {
//     if (!formData.checkInDate || !formData.checkOutDate) return 0;
//     const a = new Date(formData.checkInDate);
//     const b = new Date(formData.checkOutDate);
//     const diff = Math.ceil((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
//     return diff > 0 ? diff : 0;
//   })();

//   const roomPrice = parseFloat(String(room?.price || 0)) || 0;
//   const calculateCharges = () => {
//     const baseAmount = roomPrice * nights;
//     const serviceCharge = (baseAmount * 10) / 100; // 10%
//     const gst = ((baseAmount + serviceCharge) * 12) / 100; // 12% on (base + service)
//     const total = baseAmount + serviceCharge + gst;
//     return { baseAmount, serviceCharge, gst, total };
//   };
//   const charges = calculateCharges();

//   const handleChange = (field: string, value: string | number) =>
//     setFormData((prev) => ({ ...prev, [field]: value }));

//   const validateDates = () => {
//     if (!formData.checkInDate || !formData.checkOutDate) {
//       toast({ title: 'Dates required', description: 'Please select check-in and check-out dates', variant: 'destructive' });
//       return false;
//     }
//     const ci = new Date(formData.checkInDate);
//     const co = new Date(formData.checkOutDate);
//     if (co <= ci) {
//       toast({ title: 'Invalid dates', description: 'Check-out must be after check-in', variant: 'destructive' });
//       return false;
//     }
//     return true;
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!validateDates()) return;
//     setIsSubmitting(true);
//     try {
//       if (mode === 'book') {
//         // Booking: validate customer details
//         if (!formData.customerName || !formData.customerPhone || !formData.customerEmail) {
//           toast({ title: 'Customer required', description: 'Please fill customer details', variant: 'destructive' });
//           setIsSubmitting(false);
//           return;
//         }
//         // Add customer
//         const customerRes = await jsonpRequest(
//           `${APPS_SCRIPT_URL}?action=addCustomer&spreadsheetid=${spreadsheetId}&name=${encodeURIComponent(
//             formData.customerName
//           )}&phone=${encodeURIComponent(formData.customerPhone)}&email=${encodeURIComponent(
//             formData.customerEmail
//           )}&idNumber=${encodeURIComponent(formData.idNumber)}`
//         );
//         const newCustomerId = customerRes?.customerId ?? customerId ?? '';

//         // Add booking record for given date range
//         await jsonpRequest(
//           `${APPS_SCRIPT_URL}?action=addBooking&spreadsheetid=${spreadsheetId}&roomId=${encodeURIComponent(
//             roomId
//           )}&customerId=${encodeURIComponent(newCustomerId)}&fromDate=${encodeURIComponent(
//             formData.checkInDate
//           )}&toDate=${encodeURIComponent(formData.checkOutDate)}&status=booked&amount=${encodeURIComponent(
//             charges.baseAmount.toFixed(2)
//           )}&service=${encodeURIComponent(charges.serviceCharge.toFixed(2))}&gst=${encodeURIComponent(
//             charges.gst.toFixed(2)
//           )}&total=${encodeURIComponent(charges.total.toFixed(2))}`
//         );

//         toast({
//           title: 'Booking Confirmed',
//           description: `Booked ${nights} night(s). Total ₹${charges.total.toFixed(2)}`,
//         });
//         onSuccess();
//       } else {
//         // block or maintenance — Status is set per booking, not as global room status
//         await jsonpRequest(
//           `${APPS_SCRIPT_URL}?action=addBooking&spreadsheetid=${spreadsheetId}&roomId=${encodeURIComponent(
//             roomId
//           )}&customerId=&fromDate=${encodeURIComponent(formData.checkInDate)}&toDate=${encodeURIComponent(
//             formData.checkOutDate
//           )}&status=${encodeURIComponent(mode)}&amount=0&service=0&gst=0&total=0`
//         );
//         toast({
//           title: mode === 'block' ? 'Blocked' : 'Maintenance set',
//           description: `Room ${mode} from ${formData.checkInDate} to ${formData.checkOutDate}`,
//         });
//         onSuccess();
//       }
//     } catch (err: any) {
//       console.error('booking error', err);
//       toast({
//         title: 'Error',
//         description: err?.message || 'Failed to complete action',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const title =
//     mode === 'book'
//       ? 'Book Room'
//       : mode === 'block'
//       ? 'Block Room Dates'
//       : 'Set Under Maintenance';

//   return (
//     <Dialog open={true} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>{title}</DialogTitle>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {mode === 'book' && (
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label>Name *</Label>
//                 <Input
//                   value={formData.customerName}
//                   onChange={e => handleChange('customerName', e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label>Phone *</Label>
//                 <Input
//                   value={formData.customerPhone}
//                   onChange={e => handleChange('customerPhone', e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label>Email *</Label>
//                 <Input
//                   value={formData.customerEmail}
//                   onChange={e => handleChange('customerEmail', e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label>ID Type *</Label>
//                 <select
//                   value={formData.idType}
//                   onChange={e => handleChange('idType', e.target.value)}
//                   className="w-full border rounded p-2"
//                 >
//                   <option value="pan">PAN</option>
//                   <option value="aadhaar">Aadhaar</option>
//                 </select>
//               </div>
//               <div className="space-y-2">
//                 <Label>ID Number *</Label>
//                 <Input
//                   value={formData.idNumber}
//                   onChange={e => handleChange('idNumber', e.target.value)}
//                   required
//                 />
//               </div>
//             </div>
//           )}

//           {/* Dates - same UI for all modes */}
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label>Check-In *</Label>
//               <Input
//                 type="date"
//                 value={formData.checkInDate}
//                 min={new Date().toISOString().split('T')[0]}
//                 onChange={e => {
//                   handleChange('checkInDate', e.target.value);
//                   if (!formData.checkOutDate || new Date(e.target.value) >= new Date(formData.checkOutDate)) {
//                     const d = new Date(e.target.value);
//                     d.setDate(d.getDate() + 1);
//                     handleChange('checkOutDate', d.toISOString().split('T')[0]);
//                   }
//                 }}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Check-Out *</Label>
//               <Input
//                 type="date"
//                 value={formData.checkOutDate}
//                 min={
//                   formData.checkInDate
//                     ? (() => {
//                         const d = new Date(formData.checkInDate);
//                         d.setDate(d.getDate() + 1);
//                         return d.toISOString().split('T')[0];
//                       })()
//                     : new Date().toISOString().split('T')[0]
//                 }
//                 onChange={e => handleChange('checkOutDate', e.target.value)}
//                 required
//               />
//             </div>
//           </div>

//           {mode === 'book' && (
//             <div className="grid grid-cols-1 gap-2 p-2 border rounded">
//               <div className="flex justify-between">
//                 <div>Nights</div>
//                 <div>{nights}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>Base Amount (₹{roomPrice} x {nights})</div>
//                 <div>₹{charges.baseAmount.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>Service Charge (10%)</div>
//                 <div>₹{charges.serviceCharge.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>GST (12%)</div>
//                 <div>₹{charges.gst.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between font-semibold">
//                 <div>Total</div>
//                 <div>₹{charges.total.toFixed(2)}</div>
//               </div>
//             </div>
//           )}

//           <div className="flex justify-end gap-3 pt-4">
//             <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
//             <Button type="submit" disabled={isSubmitting}>
//               {isSubmitting
//                 ? mode === 'book'
//                   ? 'Booking...'
//                   : 'Processing...'
//                 : mode === 'book'
//                 ? 'Confirm Booking'
//                 : mode === 'block'
//                 ? 'Block Dates'
//                 : 'Set Maintenance'}
//             </Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// }





// import { useState, useEffect } from 'react';
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';

// interface BookingFormProps {
//   roomId: string;
//   room: any;
//   preSelectedDateRange?: { from?: string; to?: string } | null;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
//   onSuccess: () => void;
//   mode?: 'book' | 'block' | 'maintenance';
// }

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbz1Zah1k7j4KaCMpBOucxofTIFkuyrWQfZBk4NXI0ujxIEPqwstdL3Vh5ejFQm_Mozb/exec';

// function jsonpRequest(url: string) {
//   return new Promise<any>((resolve, reject) => {
//     const callbackName = 'cb_' + Math.random().toString(36).substring(2, 15);
//     // @ts-ignore
//     (window as any)[callbackName] = (data: any) => {
//       try {
//         delete (window as any)[callbackName];
//         if (script.parentNode) document.body.removeChild(script);
//       } catch (e) {}
//       resolve(data);
//     };
//     const script = document.createElement('script');
//     script.src = `${url}${url.includes('?') ? '&' : '?'}callback=${callbackName}`;
//     script.onerror = () => {
//       try {
//         delete (window as any)[callbackName];
//         if (script.parentNode) document.body.removeChild(script);
//       } catch (e) {}
//       reject(new Error('JSONP request failed'));
//     };
//     document.body.appendChild(script);
//   });
// }

// /** Utility: check overlap of [aFrom, aTo) and [bFrom, bTo) */
// function rangesOverlap(aFrom: string, aTo: string, bFrom: string, bTo: string) {
//   if (!aFrom || !aTo || !bFrom || !bTo) return false;
//   const aS = new Date(aFrom).getTime();
//   const aE = new Date(aTo).getTime();
//   const bS = new Date(bFrom).getTime();
//   const bE = new Date(bTo).getTime();
//   return aS < bE && bS < aE;
// }

// export default function BookingForm({
//   roomId,
//   room,
//   preSelectedDateRange,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
//   onSuccess,
//   mode = 'book',
// }: BookingFormProps) {
//   const { toast } = useToast();

//   // default checkout is next day if preselected from exists
//   const defaultCheckIn = preSelectedDateRange?.from ?? '';
//   const defaultCheckOut =
//     preSelectedDateRange?.to ??
//     (preSelectedDateRange?.from
//       ? (() => {
//           const d = new Date(preSelectedDateRange.from!);
//           d.setDate(d.getDate() + 1);
//           return d.toISOString().split('T')[0];
//         })()
//       : '');

//   const [formData, setFormData] = useState({
//     customerName: '',
//     customerPhone: '',
//     customerEmail: '',
//     idType: 'pan' as 'pan' | 'aadhaar',
//     idNumber: '',
//     checkInDate: defaultCheckIn,
//     checkOutDate: defaultCheckOut,
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isChecking, setIsChecking] = useState(false);

//   useEffect(() => {
//     setFormData((prev) => ({
//       ...prev,
//       checkInDate: preSelectedDateRange?.from ?? prev.checkInDate,
//       checkOutDate:
//         preSelectedDateRange?.to ??
//         (preSelectedDateRange?.from
//           ? (() => {
//               const d = new Date(preSelectedDateRange.from!);
//               d.setDate(d.getDate() + 1);
//               return d.toISOString().split('T')[0];
//             })()
//           : prev.checkOutDate),
//     }));
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [preSelectedDateRange]);

//   const nights = (() => {
//     if (!formData.checkInDate || !formData.checkOutDate) return 0;
//     const a = new Date(formData.checkInDate);
//     const b = new Date(formData.checkOutDate);
//     const diff = Math.ceil((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
//     return diff > 0 ? diff : 0;
//   })();

//   const roomPrice = parseFloat(String(room?.price || 0)) || 0;
//   const calculateCharges = () => {
//     const baseAmount = roomPrice * nights;
//     const serviceCharge = (baseAmount * 10) / 100; // 10%
//     const gst = ((baseAmount + serviceCharge) * 12) / 100; // 12% on (base + service)
//     const total = baseAmount + serviceCharge + gst;
//     return { baseAmount, serviceCharge, gst, total };
//   };
//   const charges = calculateCharges();

//   const handleChange = (field: string, value: string | number) =>
//     setFormData((prev) => ({ ...prev, [field]: value }));

//   const validateDates = () => {
//     if (!formData.checkInDate || !formData.checkOutDate) {
//       toast({ title: 'Dates required', description: 'Please select check-in and check-out dates', variant: 'destructive' });
//       return false;
//     }
//     const ci = new Date(formData.checkInDate);
//     const co = new Date(formData.checkOutDate);
//     if (co <= ci) {
//       toast({ title: 'Invalid dates', description: 'Check-out must be after check-in', variant: 'destructive' });
//       return false;
//     }
//     return true;
//   };

//   /** Fetch bookings for this spreadsheet, filter for this room and return array */
//   const fetchBookingsForRoom = async () => {
//     const url = `${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${encodeURIComponent(spreadsheetId)}`;
//     const res = await jsonpRequest(url);
//     const all = res?.bookings ?? [];
//     return (all as any[]).filter((b) => String(b.roomId) === String(roomId));
//   };

//   /** Check for overlapping bookings (only relevant statuses) */
//   const checkOverlaps = async (from: string, to: string, targetMode: 'book' | 'block' | 'maintenance') => {
//     setIsChecking(true);
//     try {
//       const bookings = await fetchBookingsForRoom();
//       // statuses that should block a new booking depend on target:
//       // - if trying to 'book', existing 'booked' / 'blocked' / 'maintenance' should block
//       // - if trying to 'block' or 'maintenance', existing 'booked' should block (can't block over existing booking)
//       for (const b of bookings) {
//         const bFrom = b.fromDate;
//         const bTo = b.toDate;
//         const bStatus = (b.status || '').toLowerCase();
//         if (targetMode === 'book') {
//           if (['booked', 'blocked', 'maintenance'].includes(bStatus)) {
//             if (rangesOverlap(from, to, bFrom, bTo)) {
//               return { conflict: true, booking: b };
//             }
//           }
//         } else {
//           // blocking or maintenance: cannot overlap an existing booked booking
//           if (bStatus === 'booked') {
//             if (rangesOverlap(from, to, bFrom, bTo)) {
//               return { conflict: true, booking: b };
//             }
//           }
//         }
//       }
//       return { conflict: false };
//     } catch (err) {
//       console.error('checkOverlaps error', err);
//       // on network error, be conservative and allow the UI to proceed (or you can choose to fail)
//       return { conflict: false, error: err };
//     } finally {
//       setIsChecking(false);
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!validateDates()) return;

//     // For booking mode, ensure customer info present
//     if (mode === 'book') {
//       if (!formData.customerName || !formData.customerPhone || !formData.customerEmail) {
//         toast({ title: 'Customer required', description: 'Please fill customer details', variant: 'destructive' });
//         return;
//       }
//     }

//     setIsSubmitting(true);
//     try {
//       // 1) Check overlaps
//       const overlapResult = await checkOverlaps(formData.checkInDate, formData.checkOutDate, mode);
//       if (overlapResult.conflict) {
//         const b = overlapResult.booking;
//         toast({
//           title: 'Date conflict',
//           description:
//             mode === 'book'
//               ? `Selected dates overlap with an existing ${b.status} (from ${b.fromDate} to ${b.toDate}).`
//               : `Selected dates overlap with an existing booking (from ${b.fromDate} to ${b.toDate}).`,
//           variant: 'destructive',
//         });
//         setIsSubmitting(false);
//         return;
//       }

//       if (mode === 'book') {
//         // Add customer (or reuse)
//         const customerRes = await jsonpRequest(
//           `${APPS_SCRIPT_URL}?action=addCustomer&spreadsheetid=${encodeURIComponent(
//             spreadsheetId
//           )}&name=${encodeURIComponent(formData.customerName)}&phone=${encodeURIComponent(
//             formData.customerPhone
//           )}&email=${encodeURIComponent(formData.customerEmail)}&idNumber=${encodeURIComponent(formData.idNumber)}`
//         );
//         const newCustomerId = customerRes?.customerId ?? customerId ?? '';

//         // Add booking record for given date range
//         const bookingUrl =
//           `${APPS_SCRIPT_URL}?action=addBooking&spreadsheetid=${encodeURIComponent(spreadsheetId)}` +
//           `&roomId=${encodeURIComponent(roomId)}` +
//           `&customerId=${encodeURIComponent(newCustomerId)}` +
//           `&fromDate=${encodeURIComponent(formData.checkInDate)}` +
//           `&toDate=${encodeURIComponent(formData.checkOutDate)}` +
//           `&status=booked` +
//           `&amount=${encodeURIComponent(charges.baseAmount.toFixed(2))}` +
//           `&service=${encodeURIComponent(charges.serviceCharge.toFixed(2))}` +
//           `&gst=${encodeURIComponent(charges.gst.toFixed(2))}` +
//           `&total=${encodeURIComponent(charges.total.toFixed(2))}`;

//         await jsonpRequest(bookingUrl);

//         toast({
//           title: 'Booking Confirmed',
//           description: `Booked ${nights} night(s). Total ₹${charges.total.toFixed(2)}`,
//         });
//         onSuccess();
//       } else {
//         // For block / maintenance: create a booking record with status == mode
//         const bookingUrl =
//           `${APPS_SCRIPT_URL}?action=addBooking&spreadsheetid=${encodeURIComponent(spreadsheetId)}` +
//           `&roomId=${encodeURIComponent(roomId)}` +
//           `&customerId=` +
//           `&fromDate=${encodeURIComponent(formData.checkInDate)}` +
//           `&toDate=${encodeURIComponent(formData.checkOutDate)}` +
//           `&status=${encodeURIComponent(mode)}` +
//           `&amount=0&service=0&gst=0&total=0`;

//         await jsonpRequest(bookingUrl);

//         // Also ensure backend updates the room global status to mode (backend patch below required).
//         toast({
//           title: mode === 'block' ? 'Blocked' : 'Maintenance set',
//           description: `Room ${mode} from ${formData.checkInDate} to ${formData.checkOutDate}`,
//         });
//         onSuccess();
//       }
//     } catch (err: any) {
//       console.error('booking error', err);
//       toast({
//         title: 'Error',
//         description: err?.message || 'Failed to complete action',
//         variant: 'destructive',
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const title =
//     mode === 'book'
//       ? 'Book Room'
//       : mode === 'block'
//       ? 'Block Room Dates'
//       : 'Set Under Maintenance';

//   return (
//     <Dialog open={true} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>{title}</DialogTitle>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {mode === 'book' && (
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label>Name *</Label>
//                 <Input
//                   value={formData.customerName}
//                   onChange={e => handleChange('customerName', e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label>Phone *</Label>
//                 <Input
//                   value={formData.customerPhone}
//                   onChange={e => handleChange('customerPhone', e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label>Email *</Label>
//                 <Input
//                   value={formData.customerEmail}
//                   onChange={e => handleChange('customerEmail', e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="space-y-2">
//                 <Label>ID Type *</Label>
//                 <select
//                   value={formData.idType}
//                   onChange={e => handleChange('idType', e.target.value)}
//                   className="w-full border rounded p-2"
//                 >
//                   <option value="pan">PAN</option>
//                   <option value="aadhaar">Aadhaar</option>
//                 </select>
//               </div>
//               <div className="space-y-2">
//                 <Label>ID Number *</Label>
//                 <Input
//                   value={formData.idNumber}
//                   onChange={e => handleChange('idNumber', e.target.value)}
//                   required
//                 />
//               </div>
//             </div>
//           )}

//           {/* Dates - same UI for all modes */}
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label>Check-In *</Label>
//               <Input
//                 type="date"
//                 value={formData.checkInDate}
//                 min={new Date().toISOString().split('T')[0]}
//                 onChange={e => {
//                   handleChange('checkInDate', e.target.value);
//                   if (!formData.checkOutDate || new Date(e.target.value) >= new Date(formData.checkOutDate)) {
//                     const d = new Date(e.target.value);
//                     d.setDate(d.getDate() + 1);
//                     handleChange('checkOutDate', d.toISOString().split('T')[0]);
//                   }
//                 }}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Check-Out *</Label>
//               <Input
//                 type="date"
//                 value={formData.checkOutDate}
//                 min={
//                   formData.checkInDate
//                     ? (() => {
//                         const d = new Date(formData.checkInDate);
//                         d.setDate(d.getDate() + 1);
//                         return d.toISOString().split('T')[0];
//                       })()
//                     : new Date().toISOString().split('T')[0]
//                 }
//                 onChange={e => handleChange('checkOutDate', e.target.value)}
//                 required
//               />
//             </div>
//           </div>

//           {mode === 'book' && (
//             <div className="grid grid-cols-1 gap-2 p-2 border rounded">
//               <div className="flex justify-between">
//                 <div>Nights</div>
//                 <div>{nights}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>Base Amount (₹{roomPrice} x {nights})</div>
//                 <div>₹{charges.baseAmount.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>Service Charge (10%)</div>
//                 <div>₹{charges.serviceCharge.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>GST (12%)</div>
//                 <div>₹{charges.gst.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between font-semibold">
//                 <div>Total</div>
//                 <div>₹{charges.total.toFixed(2)}</div>
//               </div>
//             </div>
//           )}

//           <div className="flex justify-end gap-3 pt-4">
//             <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
//             <Button type="submit" disabled={isSubmitting || isChecking}>
//               {isSubmitting
//                 ? mode === 'book'
//                   ? 'Booking...'
//                   : 'Processing...'
//                 : mode === 'book'
//                 ? 'Confirm Booking'
//                 : mode === 'block'
//                 ? 'Block Dates'
//                 : 'Set Maintenance'}
//             </Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// }






// import { useState, useEffect } from 'react';
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';

// interface BookingFormProps {
//   roomId: string;
//   room: any;
//   preSelectedDateRange?: { from?: string; to?: string } | null;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
//   onSuccess: () => void;
//   mode?: 'book' | 'block' | 'maintenance';
// }

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbw0zrGU1chbJ2KIkRkJAOX2kzx8NPizGiSvJxTNs1SeB5iCqBXZwvAhku64KQuDl0LD/exec';

// function jsonpRequest(url: string) {
//   return new Promise<any>((resolve, reject) => {
//     const callbackName = 'cb_' + Math.random().toString(36).substring(2, 15);
//     (window as any)[callbackName] = (data: any) => {
//       try {
//         delete (window as any)[callbackName];
//         const script = document.getElementById(callbackName);
//         if (script && script.parentNode) {
//           script.parentNode.removeChild(script);
//         }
//       } catch (e) {}
//       resolve(data);
//     };
//     const script = document.createElement('script');
//     script.src = `${url}${url.includes('?') ? '&' : '?'}callback=${callbackName}`;
//     script.id = callbackName;
//     script.onerror = () => {
//       try {
//         delete (window as any)[callbackName];
//         if (script.parentNode) {
//           script.parentNode.removeChild(script);
//         }
//       } catch (e) {}
//       reject(new Error('JSONP request failed'));
//     };
//     document.body.appendChild(script);
//   });
// }

// function rangesOverlap(aFrom: string, aTo: string, bFrom: string, bTo: string) {
//   if (!aFrom || !aTo || !bFrom || !bTo) return false;
//   const aS = new Date(aFrom).getTime();
//   const aE = new Date(aTo).getTime();
//   const bS = new Date(bFrom).getTime();
//   const bE = new Date(bTo).getTime();
//   return aS < bE && bS < aE;
// }

// export default function BookingForm({
//   roomId,
//   room,
//   preSelectedDateRange,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
//   onSuccess,
//   mode = 'book',
// }: BookingFormProps) {
//   const { toast } = useToast();

//   const defaultCheckIn = preSelectedDateRange?.from ?? '';
//   const defaultCheckOut =
//     preSelectedDateRange?.to ??
//     (preSelectedDateRange?.from
//       ? (() => {
//           const d = new Date(preSelectedDateRange.from!);
//           d.setDate(d.getDate() + 1);
//           return d.toISOString().split('T')[0];
//         })()
//       : '');

//   const [formData, setFormData] = useState({
//     customerName: '',
//     customerPhone: '',
//     customerEmail: '',
//     idType: 'pan' as 'pan' | 'aadhaar',
//     idNumber: '',
//     checkInDate: defaultCheckIn,
//     checkOutDate: defaultCheckOut,
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isChecking, setIsChecking] = useState(false);

//   useEffect(() => {
//     setFormData((prev) => ({
//       ...prev,
//       checkInDate: preSelectedDateRange?.from ?? prev.checkInDate,
//       checkOutDate:
//         preSelectedDateRange?.to ??
//         (preSelectedDateRange?.from
//           ? (() => {
//               const d = new Date(preSelectedDateRange.from!);
//               d.setDate(d.getDate() + 1);
//               return d.toISOString().split('T')[0];
//             })()
//           : prev.checkOutDate),
//     }));
//   }, [preSelectedDateRange]);

//   const nights = (() => {
//     if (!formData.checkInDate || !formData.checkOutDate) return 0;
//     const a = new Date(formData.checkInDate);
//     const b = new Date(formData.checkOutDate);
//     const diff = Math.ceil((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
//     return diff > 0 ? diff : 0;
//   })();

//   const roomPrice = parseFloat(String(room?.price || 0)) || 0;
//   const calculateCharges = () => {
//     const baseAmount = roomPrice * nights;
//     const serviceCharge = (baseAmount * 10) / 100;
//     const gst = ((baseAmount + serviceCharge) * 12) / 100;
//     const total = baseAmount + serviceCharge + gst;
//     return { baseAmount, serviceCharge, gst, total };
//   };
//   const charges = calculateCharges();

//   const handleChange = (field: string, value: string | number) =>
//     setFormData((prev) => ({ ...prev, [field]: value }));

//   const validateDates = () => {
//     if (!formData.checkInDate || !formData.checkOutDate) {
//       toast({ title: 'Dates required', description: 'Please select check-in and check-out dates', variant: 'destructive' });
//       return false;
//     }
//     const ci = new Date(formData.checkInDate);
//     const co = new Date(formData.checkOutDate);
//     if (co <= ci) {
//       toast({ title: 'Invalid dates', description: 'Check-out must be after check-in', variant: 'destructive' });
//       return false;
//     }
//     return true;
//   };

//   const fetchBookingsForRoom = async () => {
//     const url = `${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${encodeURIComponent(spreadsheetId)}`;
//     const res = await jsonpRequest(url);
//     return (res?.bookings ?? []).filter((b) => String(b.roomId) === String(roomId));
//   };

//   const checkOverlaps = async (from: string, to: string, targetMode: 'book' | 'block' | 'maintenance') => {
//     setIsChecking(true);
//     try {
//       const bookings = await fetchBookingsForRoom();
//       for (const b of bookings) {
//         const bFrom = b.fromDate;
//         const bTo = b.toDate;
//         const bStatus = (b.status || '').toLowerCase();
//         if (targetMode === 'book') {
//           if (['booked', 'blocked', 'maintenance'].includes(bStatus)) {
//             if (rangesOverlap(from, to, bFrom, bTo)) return { conflict: true, booking: b };
//           }
//         } else {
//           if (bStatus === 'booked' && rangesOverlap(from, to, bFrom, bTo)) return { conflict: true, booking: b };
//         }
//       }
//       return { conflict: false };
//     } catch (err) {
//       console.error('checkOverlaps error', err);
//       return { conflict: false, error: err };
//     } finally {
//       setIsChecking(false);
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!validateDates()) return;
//     if (mode === 'book') {
//       if (!formData.customerName || !formData.customerPhone || !formData.customerEmail) {
//         toast({ title: 'Customer required', description: 'Please fill customer details', variant: 'destructive' });
//         return;
//       }
//     }
//     setIsSubmitting(true);
//     try {
//       const overlapResult = await checkOverlaps(formData.checkInDate, formData.checkOutDate, mode);
//       if (overlapResult.conflict) {
//         const b = overlapResult.booking;
//         toast({
//           title: 'Date conflict',
//           description:
//             mode === 'book'
//               ? `Selected dates overlap with an existing ${b.status} (from ${b.fromDate} to ${b.toDate}).`
//               : `Selected dates overlap with an existing booking (from ${b.fromDate} to ${b.toDate}).`,
//           variant: 'destructive',
//         });
//         setIsSubmitting(false);
//         return;
//       }
//       if (mode === 'book') {
//         const customerRes = await jsonpRequest(
//           `${APPS_SCRIPT_URL}?action=addCustomer&spreadsheetid=${encodeURIComponent(spreadsheetId)}&name=${encodeURIComponent(formData.customerName)}&phone=${encodeURIComponent(formData.customerPhone)}&email=${encodeURIComponent(formData.customerEmail)}&idNumber=${encodeURIComponent(formData.idNumber)}`
//         );
//         const newCustomerId = customerRes?.customerId ?? customerId ?? '';
//         const bookingUrl = `${APPS_SCRIPT_URL}?action=addBooking&spreadsheetid=${encodeURIComponent(spreadsheetId)}&roomId=${encodeURIComponent(roomId)}&customerId=${encodeURIComponent(newCustomerId)}&fromDate=${encodeURIComponent(formData.checkInDate)}&toDate=${encodeURIComponent(formData.checkOutDate)}&status=booked&amount=${encodeURIComponent(charges.baseAmount.toFixed(2))}&service=${encodeURIComponent(charges.serviceCharge.toFixed(2))}&gst=${encodeURIComponent(charges.gst.toFixed(2))}&total=${encodeURIComponent(charges.total.toFixed(2))}`;
//         await jsonpRequest(bookingUrl);
//         toast({ title: 'Booking Confirmed', description: `Booked ${nights} night(s). Total ₹${charges.total.toFixed(2)}` });
//         onSuccess();
//       } else {
//         const bookingUrl = `${APPS_SCRIPT_URL}?action=addBooking&spreadsheetid=${encodeURIComponent(spreadsheetId)}&roomId=${encodeURIComponent(roomId)}&customerId=&fromDate=${encodeURIComponent(formData.checkInDate)}&toDate=${encodeURIComponent(formData.checkOutDate)}&status=${encodeURIComponent(mode)}&amount=0&service=0&gst=0&total=0`;
//         await jsonpRequest(bookingUrl);
//         toast({ title: mode === 'block' ? 'Blocked' : 'Maintenance set', description: `Room ${mode} from ${formData.checkInDate} to ${formData.checkOutDate}` });
//         onSuccess();
//       }
//     } catch (err: any) {
//       console.error('booking error', err);
//       toast({ title: 'Error', description: err?.message || 'Failed to complete action', variant: 'destructive' });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const title = mode === 'book' ? 'Book Room' : mode === 'block' ? 'Block Room Dates' : 'Set Under Maintenance';

//   return (
//     <Dialog open={true} onOpenChange={onClose}>
//       <DialogContent aria-describedby="booking-form-description" className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>{title}</DialogTitle>
//           <DialogDescription id="booking-form-description">
//             {mode === 'book' ? 'Fill in customer details and select booking dates.' : mode === 'block' ? 'Select dates to block the room.' : 'Select dates to mark room under maintenance.'}
//           </DialogDescription>
//         </DialogHeader>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           {mode === 'book' && (
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label>Name *</Label>
//                 <Input value={formData.customerName} onChange={e => handleChange('customerName', e.target.value)} required />
//               </div>
//               <div className="space-y-2">
//                 <Label>Phone *</Label>
//                 <Input value={formData.customerPhone} onChange={e => handleChange('customerPhone', e.target.value)} required />
//               </div>
//               <div className="space-y-2">
//                 <Label>Email *</Label>
//                 <Input value={formData.customerEmail} onChange={e => handleChange('customerEmail', e.target.value)} required />
//               </div>
//               <div className="space-y-2">
//                 <Label>ID Type *</Label>
//                 <select value={formData.idType} onChange={e => handleChange('idType', e.target.value)} className="w-full border rounded p-2">
//                   <option value="pan">PAN</option>
//                   <option value="aadhaar">Aadhaar</option>
//                 </select>
//               </div>
//               <div className="space-y-2">
//                 <Label>ID Number *</Label>
//                 <Input value={formData.idNumber} onChange={e => handleChange('idNumber', e.target.value)} required />
//               </div>
//             </div>
//           )}
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label>Check-In *</Label>
//               <Input
//                 type="date"
//                 value={formData.checkInDate}
//                 min={new Date().toISOString().split('T')[0]}
//                 onChange={e => {
//                   handleChange('checkInDate', e.target.value);
//                   if (!formData.checkOutDate || new Date(e.target.value) >= new Date(formData.checkOutDate)) {
//                     const d = new Date(e.target.value);
//                     d.setDate(d.getDate() + 1);
//                     handleChange('checkOutDate', d.toISOString().split('T')[0]);
//                   }
//                 }}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Check-Out *</Label>
//               <Input
//                 type="date"
//                 value={formData.checkOutDate}
//                 min={
//                   formData.checkInDate
//                     ? (() => {
//                         const d = new Date(formData.checkInDate);
//                         d.setDate(d.getDate() + 1);
//                         return d.toISOString().split('T')[0];
//                       })()
//                     : new Date().toISOString().split('T')[0]
//                 }
//                 onChange={e => handleChange('checkOutDate', e.target.value)}
//                 required
//               />
//             </div>
//           </div>
//           {mode === 'book' && (
//             <div className="grid grid-cols-1 gap-2 p-2 border rounded">
//               <div className="flex justify-between">
//                 <div>Nights</div>
//                 <div>{nights}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>Base Amount (₹{roomPrice} x {nights})</div>
//                 <div>₹{charges.baseAmount.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>Service Charge (10%)</div>
//                 <div>₹{charges.serviceCharge.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>GST (12%)</div>
//                 <div>₹{charges.gst.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between font-semibold">
//                 <div>Total</div>
//                 <div>₹{charges.total.toFixed(2)}</div>
//               </div>
//             </div>
//           )}
//           <div className="flex justify-end gap-3 pt-4">
//             <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
//             <Button type="submit" disabled={isSubmitting || isChecking}>
//               {isSubmitting
//                 ? mode === 'book' ? 'Booking...' : 'Processing...'
//                 : mode === 'book' ? 'Confirm Booking' : mode === 'block' ? 'Block Dates' : 'Set Maintenance'}
//             </Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// }


// import { useState, useEffect } from 'react';
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';

// interface BookingFormProps {
//   roomId: string;
//   room: any;
//   preSelectedDateRange?: { from?: string; to?: string } | null;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
//   onSuccess: () => void;
//   mode?: 'book' | 'block' | 'maintenance';
// }

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbw0zrGU1chbJ2KIkRkJAOX2kzx8NPizGiSvJxTNs1SeB5iCqBXZwvAhku64KQuDl0LD/exec';

// function jsonpRequest(url: string) {
//   return new Promise<any>((resolve, reject) => {
//     const callbackName = 'cb_' + Math.random().toString(36).substring(2, 15);
//     (window as any)[callbackName] = (data: any) => {
//       try {
//         delete (window as any)[callbackName];
//         const script = document.getElementById(callbackName);
//         if (script && script.parentNode) {
//           script.parentNode.removeChild(script);
//         }
//       } catch (e) {}
//       resolve(data);
//     };
//     const script = document.createElement('script');
//     script.src = `${url}${url.includes('?') ? '&' : '?'}callback=${callbackName}`;
//     script.id = callbackName;
//     script.onerror = () => {
//       try {
//         delete (window as any)[callbackName];
//         if (script.parentNode) {
//           script.parentNode.removeChild(script);
//         }
//       } catch (e) {}
//       reject(new Error('JSONP request failed'));
//     };
//     document.body.appendChild(script);
//   });
// }

// function rangesOverlap(aFrom: string, aTo: string, bFrom: string, bTo: string) {
//   if (!aFrom || !aTo || !bFrom || !bTo) return false;
//   const aS = new Date(aFrom).getTime();
//   const aE = new Date(aTo).getTime();
//   const bS = new Date(bFrom).getTime();
//   const bE = new Date(bTo).getTime();
//   return aS < bE && bS < aE;
// }

// export default function BookingForm({
//   roomId,
//   room,
//   preSelectedDateRange,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
//   onSuccess,
//   mode = 'book',
// }: BookingFormProps) {
//   const { toast } = useToast();

//   const defaultCheckIn = preSelectedDateRange?.from ?? '';
//   const defaultCheckOut =
//     preSelectedDateRange?.to ??
//     (preSelectedDateRange?.from
//       ? (() => {
//           const d = new Date(preSelectedDateRange.from!);
//           d.setDate(d.getDate() + 1);
//           return d.toISOString().split('T')[0];
//         })()
//       : '');

//   const [formData, setFormData] = useState({
//     customerName: '',
//     customerPhone: '',
//     customerEmail: '',
//     idType: 'pan' as 'pan' | 'aadhaar',
//     idNumber: '',
//     checkInDate: defaultCheckIn,
//     checkOutDate: defaultCheckOut,
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isChecking, setIsChecking] = useState(false);

//   useEffect(() => {
//     setFormData((prev) => ({
//       ...prev,
//       checkInDate: preSelectedDateRange?.from ?? prev.checkInDate,
//       checkOutDate:
//         preSelectedDateRange?.to ??
//         (preSelectedDateRange?.from
//           ? (() => {
//               const d = new Date(preSelectedDateRange.from!);
//               d.setDate(d.getDate() + 1);
//               return d.toISOString().split('T')[0];
//             })()
//           : prev.checkOutDate),
//     }));
//   }, [preSelectedDateRange]);

//   const nights = (() => {
//     if (!formData.checkInDate || !formData.checkOutDate) return 0;
//     const a = new Date(formData.checkInDate);
//     const b = new Date(formData.checkOutDate);
//     const diff = Math.ceil((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
//     return diff > 0 ? diff : 0;
//   })();

//   const roomPrice = parseFloat(String(room?.price || 0)) || 0;
//   const calculateCharges = () => {
//     const baseAmount = roomPrice * nights;
//     const serviceCharge = (baseAmount * 10) / 100;
//     const gst = ((baseAmount + serviceCharge) * 12) / 100;
//     const total = baseAmount + serviceCharge + gst;
//     return { baseAmount, serviceCharge, gst, total };
//   };
//   const charges = calculateCharges();

//   const handleChange = (field: string, value: string | number) =>
//     setFormData((prev) => ({ ...prev, [field]: value }));

//   const validateDates = () => {
//     if (!formData.checkInDate || !formData.checkOutDate) {
//       toast({ title: 'Dates required', description: 'Please select check-in and check-out dates', variant: 'destructive' });
//       return false;
//     }
//     const ci = new Date(formData.checkInDate);
//     const co = new Date(formData.checkOutDate);
//     if (co <= ci) {
//       toast({ title: 'Invalid dates', description: 'Check-out must be after check-in', variant: 'destructive' });
//       return false;
//     }
//     return true;
//   };

//   const fetchBookingsForRoom = async () => {
//     const url = `${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${encodeURIComponent(spreadsheetId)}`;
//     const res = await jsonpRequest(url);
//     return (res?.bookings ?? []).filter((b) => String(b.roomId) === String(roomId));
//   };

//   const checkOverlaps = async (from: string, to: string, targetMode: 'book' | 'block' | 'maintenance') => {
//     setIsChecking(true);
//     try {
//       const bookings = await fetchBookingsForRoom();
//       for (const b of bookings) {
//         const bFrom = b.fromDate;
//         const bTo = b.toDate;
//         const bStatus = (b.status || '').toLowerCase();
//         if (targetMode === 'book') {
//           if (['booked', 'blocked', 'maintenance', 'block'].includes(bStatus)) {
//             if (rangesOverlap(from, to, bFrom, bTo)) return { conflict: true, booking: b };
//           }
//         } else {
//           if (bStatus === 'booked' && rangesOverlap(from, to, bFrom, bTo)) return { conflict: true, booking: b };
//         }
//       }
//       return { conflict: false };
//     } catch (err) {
//       console.error('checkOverlaps error', err);
//       return { conflict: false, error: err };
//     } finally {
//       setIsChecking(false);
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!validateDates()) return;
//     if (mode === 'book') {
//       if (!formData.customerName || !formData.customerPhone || !formData.customerEmail) {
//         toast({ title: 'Customer required', description: 'Please fill customer details', variant: 'destructive' });
//         return;
//       }
//     }
//     setIsSubmitting(true);
//     try {
//       const overlapResult = await checkOverlaps(formData.checkInDate, formData.checkOutDate, mode);
//       if (overlapResult.conflict) {
//         const b = overlapResult.booking;
//         toast({
//           title: 'Date conflict',
//           description:
//             mode === 'book'
//               ? `Selected dates overlap with an existing ${b.status} (from ${b.fromDate} to ${b.toDate}).`
//               : `Selected dates overlap with an existing booking (from ${b.fromDate} to ${b.toDate}).`,
//           variant: 'destructive',
//         });
//         setIsSubmitting(false);
//         return;
//       }
//       if (mode === 'book') {
//         const customerRes = await jsonpRequest(
//           `${APPS_SCRIPT_URL}?action=addCustomer&spreadsheetid=${encodeURIComponent(spreadsheetId)}&name=${encodeURIComponent(formData.customerName)}&phone=${encodeURIComponent(formData.customerPhone)}&email=${encodeURIComponent(formData.customerEmail)}&idNumber=${encodeURIComponent(formData.idNumber)}`
//         );
//         const newCustomerId = customerRes?.customerId ?? customerId ?? '';
//         const bookingUrl = `${APPS_SCRIPT_URL}?action=addBooking&spreadsheetid=${encodeURIComponent(spreadsheetId)}&roomId=${encodeURIComponent(roomId)}&customerId=${encodeURIComponent(newCustomerId)}&fromDate=${encodeURIComponent(formData.checkInDate)}&toDate=${encodeURIComponent(formData.checkOutDate)}&status=booked&amount=${encodeURIComponent(charges.baseAmount.toFixed(2))}&service=${encodeURIComponent(charges.serviceCharge.toFixed(2))}&gst=${encodeURIComponent(charges.gst.toFixed(2))}&total=${encodeURIComponent(charges.total.toFixed(2))}`;
//         await jsonpRequest(bookingUrl);
//         toast({ title: 'Booking Confirmed', description: `Booked ${nights} night(s). Total ₹${charges.total.toFixed(2)}` });
//         onSuccess();
//       } else {
//         // For block and maintenance, set status as "blocked" or "maintenance"
//         const statusForBackend = mode === 'block' ? 'blocked' : mode;
//         const bookingUrl = `${APPS_SCRIPT_URL}?action=addBooking&spreadsheetid=${encodeURIComponent(spreadsheetId)}&roomId=${encodeURIComponent(roomId)}&customerId=&fromDate=${encodeURIComponent(formData.checkInDate)}&toDate=${encodeURIComponent(formData.checkOutDate)}&status=${encodeURIComponent(statusForBackend)}&amount=0&service=0&gst=0&total=0`;
//         await jsonpRequest(bookingUrl);
//         toast({ title: statusForBackend === 'blocked' ? 'Blocked' : 'Maintenance set', description: `Room ${statusForBackend} from ${formData.checkInDate} to ${formData.checkOutDate}` });
//         onSuccess();
//       }
//     } catch (err: any) {
//       console.error('booking error', err);
//       toast({ title: 'Error', description: err?.message || 'Failed to complete action', variant: 'destructive' });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const title = mode === 'book' ? 'Book Room' : mode === 'block' ? 'Block Room Dates' : 'Set Under Maintenance';

//   return (
//     <Dialog open={true} onOpenChange={onClose}>
//       <DialogContent aria-describedby="booking-form-description" className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>{title}</DialogTitle>
//           <DialogDescription id="booking-form-description">
//             {mode === 'book' ? 'Fill in customer details and select booking dates.' : mode === 'block' ? 'Select dates to block the room.' : 'Select dates to mark room under maintenance.'}
//           </DialogDescription>
//         </DialogHeader>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           {mode === 'book' && (
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label>Name *</Label>
//                 <Input value={formData.customerName} onChange={e => handleChange('customerName', e.target.value)} required />
//               </div>
//               <div className="space-y-2">
//                 <Label>Phone *</Label>
//                 <Input value={formData.customerPhone} onChange={e => handleChange('customerPhone', e.target.value)} required />
//               </div>
//               <div className="space-y-2">
//                 <Label>Email *</Label>
//                 <Input value={formData.customerEmail} onChange={e => handleChange('customerEmail', e.target.value)} required />
//               </div>
//               <div className="space-y-2">
//                 <Label>ID Type *</Label>
//                 <select value={formData.idType} onChange={e => handleChange('idType', e.target.value)} className="w-full border rounded p-2">
//                   <option value="pan">PAN</option>
//                   <option value="aadhaar">Aadhaar</option>
//                 </select>
//               </div>
//               <div className="space-y-2">
//                 <Label>ID Number *</Label>
//                 <Input value={formData.idNumber} onChange={e => handleChange('idNumber', e.target.value)} required />
//               </div>
//             </div>
//           )}
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label>Check-In *</Label>
//               <Input
//                 type="date"
//                 value={formData.checkInDate}
//                 min={new Date().toISOString().split('T')[0]}
//                 onChange={e => {
//                   handleChange('checkInDate', e.target.value);
//                   if (!formData.checkOutDate || new Date(e.target.value) >= new Date(formData.checkOutDate)) {
//                     const d = new Date(e.target.value);
//                     d.setDate(d.getDate() + 1);
//                     handleChange('checkOutDate', d.toISOString().split('T')[0]);
//                   }
//                 }}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Check-Out *</Label>
//               <Input
//                 type="date"
//                 value={formData.checkOutDate}
//                 min={
//                   formData.checkInDate
//                     ? (() => {
//                         const d = new Date(formData.checkInDate);
//                         d.setDate(d.getDate() + 1);
//                         return d.toISOString().split('T')[0];
//                       })()
//                     : new Date().toISOString().split('T')[0]
//                 }
//                 onChange={e => handleChange('checkOutDate', e.target.value)}
//                 required
//               />
//             </div>
//           </div>
//           {mode === 'book' && (
//             <div className="grid grid-cols-1 gap-2 p-2 border rounded">
//               <div className="flex justify-between">
//                 <div>Nights</div>
//                 <div>{nights}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>Base Amount (₹{roomPrice} x {nights})</div>
//                 <div>₹{charges.baseAmount.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>Service Charge (10%)</div>
//                 <div>₹{charges.serviceCharge.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>GST (12%)</div>
//                 <div>₹{charges.gst.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between font-semibold">
//                 <div>Total</div>
//                 <div>₹{charges.total.toFixed(2)}</div>
//               </div>
//             </div>
//           )}
//           <div className="flex justify-end gap-3 pt-4">
//             <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
//             <Button type="submit" disabled={isSubmitting || isChecking}>
//               {isSubmitting
//                 ? mode === 'book' ? 'Booking...' : 'Processing...'
//                 : mode === 'book' ? 'Confirm Booking' : mode === 'block' ? 'Block Dates' : 'Set Maintenance'}
//             </Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// }
 


// import { useState, useEffect } from 'react';
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';

// interface BookingFormProps {
//   roomId: string;
//   room: any;
//   preSelectedDateRange?: { from?: string; to?: string } | null;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
//   onSuccess: () => void;
//   mode?: 'book' | 'block' | 'maintenance';
// }

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbzBFVi8SjyQeQk0bwwh5a_i4ClANbCsCAIG4oml8A8wDcpYqGiz3bhY-AyZmNKI2n4_/exec';

// function jsonpRequest(url: string) {
//   return new Promise<any>((resolve, reject) => {
//     const callbackName = 'cb_' + Math.random().toString(36).substring(2, 15);
//     (window as any)[callbackName] = (data: any) => {
//       try {
//         delete (window as any)[callbackName];
//         const script = document.getElementById(callbackName);
//         if (script && script.parentNode) {
//           script.parentNode.removeChild(script);
//         }
//       } catch (e) {}
//       resolve(data);
//     };
//     const script = document.createElement('script');
//     script.src = `${url}${url.includes('?') ? '&' : '?'}callback=${callbackName}`;
//     script.id = callbackName;
//     script.onerror = () => {
//       try {
//         delete (window as any)[callbackName];
//         if (script.parentNode) {
//           script.parentNode.removeChild(script);
//         }
//       } catch (e) {}
//       reject(new Error('JSONP request failed'));
//     };
//     document.body.appendChild(script);
//   });
// }

// function rangesOverlap(aFrom: string, aTo: string, bFrom: string, bTo: string) {
//   if (!aFrom || !aTo || !bFrom || !bTo) return false;
//   const aS = new Date(aFrom).getTime();
//   const aE = new Date(aTo).getTime();
//   const bS = new Date(bFrom).getTime();
//   const bE = new Date(bTo).getTime();
//   return aS < bE && bS < aE;
// }

// export default function BookingForm({
//   roomId,
//   room,
//   preSelectedDateRange,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
//   onSuccess,
//   mode = 'book',
// }: BookingFormProps) {
//   const { toast } = useToast();

//   const defaultCheckIn = preSelectedDateRange?.from ?? '';
//   const defaultCheckOut =
//     preSelectedDateRange?.to ??
//     (preSelectedDateRange?.from
//       ? (() => {
//           const d = new Date(preSelectedDateRange.from!);
//           d.setDate(d.getDate() + 1);
//           return d.toISOString().split('T')[0];
//         })()
//       : '');

//   const [formData, setFormData] = useState({
//     customerName: '',
//     customerPhone: '',
//     customerEmail: '',
//     idType: 'pan' as 'pan' | 'aadhaar',
//     idNumber: '',
//     checkInDate: defaultCheckIn,
//     checkInTime: '12:00',
//     checkOutDate: defaultCheckOut,
//     checkOutTime: '11:00',
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isChecking, setIsChecking] = useState(false);

//   useEffect(() => {
//     setFormData((prev) => ({
//       ...prev,
//       checkInDate: preSelectedDateRange?.from ?? prev.checkInDate,
//       checkOutDate:
//         preSelectedDateRange?.to ??
//         (preSelectedDateRange?.from
//           ? (() => {
//               const d = new Date(preSelectedDateRange.from!);
//               d.setDate(d.getDate() + 1);
//               return d.toISOString().split('T')[0];
//             })()
//           : prev.checkOutDate),
//     }));
//   }, [preSelectedDateRange]);

//   const nights = (() => {
//     if (!formData.checkInDate || !formData.checkOutDate) return 0;
//     const a = new Date(formData.checkInDate);
//     const b = new Date(formData.checkOutDate);
//     const diff = Math.ceil((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
//     return diff > 0 ? diff : 0;
//   })();

//   const roomPrice = parseFloat(String(room?.price || 0)) || 0;
//   const calculateCharges = () => {
//     const baseAmount = roomPrice * nights;
//     const serviceCharge = (baseAmount * 10) / 100;
//     const gst = ((baseAmount + serviceCharge) * 12) / 100;
//     const total = baseAmount + serviceCharge + gst;
//     return { baseAmount, serviceCharge, gst, total };
//   };
//   const charges = calculateCharges();

//   const handleChange = (field: string, value: string | number) =>
//     setFormData((prev) => ({ ...prev, [field]: value }));

//   const validateDates = () => {
//     if (!formData.checkInDate || !formData.checkOutDate) {
//       toast({ title: 'Dates required', description: 'Please select check-in and check-out dates', variant: 'destructive' });
//       return false;
//     }
//     const ci = new Date(formData.checkInDate);
//     const co = new Date(formData.checkOutDate);
//     if (co < ci) {
//       toast({ title: 'Invalid dates', description: 'Check-out must be same or after check-in', variant: 'destructive' });
//       return false;
//     }
//     return true;
//   };

//   const fetchBookingsForRoom = async () => {
//     const url = `${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${encodeURIComponent(spreadsheetId)}`;
//     const res = await jsonpRequest(url);
//     return (res?.bookings ?? []).filter((b) => String(b.roomId) === String(roomId));
//   };

//   const checkOverlaps = async (from: string, to: string, targetMode: 'book' | 'block' | 'maintenance') => {
//     setIsChecking(true);
//     try {
//       const bookings = await fetchBookingsForRoom();
//       for (const b of bookings) {
//         const bFrom = b.fromDate;
//         const bTo = b.toDate;
//         const bStatus = (b.status || '').toLowerCase();
//         if (targetMode === 'book') {
//           if (['booked', 'blocked', 'maintenance', 'block'].includes(bStatus)) {
//             if (rangesOverlap(from, to, bFrom, bTo)) return { conflict: true, booking: b };
//           }
//         } else {
//           if (bStatus === 'booked' && rangesOverlap(from, to, bFrom, bTo)) return { conflict: true, booking: b };
//         }
//       }
//       return { conflict: false };
//     } catch (err) {
//       console.error('checkOverlaps error', err);
//       return { conflict: false, error: err };
//     } finally {
//       setIsChecking(false);
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!validateDates()) return;
//     if (mode === 'book') {
//       if (!formData.customerName || !formData.customerPhone || !formData.customerEmail) {
//         toast({ title: 'Customer required', description: 'Please fill customer details', variant: 'destructive' });
//         return;
//       }
//     }
//     setIsSubmitting(true);
//     try {
//       const overlapResult = await checkOverlaps(formData.checkInDate, formData.checkOutDate, mode);
//       if (overlapResult.conflict) {
//         const b = overlapResult.booking;
//         toast({
//           title: 'Date conflict',
//           description:
//             mode === 'book'
//               ? `Selected dates overlap with an existing ${b.status} (from ${b.fromDate} to ${b.toDate}).`
//               : `Selected dates overlap with an existing booking (from ${b.fromDate} to ${b.toDate}).`,
//           variant: 'destructive',
//         });
//         setIsSubmitting(false);
//         return;
//       }
//       if (mode === 'book') {
//         const customerRes = await jsonpRequest(
//           `${APPS_SCRIPT_URL}?action=addCustomer&spreadsheetid=${encodeURIComponent(spreadsheetId)}&name=${encodeURIComponent(formData.customerName)}&phone=${encodeURIComponent(formData.customerPhone)}&email=${encodeURIComponent(formData.customerEmail)}&idNumber=${encodeURIComponent(formData.idNumber)}`
//         );
//         const newCustomerId = customerRes?.customerId ?? customerId ?? '';
//         const bookingUrl = `${APPS_SCRIPT_URL}?action=addBooking`
//           + `&spreadsheetid=${encodeURIComponent(spreadsheetId)}`
//           + `&roomId=${encodeURIComponent(roomId)}`
//           + `&customerId=${encodeURIComponent(newCustomerId)}`
//           + `&fromDate=${encodeURIComponent(formData.checkInDate)}`
//           + `&fromTime=${encodeURIComponent(formData.checkInTime)}`
//           + `&toDate=${encodeURIComponent(formData.checkOutDate)}`
//           + `&toTime=${encodeURIComponent(formData.checkOutTime)}`
//           + `&status=booked`
//           + `&amount=${encodeURIComponent(charges.baseAmount.toFixed(2))}`
//           + `&service=${encodeURIComponent(charges.serviceCharge.toFixed(2))}`
//           + `&gst=${encodeURIComponent(charges.gst.toFixed(2))}`
//           + `&total=${encodeURIComponent(charges.total.toFixed(2))}`;
//         await jsonpRequest(bookingUrl);
//         toast({ title: 'Booking Confirmed', description: `Booked ${nights} night(s). Total ₹${charges.total.toFixed(2)}` });
//         onSuccess();
//       } else {
//         // For block and maintenance, set status as "blocked" or "maintenance"
//         const statusForBackend = mode === 'block' ? 'blocked' : mode;
//         const bookingUrl = `${APPS_SCRIPT_URL}?action=addBooking`
//           + `&spreadsheetid=${encodeURIComponent(spreadsheetId)}`
//           + `&roomId=${encodeURIComponent(roomId)}`
//           + `&customerId=`
//           + `&fromDate=${encodeURIComponent(formData.checkInDate)}`
//           + `&fromTime=${encodeURIComponent(formData.checkInTime)}`
//           + `&toDate=${encodeURIComponent(formData.checkOutDate)}`
//           + `&toTime=${encodeURIComponent(formData.checkOutTime)}`
//           + `&status=${encodeURIComponent(statusForBackend)}`
//           + `&amount=0&service=0&gst=0&total=0`;
//         await jsonpRequest(bookingUrl);
//         toast({ title: statusForBackend === 'blocked' ? 'Blocked' : 'Maintenance set', description: `Room ${statusForBackend} from ${formData.checkInDate} to ${formData.checkOutDate}` });
//         onSuccess();
//       }
//     } catch (err: any) {
//       console.error('booking error', err);
//       toast({ title: 'Error', description: err?.message || 'Failed to complete action', variant: 'destructive' });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const title = mode === 'book' ? 'Book Room' : mode === 'block' ? 'Block Room Dates' : 'Set Under Maintenance';

//   return (
//     <Dialog open={true} onOpenChange={onClose}>
//       <DialogContent aria-describedby="booking-form-description" className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>{title}</DialogTitle>
//           <DialogDescription id="booking-form-description">
//             {mode === 'book' ? 'Fill in customer details and select booking dates.' : mode === 'block' ? 'Select dates to block the room.' : 'Select dates to mark room under maintenance.'}
//           </DialogDescription>
//         </DialogHeader>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           {mode === 'book' && (
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <Label>Name *</Label>
//                 <Input value={formData.customerName} onChange={e => handleChange('customerName', e.target.value)} required />
//               </div>
//               <div className="space-y-2">
//                 <Label>Phone *</Label>
//                 <Input value={formData.customerPhone} onChange={e => handleChange('customerPhone', e.target.value)} required />
//               </div>
//               <div className="space-y-2">
//                 <Label>Email *</Label>
//                 <Input value={formData.customerEmail} onChange={e => handleChange('customerEmail', e.target.value)} required />
//               </div>
//               <div className="space-y-2">
//                 <Label>ID Type *</Label>
//                 <select value={formData.idType} onChange={e => handleChange('idType', e.target.value)} className="w-full border rounded p-2">
//                   <option value="pan">PAN</option>
//                   <option value="aadhaar">Aadhaar</option>
//                 </select>
//               </div>
//               <div className="space-y-2">
//                 <Label>ID Number *</Label>
//                 <Input value={formData.idNumber} onChange={e => handleChange('idNumber', e.target.value)} required />
//               </div>
//             </div>
//           )}
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label>Check-In Date *</Label>
//               <Input
//                 type="date"
//                 value={formData.checkInDate}
//                 min={new Date().toISOString().split('T')[0]}
//                 onChange={e => {
//                   handleChange('checkInDate', e.target.value);
//                   if (!formData.checkOutDate || new Date(e.target.value) >= new Date(formData.checkOutDate)) {
//                     const d = new Date(e.target.value);
//                     d.setDate(d.getDate() + 1);
//                     handleChange('checkOutDate', d.toISOString().split('T')[0]);
//                   }
//                 }}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Check-In Time *</Label>
//               <Input
//                 type="time"
//                 value={formData.checkInTime}
//                 onChange={e => handleChange('checkInTime', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Check-Out Date *</Label>
//               <Input
//                 type="date"
//                 value={formData.checkOutDate}
//                 min={formData.checkInDate ? (() => {
//                       const d = new Date(formData.checkInDate);
//                       d.setDate(d.getDate() + 1);
//                       return d.toISOString().split('T')[0];
//                     })()
//                   : new Date().toISOString().split('T')[0]}
//                 onChange={e => handleChange('checkOutDate', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label>Check-Out Time *</Label>
//               <Input
//                 type="time"
//                 value={formData.checkOutTime}
//                 onChange={e => handleChange('checkOutTime', e.target.value)}
//                 required
//               />
//             </div>
//           </div>
//           {mode === 'book' && (
//             <div className="grid grid-cols-1 gap-2 p-2 border rounded">
//               <div className="flex justify-between">
//                 <div>Nights</div>
//                 <div>{nights}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>Base Amount (₹{roomPrice} x {nights})</div>
//                 <div>₹{charges.baseAmount.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>Service Charge (10%)</div>
//                 <div>₹{charges.serviceCharge.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between">
//                 <div>GST (12%)</div>
//                 <div>₹{charges.gst.toFixed(2)}</div>
//               </div>
//               <div className="flex justify-between font-semibold">
//                 <div>Total</div>
//                 <div>₹{charges.total.toFixed(2)}</div>
//               </div>
//             </div>
//           )}
//           <div className="flex justify-end gap-3 pt-4">
//             <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
//             <Button type="submit" disabled={isSubmitting || isChecking}>
//               {isSubmitting
//                 ? mode === 'book' ? 'Booking...' : 'Processing...'
//                 : mode === 'book' ? 'Confirm Booking' : mode === 'block' ? 'Block Dates' : 'Set Maintenance'}
//             </Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// }

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

interface BookingFormProps {
  roomId: string;
  room: any;
  preSelectedDateRange?: { from?: string; to?: string } | null;
  spreadsheetId: string;
  hotelId: string;
  customerId: string;
  onClose: () => void;
  onSuccess: () => void;
  mode?: 'book' | 'block' | 'maintenance';
}

const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxj5RuhBKDMWAW0VeIf04ecW4pCaZomhHUtbDf4GZq5bIPaGBkggn1rn6nf8myo2QtZ/exec';

// Simple JSONP request helper
function jsonpRequest(url: string) {
  return new Promise<any>((resolve, reject) => {
    const callbackName = 'cb_' + Math.random().toString(36).substring(2, 15);
    (window as any)[callbackName] = (data: any) => {
      try {
        delete (window as any)[callbackName];
        const script = document.getElementById(callbackName);
        if (script && script.parentNode) script.parentNode.removeChild(script);
      } catch (e) {}
      resolve(data);
    };
    const script = document.createElement('script');
    script.src = `${url}${url.includes('?') ? '&' : '?'}callback=${callbackName}`;
    script.id = callbackName;
    script.onerror = () => {
      try {
        delete (window as any)[callbackName];
        if (script.parentNode) script.parentNode.removeChild(script);
      } catch (e) {}
      reject(new Error('JSONP request failed'));
    };
    document.body.appendChild(script);
  });
}

function rangesOverlap(aFrom: string, aTo: string, bFrom: string, bTo: string) {
  if (!aFrom || !aTo || !bFrom || !bTo) return false;
  const aS = new Date(aFrom).getTime();
  const aE = new Date(aTo).getTime();
  const bS = new Date(bFrom).getTime();
  const bE = new Date(bTo).getTime();
  return aS < bE && bS < aE;
}

export default function BookingForm({
  roomId,
  room,
  preSelectedDateRange,
  spreadsheetId,
  hotelId,
  customerId,
  onClose,
  onSuccess,
  mode = 'book',
}: BookingFormProps) {
  const { toast } = useToast();

  const defaultCheckIn = preSelectedDateRange?.from ?? '';
  const defaultCheckOut =
    preSelectedDateRange?.to ??
    (preSelectedDateRange?.from
      ? (() => {
          const d = new Date(preSelectedDateRange.from!);
          d.setDate(d.getDate() + 1);
          return d.toISOString().split('T')[0];
        })()
      : '');

  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    idType: 'pan' as 'pan' | 'aadhaar',
    idNumber: '',
    checkInDate: defaultCheckIn,
    checkInTime: '12:00',
    checkOutDate: defaultCheckOut,
    checkOutTime: '11:00',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      checkInDate: preSelectedDateRange?.from ?? prev.checkInDate,
      checkOutDate:
        preSelectedDateRange?.to ??
        (preSelectedDateRange?.from
          ? (() => {
              const d = new Date(preSelectedDateRange.from!);
              d.setDate(d.getDate() + 1);
              return d.toISOString().split('T')[0];
            })()
          : prev.checkOutDate),
    }));
    // eslint-disable-next-line
  }, [preSelectedDateRange]);

  const nights = (() => {
    if (!formData.checkInDate || !formData.checkOutDate) return 0;
    const a = new Date(formData.checkInDate);
    const b = new Date(formData.checkOutDate);
    const diff = Math.ceil((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  })();

  const roomPrice = parseFloat(String(room?.price || 0)) || 0;
  const calculateCharges = () => {
    const baseAmount = roomPrice * nights;
    const serviceCharge = (baseAmount * 10) / 100;
    const gst = ((baseAmount + serviceCharge) * 12) / 100;
    const total = baseAmount + serviceCharge + gst;
    return { baseAmount, serviceCharge, gst, total };
  };
  const charges = calculateCharges();

  const handleChange = (field: string, value: string | number) =>
    setFormData((prev) => ({ ...prev, [field]: value }));

  const validateDates = () => {
    if (!formData.checkInDate || !formData.checkOutDate) {
      toast({ title: 'Dates required', description: 'Please select check-in and check-out dates', variant: 'destructive' });
      return false;
    }
    const ci = new Date(formData.checkInDate);
    const co = new Date(formData.checkOutDate);
    if (co < ci) {
      toast({ title: 'Invalid dates', description: 'Check-out must be same or after check-in', variant: 'destructive' });
      return false;
    }
    return true;
  };

  const fetchBookingsForRoom = async () => {
    const url = `${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${encodeURIComponent(spreadsheetId)}`;
    const res = await jsonpRequest(url);
    return (res?.bookings ?? []).filter((b) => String(b.roomId) === String(roomId));
  };

  const checkOverlaps = async (from: string, to: string, targetMode: 'book' | 'block' | 'maintenance') => {
    setIsChecking(true);
    try {
      const bookings = await fetchBookingsForRoom();
      for (const b of bookings) {
        const bFrom = b.fromDate;
        const bTo = b.toDate;
        const bStatus = (b.status || '').toLowerCase();
        if (targetMode === 'book') {
          if (['booked', 'blocked', 'maintenance', 'block'].includes(bStatus)) {
            if (rangesOverlap(from, to, bFrom, bTo)) return { conflict: true, booking: b };
          }
        } else {
          if (bStatus === 'booked' && rangesOverlap(from, to, bFrom, bTo)) return { conflict: true, booking: b };
        }
      }
      return { conflict: false };
    } catch (err) {
      console.error('checkOverlaps error', err);
      return { conflict: false, error: err };
    } finally {
      setIsChecking(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateDates()) return;
    if (mode === 'book') {
      if (!formData.customerName || !formData.customerPhone || !formData.customerEmail) {
        toast({ title: 'Customer required', description: 'Please fill customer details', variant: 'destructive' });
        return;
      }
    }
    setIsSubmitting(true);
    try {
      const overlapResult = await checkOverlaps(formData.checkInDate, formData.checkOutDate, mode);
      if (overlapResult.conflict) {
        const b = overlapResult.booking;
        toast({
          title: 'Date conflict',
          description:
            mode === 'book'
              ? `Selected dates overlap with an existing ${b.status} (from ${b.fromDate} to ${b.toDate}).`
              : `Selected dates overlap with an existing booking (from ${b.fromDate} to ${b.toDate}).`,
          variant: 'destructive',
        });
        setIsSubmitting(false);
        return;
      }
      if (mode === 'book') {
        // Add customer if needed
        const customerRes = await jsonpRequest(
          `${APPS_SCRIPT_URL}?action=addCustomer&spreadsheetid=${encodeURIComponent(spreadsheetId)}&name=${encodeURIComponent(formData.customerName)}&phone=${encodeURIComponent(formData.customerPhone)}&email=${encodeURIComponent(formData.customerEmail)}&idNumber=${encodeURIComponent(formData.idNumber)}`
        );
        const newCustomerId = customerRes?.customerId ?? customerId ?? '';
        const bookingUrl = `${APPS_SCRIPT_URL}?action=addBooking`
          + `&spreadsheetid=${encodeURIComponent(spreadsheetId)}`
          + `&roomId=${encodeURIComponent(roomId)}`
          + `&customerId=${encodeURIComponent(newCustomerId)}`
          + `&fromDate=${encodeURIComponent(formData.checkInDate)}`
          + `&fromTime=${encodeURIComponent(formData.checkInTime)}`
          + `&toDate=${encodeURIComponent(formData.checkOutDate)}`
          + `&toTime=${encodeURIComponent(formData.checkOutTime)}`
          + `&status=booked`
          + `&amount=${encodeURIComponent(charges.baseAmount.toFixed(2))}`
          + `&service=${encodeURIComponent(charges.serviceCharge.toFixed(2))}`
          + `&gst=${encodeURIComponent(charges.gst.toFixed(2))}`
          + `&total=${encodeURIComponent(charges.total.toFixed(2))}`;
        await jsonpRequest(bookingUrl);
        toast({ title: 'Booking Confirmed', description: `Booked ${nights} night(s). Total ₹${charges.total.toFixed(2)}` });
        onSuccess();
      } else {
        // For block and maintenance, set status as "blocked" or "maintenance"
        const statusForBackend = mode === 'block' ? 'blocked' : mode;
        const bookingUrl = `${APPS_SCRIPT_URL}?action=addBooking`
          + `&spreadsheetid=${encodeURIComponent(spreadsheetId)}`
          + `&roomId=${encodeURIComponent(roomId)}`
          + `&customerId=`
          + `&fromDate=${encodeURIComponent(formData.checkInDate)}`
          + `&fromTime=${encodeURIComponent(formData.checkInTime)}`
          + `&toDate=${encodeURIComponent(formData.checkOutDate)}`
          + `&toTime=${encodeURIComponent(formData.checkOutTime)}`
          + `&status=${encodeURIComponent(statusForBackend)}`
          + `&amount=0&service=0&gst=0&total=0`;
        await jsonpRequest(bookingUrl);
        toast({ title: statusForBackend === 'blocked' ? 'Blocked' : 'Maintenance set', description: `Room ${statusForBackend} from ${formData.checkInDate} to ${formData.checkOutDate}` });
        onSuccess();
      }
    } catch (err: any) {
      console.error('booking error', err);
      toast({ title: 'Error', description: err?.message || 'Failed to complete action', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const title = mode === 'book' ? 'Book Room' : mode === 'block' ? 'Block Room Dates' : 'Set Under Maintenance';

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent aria-describedby="booking-form-description" className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription id="booking-form-description">
            {mode === 'book' ? 'Fill in customer details and select booking dates.' : mode === 'block' ? 'Select dates to block the room.' : 'Select dates to mark room under maintenance.'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'book' && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Name *</Label>
                <Input value={formData.customerName} onChange={e => handleChange('customerName', e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label>Phone *</Label>
                <Input value={formData.customerPhone} onChange={e => handleChange('customerPhone', e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label>Email *</Label>
                <Input value={formData.customerEmail} onChange={e => handleChange('customerEmail', e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label>ID Type *</Label>
                <select value={formData.idType} onChange={e => handleChange('idType', e.target.value)} className="w-full border rounded p-2">
                  <option value="pan">PAN</option>
                  <option value="aadhaar">Aadhaar</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>ID Number *</Label>
                <Input value={formData.idNumber} onChange={e => handleChange('idNumber', e.target.value)} required />
              </div>
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Check-In Date *</Label>
              <Input
                type="date"
                value={formData.checkInDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={e => {
                  handleChange('checkInDate', e.target.value);
                  if (!formData.checkOutDate || new Date(e.target.value) >= new Date(formData.checkOutDate)) {
                    const d = new Date(e.target.value);
                    d.setDate(d.getDate() + 1);
                    handleChange('checkOutDate', d.toISOString().split('T')[0]);
                  }
                }}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Check-In Time *</Label>
              <Input
                type="time"
                value={formData.checkInTime}
                onChange={e => handleChange('checkInTime', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Check-Out Date *</Label>
              <Input
                type="date"
                value={formData.checkOutDate}
                min={formData.checkInDate ? (() => {
                      const d = new Date(formData.checkInDate);
                      d.setDate(d.getDate() + 1);
                      return d.toISOString().split('T')[0];
                    })()
                  : new Date().toISOString().split('T')[0]}
                onChange={e => handleChange('checkOutDate', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Check-Out Time *</Label>
              <Input
                type="time"
                value={formData.checkOutTime}
                onChange={e => handleChange('checkOutTime', e.target.value)}
                required
              />
            </div>
          </div>
          {mode === 'book' && (
            <div className="grid grid-cols-1 gap-2 p-2 border rounded">
              <div className="flex justify-between">
                <div>Nights</div>
                <div>{nights}</div>
              </div>
              <div className="flex justify-between">
                <div>Base Amount (₹{roomPrice} x {nights})</div>
                <div>₹{charges.baseAmount.toFixed(2)}</div>
              </div>
              <div className="flex justify-between">
                <div>Service Charge (10%)</div>
                <div>₹{charges.serviceCharge.toFixed(2)}</div>
              </div>
              <div className="flex justify-between">
                <div>GST (12%)</div>
                <div>₹{charges.gst.toFixed(2)}</div>
              </div>
              <div className="flex justify-between font-semibold">
                <div>Total</div>
                <div>₹{charges.total.toFixed(2)}</div>
              </div>
            </div>
          )}
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" type="button" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting || isChecking}>
              {isSubmitting
                ? mode === 'book' ? 'Booking...' : 'Processing...'
                : mode === 'book' ? 'Confirm Booking' : mode === 'block' ? 'Block Dates' : 'Set Maintenance'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
