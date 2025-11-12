// import { useState, useMemo } from 'react';
// import { getRooms, updateRoom, getBookings, getCurrentUser, getRoomDateStatus, setRoomDateStatus, clearRoomDateStatus } from '@/lib/storage';
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from '@/components/ui/dialog';
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogCancel,
// } from '@/components/ui/alert-dialog';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent } from '@/components/ui/card';
// import { Calendar as CalendarIcon, Check, Ban, Wrench } from 'lucide-react';
// import BookingForm from './BookingForm';

// interface RoomDetailsModalProps {
//   roomId: string;
//   onClose: () => void;
// }

// const RoomDetailsModal = ({ roomId, onClose }: RoomDetailsModalProps) => {
//   const currentUser = getCurrentUser();
//   const rooms = getRooms(currentUser?.id);
//   const room = rooms.find(r => r.id === roomId);
//   const bookings = getBookings(currentUser?.id);
//   const [showBookingForm, setShowBookingForm] = useState(false);
//   const [selectedDate, setSelectedDate] = useState<string | null>(null);
//   const [showDateActions, setShowDateActions] = useState(false);
//   const [currentDateStatus, setCurrentDateStatus] = useState<string>('');

//   if (!room) return null;

//   const calculateTotalPrice = () => {
//     const serviceCharge = (room.basePrice * (currentUser?.serviceChargePercentage || 10)) / 100;
//     const gst = ((room.basePrice + serviceCharge) * (currentUser?.gstPercentage || 12)) / 100;
//     return room.basePrice + serviceCharge + gst;
//   };

//   const getCalendarData = () => {
//     const today = new Date();
//     const days = [];
    
//     for (let i = 0; i < 30; i++) {
//       const date = new Date(today);
//       date.setDate(today.getDate() + i);
//       const dateStr = date.toISOString().split('T')[0];
      
//       const booking = bookings.find(b => 
//         b.roomId === roomId &&
//         b.status === 'confirmed' &&
//         dateStr >= b.checkInDate.split('T')[0] &&
//         dateStr < b.checkOutDate.split('T')[0]
//       );

//       // Check for date-specific status
//       const dateStatus = getRoomDateStatus(roomId, dateStr);

//       days.push({
//         date: dateStr,
//         displayDate: date.getDate(),
//         month: date.toLocaleDateString('en-US', { month: 'short' }),
//         isToday: i === 0,
//         status: booking ? 'booked' : dateStatus || 'available',
//       });
//     }
    
//     return days;
//   };

//   const calendarDays = getCalendarData();

//   const handleDateClick = (date: string, status: string) => {
//     if (status !== 'booked') {
//       setSelectedDate(date);
//       setCurrentDateStatus(status);
//       setShowDateActions(true);
//     }
//   };

//   const handleDateAction = (action: 'book' | 'blocked' | 'maintenance' | 'available') => {
//     if (!selectedDate) return;

//     if (action === 'book') {
//       setShowDateActions(false);
//       setShowBookingForm(true);
//     } else if (action === 'available') {
//       clearRoomDateStatus(roomId, selectedDate);
//       setShowDateActions(false);
//       setSelectedDate(null);
//     } else {
//       setRoomDateStatus(roomId, selectedDate, action);
//       setShowDateActions(false);
//       setSelectedDate(null);
//     }
//   };

//   const handleStatusChange = (newStatus: 'available' | 'blocked' | 'maintenance') => {
//     updateRoom({ ...room, status: newStatus });
//     onClose();
//   };

//   const getStatusColor = (status: string) => {
//     const colors: Record<string, string> = {
//       available: 'bg-success hover:bg-success/80',
//       booked: 'bg-info hover:bg-info/80',
//       blocked: 'bg-destructive hover:bg-destructive/80',
//       maintenance: 'bg-warning hover:bg-warning/80',
//     };
//     return colors[status] || colors.available;
//   };

//   return (
//     <>
//       <Dialog open={true} onOpenChange={onClose}>
//         <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle>Room {room.roomNumber} - {room.roomType}</DialogTitle>
//           </DialogHeader>

//           <Tabs defaultValue="overview" className="w-full">
//             <TabsList className="grid w-full grid-cols-3">
//               <TabsTrigger value="overview">Overview</TabsTrigger>
//               <TabsTrigger value="amenities">Amenities</TabsTrigger>
//               <TabsTrigger value="calendar">Calendar</TabsTrigger>
//             </TabsList>

//             <TabsContent value="overview" className="space-y-4">
//               <Card>
//                 <CardContent className="pt-6 space-y-4">
//                   <div className="grid grid-cols-2 gap-4">
//                     <div>
//                       <p className="text-sm text-muted-foreground">Room Type</p>
//                       <p className="font-semibold">{room.roomType}</p>
//                     </div>
//                     <div>
//                       <p className="text-sm text-muted-foreground">Room Number</p>
//                       <p className="font-semibold">{room.roomNumber}</p>
//                     </div>
//                     <div>
//                       <p className="text-sm text-muted-foreground">Floor</p>
//                       <p className="font-semibold">{room.floor}</p>
//                     </div>
//                     <div>
//                       <p className="text-sm text-muted-foreground">Status</p>
//                       <Badge variant={
//                         room.status === 'available' ? 'default' :
//                         room.status === 'booked' ? 'secondary' :
//                         room.status === 'blocked' ? 'destructive' : 'outline'
//                       }>
//                         {room.status}
//                       </Badge>
//                     </div>
//                   </div>

//                   <div className="border-t pt-4">
//                     <h4 className="font-semibold mb-3">Pricing Breakdown</h4>
//                     <div className="space-y-2">
//                       <div className="flex justify-between">
//                         <span className="text-muted-foreground">Base Price</span>
//                         <span>₹{room.basePrice.toLocaleString()}</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-muted-foreground">
//                           Service Charge ({currentUser?.serviceChargePercentage}%)
//                         </span>
//                         <span>₹{((room.basePrice * (currentUser?.serviceChargePercentage || 10)) / 100).toLocaleString()}</span>
//                       </div>
//                       <div className="flex justify-between">
//                         <span className="text-muted-foreground">
//                           GST ({currentUser?.gstPercentage}%)
//                         </span>
//                         <span>
//                           ₹{(((room.basePrice + (room.basePrice * (currentUser?.serviceChargePercentage || 10)) / 100) * (currentUser?.gstPercentage || 12)) / 100).toLocaleString()}
//                         </span>
//                       </div>
//                       <div className="flex justify-between font-bold text-lg border-t pt-2">
//                         <span>Total Price</span>
//                         <span>₹{calculateTotalPrice().toLocaleString()}</span>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex gap-3 pt-4">
//                     {room.status === 'available' && (
//                       <Button onClick={() => setShowBookingForm(true)} className="flex-1">
//                         Book Now
//                       </Button>
//                     )}
//                     {room.status !== 'blocked' && (
//                       <Button
//                         variant="outline"
//                         onClick={() => handleStatusChange('blocked')}
//                         className="flex-1"
//                       >
//                         Block Room
//                       </Button>
//                     )}
//                     {room.status !== 'maintenance' && (
//                       <Button
//                         variant="outline"
//                         onClick={() => handleStatusChange('maintenance')}
//                         className="flex-1"
//                       >
//                         Set Maintenance
//                       </Button>
//                     )}
//                     {(room.status === 'blocked' || room.status === 'maintenance') && (
//                       <Button
//                         variant="default"
//                         onClick={() => handleStatusChange('available')}
//                         className="flex-1"
//                       >
//                         Mark Available
//                       </Button>
//                     )}
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>

//             <TabsContent value="amenities" className="space-y-4">
//               <Card>
//                 <CardContent className="pt-6">
//                   <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//                     {room.amenities.map((amenity, index) => (
//                       <div
//                         key={index}
//                         className="flex items-center gap-2 p-3 bg-secondary rounded-lg"
//                       >
//                         <Check className="w-4 h-4 text-success" />
//                         <span>{amenity}</span>
//                       </div>
//                     ))}
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>

//             <TabsContent value="calendar" className="space-y-4">
//               <Card>
//                 <CardContent className="pt-6">
//                   <div className="grid grid-cols-7 gap-2">
//                     {calendarDays.map((day, index) => (
//                       <button
//                         key={index}
//                         onClick={() => handleDateClick(day.date, day.status)}
//                         className={`p-3 rounded-lg text-center transition-all ${getStatusColor(day.status)} ${
//                           day.status !== 'booked' ? 'cursor-pointer hover:scale-105' : 'cursor-not-allowed opacity-60'
//                         } ${day.isToday ? 'ring-2 ring-primary' : ''}`}
//                       >
//                         <div className="text-xs text-white/80">{day.month}</div>
//                         <div className="text-lg font-bold text-white">{day.displayDate}</div>
//                         <div className="text-xs text-white/80 capitalize">{day.status}</div>
//                       </button>
//                     ))}
//                   </div>

//                   <div className="flex gap-4 mt-6 justify-center">
//                     <div className="flex items-center gap-2">
//                       <div className="w-4 h-4 rounded bg-success"></div>
//                       <span className="text-sm">Available</span>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <div className="w-4 h-4 rounded bg-info"></div>
//                       <span className="text-sm">Booked</span>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <div className="w-4 h-4 rounded bg-destructive"></div>
//                       <span className="text-sm">Blocked</span>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <div className="w-4 h-4 rounded bg-warning"></div>
//                       <span className="text-sm">Maintenance</span>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//           </Tabs>
//         </DialogContent>
//       </Dialog>

//       <AlertDialog open={showDateActions} onOpenChange={setShowDateActions}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Date Actions</AlertDialogTitle>
//             <AlertDialogDescription>
//               Choose an action for {selectedDate}
//             </AlertDialogDescription>
//           </AlertDialogHeader>
//           <div className="grid gap-3 py-4">
//             {currentDateStatus === 'available' && (
//               <>
//                 <Button
//                   onClick={() => handleDateAction('book')}
//                   className="w-full justify-start"
//                 >
//                   <CalendarIcon className="mr-2 h-4 w-4" />
//                   Book This Date
//                 </Button>
//                 <Button
//                   onClick={() => handleDateAction('blocked')}
//                   variant="outline"
//                   className="w-full justify-start"
//                 >
//                   <Ban className="mr-2 h-4 w-4" />
//                   Block This Date
//                 </Button>
//                 <Button
//                   onClick={() => handleDateAction('maintenance')}
//                   variant="outline"
//                   className="w-full justify-start"
//                 >
//                   <Wrench className="mr-2 h-4 w-4" />
//                   Mark as Maintenance
//                 </Button>
//               </>
//             )}
//             {(currentDateStatus === 'blocked' || currentDateStatus === 'maintenance') && (
//               <Button
//                 onClick={() => handleDateAction('available')}
//                 className="w-full justify-start"
//               >
//                 <Check className="mr-2 h-4 w-4" />
//                 Mark as Available
//               </Button>
//             )}
//           </div>
//           <AlertDialogFooter>
//             <AlertDialogCancel>Cancel</AlertDialogCancel>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>

//       {showBookingForm && (
//         <BookingForm
//           roomId={roomId}
//           preSelectedDate={selectedDate}
//           onClose={() => {
//             setShowBookingForm(false);
//             setSelectedDate(null);
//           }}
//           onSuccess={onClose}
//         />
//       )}
//     </>
//   );
// };

// export default RoomDetailsModal;


// import { useState, useEffect } from "react";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogCancel,
// } from "@/components/ui/alert-dialog";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Card, CardContent } from "@/components/ui/card";
// import { Calendar as CalendarIcon } from "lucide-react";
// import BookingForm from "./BookingForm";

// interface RoomDetailsModalProps {
//   open: boolean;
//   roomId: string;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
// }

// const APPS_SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbwxjqFqIwnnt8n6f9mhlTIFwaWi0bW2VMQE2vGcn19Frf5D6XQ-J1naegCcwCKvwcEJ/exec";

// export default function RoomDetailsModal({
//   open,
//   roomId,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
// }: RoomDetailsModalProps) {
//   const [room, setRoom] = useState<any>(null);
//   const [bookings, setBookings] = useState<any[]>([]);
//   const [showBookingForm, setShowBookingForm] = useState(false);
//   const [selectedDate, setSelectedDate] = useState<string | null>(null);
//   const [showDateActions, setShowDateActions] = useState(false);
//   const [currentDateStatus, setCurrentDateStatus] = useState("");

//   // JSONP Loader
//   const loadScript = (src: string) =>
//     new Promise<any>((resolve, reject) => {
//       const callbackName = "cb_" + Date.now();
//       (window as any)[callbackName] = (data: any) => {
//         resolve(data);
//         delete (window as any)[callbackName];
//         script.remove();
//       };
//       const script = document.createElement("script");
//       script.src =
//         src + (src.includes("?") ? "&" : "?") + "callback=" + callbackName;
//       script.onerror = () => {
//         reject(new Error("Failed to load script"));
//         delete (window as any)[callbackName];
//         script.remove();
//       };
//       document.body.appendChild(script);
//     });

//   // Fetch Room & Bookings
//   useEffect(() => {
//     if (!roomId || !spreadsheetId) return;
//     (async () => {
//       try {
//         const roomData = await loadScript(
//           `${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${spreadsheetId}`
//         );
//         const bookingsData = await loadScript(
//           `${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${spreadsheetId}`
//         );
//         setRoom(roomData.rooms.find((r: any) => r.roomId === roomId));
//         setBookings(bookingsData.bookings || []);
//       } catch (err) {
//         console.error(err);
//       }
//     })();
//   }, [roomId, spreadsheetId]);

//   if (!room) return null;

//   const calendarDays = Array.from({ length: 30 }).map((_, i) => {
//     const date = new Date();
//     date.setDate(date.getDate() + i);
//     const dateStr = date.toISOString().split("T")[0];
//     const booking = bookings.find(
//       (b) =>
//         b.roomId === roomId &&
//         dateStr >= b.checkInDate.split("T")[0] &&
//         dateStr < b.checkOutDate.split("T")[0]
//     );
//     return {
//       date: dateStr,
//       displayDate: date.getDate(),
//       month: date.toLocaleDateString("en-US", { month: "short" }),
//       status: booking ? "booked" : "available",
//       isToday: i === 0,
//     };
//   });

//   const getStatusColor = (status: string) => {
//     const colors: Record<string, string> = {
//       available: "bg-success",
//       booked: "bg-info",
//       blocked: "bg-destructive",
//       maintenance: "bg-warning",
//     };
//     return colors[status] || colors.available;
//   };

//   const handleDateClick = (date: string, status: string) => {
//     if (status !== "booked") {
//       setSelectedDate(date);
//       setCurrentDateStatus(status);
//       setShowDateActions(true);
//     }
//   };

//   return (
//     <>
//       <Dialog open={open} onOpenChange={onClose}>
//         <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle>Room {room.number} - {room.type}</DialogTitle>
//           </DialogHeader>

//           <Tabs defaultValue="overview" className="w-full">
//             <TabsList className="grid w-full grid-cols-3">
//               <TabsTrigger value="overview">Overview</TabsTrigger>
//               <TabsTrigger value="amenities">Amenities</TabsTrigger>
//               <TabsTrigger value="calendar">Calendar</TabsTrigger>
//             </TabsList>

//             <TabsContent value="overview" className="space-y-4">
//               <Card>
//                 <CardContent className="pt-6">
//                   <div className="grid grid-cols-2 gap-4">
//                     <div>Number: {room.number}</div>
//                     <div>Type: {room.type}</div>
//                     <div>Floor: {room.floor}</div>
//                     <div>Status: <Badge>{room.status}</Badge></div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>

//             <TabsContent value="calendar" className="space-y-4">
//               <Card>
//                 <CardContent className="pt-6 grid grid-cols-7 gap-2">
//                   {calendarDays.map((day) => (
//                     <button
//                       key={day.date}
//                       onClick={() => handleDateClick(day.date, day.status)}
//                       className={`${getStatusColor(day.status)} p-2 rounded text-white ${day.isToday ? "ring-2 ring-primary" : ""}`}
//                     >
//                       <div className="text-xs">{day.month}</div>
//                       <div className="font-bold">{day.displayDate}</div>
//                       <div className="text-xs">{day.status}</div>
//                     </button>
//                   ))}
//                 </CardContent>
//               </Card>
//             </TabsContent>
//           </Tabs>
//         </DialogContent>
//       </Dialog>

//       <AlertDialog open={showDateActions} onOpenChange={setShowDateActions}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Date Actions</AlertDialogTitle>
//             <AlertDialogDescription>Choose action for {selectedDate}</AlertDialogDescription>
//           </AlertDialogHeader>
//           <div className="grid gap-2 py-4">
//             {currentDateStatus === "available" && (
//               <>
//                 <Button onClick={() => { setShowBookingForm(true); setShowDateActions(false); }}>
//                   <CalendarIcon /> Book
//                 </Button>
//                 <Button variant="outline">Block</Button>
//                 <Button variant="outline">Maintenance</Button>
//               </>
//             )}
//             {(currentDateStatus === "blocked" || currentDateStatus === "maintenance") && (
//               <Button>Mark Available</Button>
//             )}
//           </div>
//           <AlertDialogFooter>
//             <AlertDialogCancel>Cancel</AlertDialogCancel>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>

//       {showBookingForm && selectedDate && (
//         <BookingForm
//           roomId={roomId}
//           preSelectedDate={selectedDate}
//           spreadsheetId={spreadsheetId}
//           hotelId={hotelId}
//           customerId={customerId}
//           onClose={() => setShowBookingForm(false)}
//           onSuccess={onClose}
//         />
//       )}
//     </>
//   );
// }

// import { useState, useEffect } from "react";
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
// import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel } from "@/components/ui/alert-dialog";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Card, CardContent } from "@/components/ui/card";
// import { Calendar as CalendarIcon } from "lucide-react";
// import BookingForm from "./BookingForm";

// interface RoomDetailsModalProps {
//   open: boolean;
//   roomId: string;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
// }

// const APPS_SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbwCJDMGVSeWHeMWGSRZ9rLWdp0oNXMxqH5kKuNQS2QS67modyFh9sowm6naNhywdIY/exec";

// export default function RoomDetailsModal({ open, roomId, spreadsheetId, hotelId, customerId, onClose }: RoomDetailsModalProps) {
//   const [room, setRoom] = useState<any>(null);
//   const [bookings, setBookings] = useState<any[]>([]);
//   const [showBookingForm, setShowBookingForm] = useState(false);
//   const [selectedDate, setSelectedDate] = useState<string | null>(null);
//   const [showDateActions, setShowDateActions] = useState(false);
//   const [currentDateStatus, setCurrentDateStatus] = useState("");

//   const loadScript = (src: string) =>
//     new Promise<any>((resolve, reject) => {
//       const callbackName = "cb_" + Date.now();
//       (window as any)[callbackName] = (data: any) => {
//         resolve(data);
//         delete (window as any)[callbackName];
//         script.remove();
//       };
//       const script = document.createElement("script");
//       script.src = src + (src.includes("?") ? "&" : "?") + "callback=" + callbackName;
//       script.onerror = () => {
//         reject(new Error("Failed to load script"));
//         delete (window as any)[callbackName];
//         script.remove();
//       };
//       document.body.appendChild(script);
//     });

//   useEffect(() => {
//     if (!roomId || !spreadsheetId) return;
//     (async () => {
//       try {
//         const roomData = await loadScript(`${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${spreadsheetId}`);
//         const bookingsData = await loadScript(`${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${spreadsheetId}`);
//         setRoom(roomData.rooms.find((r: any) => r.roomId === roomId));
//         setBookings(bookingsData.bookings || []);
//       } catch (err) {
//         console.error(err);
//       }
//     })();
//   }, [roomId, spreadsheetId]);

//   if (!room) return null;

//   const calendarDays = Array.from({ length: 30 }).map((_, i) => {
//     const date = new Date();
//     date.setDate(date.getDate() + i);
//     const dateStr = date.toISOString().split("T")[0];
//     const booking = bookings.find(
//       (b) =>
//         b.roomId === roomId &&
//         dateStr >= b.checkInDate.split("T")[0] &&
//         dateStr < b.checkOutDate.split("T")[0]
//     );
//     return { date: dateStr, displayDate: date.getDate(), month: date.toLocaleDateString("en-US", { month: "short" }), status: booking ? "booked" : "available", isToday: i === 0 };
//   });

//   const getStatusColor = (status: string) => {
//     const colors: Record<string, string> = { available: "bg-success", booked: "bg-info", blocked: "bg-destructive", maintenance: "bg-warning" };
//     return colors[status] || colors.available;
//   };

//   const handleDateClick = (date: string, status: string) => {
//     if (status !== "booked") {
//       setSelectedDate(date);
//       setCurrentDateStatus(status);
//       setShowDateActions(true);
//     }
//   };

//   return (
//     <>
//       <Dialog open={open} onOpenChange={onClose}>
//         <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle>Room {room.number} - {room.type}</DialogTitle>
//           </DialogHeader>

//           <Tabs defaultValue="overview" className="w-full">
//             <TabsList className="grid w-full grid-cols-3">
//               <TabsTrigger value="overview">Overview</TabsTrigger>
//               <TabsTrigger value="amenities">Amenities</TabsTrigger>
//               <TabsTrigger value="calendar">Calendar</TabsTrigger>
//             </TabsList>

//             <TabsContent value="overview" className="space-y-4">
//               <Card>
//                 <CardContent className="pt-6 grid grid-cols-2 gap-4">
//                   <div>Number: {room.number}</div>
//                   <div>Type: {room.type}</div>
//                   <div>Floor: {room.floor}</div>
//                   <div>Status: <Badge>{room.status}</Badge></div>
//                 </CardContent>
//               </Card>
//             </TabsContent>

//             <TabsContent value="calendar" className="space-y-4">
//               <Card>
//                 <CardContent className="pt-6 grid grid-cols-7 gap-2">
//                   {calendarDays.map((day) => (
//                     <button key={day.date} onClick={() => handleDateClick(day.date, day.status)} className={`${getStatusColor(day.status)} p-2 rounded text-white ${day.isToday ? "ring-2 ring-primary" : ""}`}>
//                       <div className="text-xs">{day.month}</div>
//                       <div className="font-bold">{day.displayDate}</div>
//                       <div className="text-xs">{day.status}</div>
//                     </button>
//                   ))}
//                 </CardContent>
//               </Card>
//             </TabsContent>
//           </Tabs>
//         </DialogContent>
//       </Dialog>

//       <AlertDialog open={showDateActions} onOpenChange={setShowDateActions}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Date Actions</AlertDialogTitle>
//             <AlertDialogDescription>Choose action for {selectedDate}</AlertDialogDescription>
//           </AlertDialogHeader>
//           <div className="grid gap-2 py-4">
//             {currentDateStatus === "available" && (
//               <>
//                 <Button onClick={() => { setShowBookingForm(true); setShowDateActions(false); }}>
//                   <CalendarIcon /> Book
//                 </Button>
//                 <Button variant="outline">Block</Button>
//                 <Button variant="outline">Maintenance</Button>
//               </>
//             )}
//             {(currentDateStatus === "blocked" || currentDateStatus === "maintenance") && <Button>Mark Available</Button>}
//           </div>
//           <AlertDialogFooter>
//             <AlertDialogCancel>Cancel</AlertDialogCancel>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>

//       {showBookingForm && selectedDate && (
//         <BookingForm
//           roomId={roomId}
//           preSelectedDate={selectedDate}
//           spreadsheetId={spreadsheetId}
//           hotelId={hotelId}
//           customerId={customerId}
//           onClose={() => setShowBookingForm(false)}
//           onSuccess={onClose}
//         />
//       )}
//     </>
//   );
// }


// import { useState, useEffect } from 'react';
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from '@/components/ui/dialog';
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogCancel,
// } from '@/components/ui/alert-dialog';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent } from '@/components/ui/card';
// import { Calendar as CalendarIcon } from 'lucide-react';
// import BookingForm from './BookingForm';

// interface Props {
//   open: boolean;
//   roomId: string;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
// }

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbzTlqfh5eomjHoihvRlkIiOxDoJ_s0_J5Wp8teEo17Qwmg-7998Tu_X0ko84-Ypz1I/exec';

// export default function RoomDetailsModal({
//   open,
//   roomId,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
// }: Props) {
//   const [room, setRoom] = useState<any>(null);
//   const [bookings, setBookings] = useState<any[]>([]);
//   const [showBookingForm, setShowBookingForm] = useState(false);
//   const [selectedDate, setSelectedDate] = useState<string | null>(null);
//   const [showDateActions, setShowDateActions] = useState(false);
//   const [currentDateStatus, setCurrentDateStatus] = useState('');

//   const loadScript = (src: string) =>
//     new Promise<any>((resolve, reject) => {
//       const callbackName = 'cb_' + Date.now();
//       (window as any)[callbackName] = (data: any) => {
//         resolve(data);
//         delete (window as any)[callbackName];
//         script.remove();
//       };
//       const script = document.createElement('script');
//       script.src = src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
//       script.onerror = () => {
//         reject(new Error('Failed to load script'));
//         delete (window as any)[callbackName];
//         script.remove();
//       };
//       document.body.appendChild(script);
//     });

//   const fetchData = async () => {
//     const roomData = await loadScript(
//       `${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${spreadsheetId}`
//     );
//     const bookingsData = await loadScript(
//       `${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${spreadsheetId}`
//     );
//     setRoom(roomData.rooms.find((r: any) => r.roomId === roomId));
//     setBookings(bookingsData.bookings || []);
//   };

//   useEffect(() => {
//     if (roomId && spreadsheetId) fetchData();
//   }, [roomId, spreadsheetId]);

//   if (!room) return null;

//   const calendarDays = Array.from({ length: 30 }).map((_, i) => {
//     const date = new Date();
//     date.setDate(date.getDate() + i);
//     const dateStr = date.toISOString().split('T')[0];
//     const booking = bookings.find(
//       (b) => b.roomId === roomId && dateStr >= b.fromDate && dateStr < b.toDate
//     );
//     return {
//       date: dateStr,
//       displayDate: date.getDate(),
//       month: date.toLocaleDateString('en-US', { month: 'short' }),
//       status: booking ? 'booked' : room.status,
//       isToday: i === 0,
//     };
//   });

//   const handleDateClick = (date: string, status: string) => {
//     setSelectedDate(date);
//     setCurrentDateStatus(status);
//     setShowDateActions(true);
//   };

//   const updateRoomStatus = async (status: string) => {
//     await loadScript(
//       `${APPS_SCRIPT_URL}?action=updateRoomStatus&spreadsheetid=${spreadsheetId}&roomId=${roomId}&status=${status}`
//     );
//     fetchData();
//     setShowDateActions(false);
//   };

//   return (
//     <>
//       <Dialog open={open} onOpenChange={onClose}>
//         <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle>
//               Room {room.number} - {room.type}
//             </DialogTitle>
//           </DialogHeader>

//           <Tabs defaultValue="overview" className="w-full">
//             <TabsList className="grid w-full grid-cols-3">
//               <TabsTrigger value="overview">Overview</TabsTrigger>
//               <TabsTrigger value="calendar">Calendar</TabsTrigger>
//             </TabsList>

//             <TabsContent value="overview">
//               <Card>
//                 <CardContent>
//                   <div>Number: {room.number}</div>
//                   <div>Type: {room.type}</div>
//                   <div>Floor: {room.floor}</div>
//                   <div>
//                     Status: <Badge>{room.status}</Badge>
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>

//             <TabsContent value="calendar">
//               <Card>
//                 <CardContent className="grid grid-cols-7 gap-2">
//                   {calendarDays.map((day) => (
//                     <button
//                       key={day.date}
//                       onClick={() => handleDateClick(day.date, day.status)}
//                       className={`p-2 rounded text-white transition ${
//                         day.status === 'booked'
//                           ? 'bg-blue-500'
//                           : day.status === 'blocked'
//                           ? 'bg-red-500'
//                           : day.status === 'maintenance'
//                           ? 'bg-yellow-500'
//                           : 'bg-green-500'
//                       }`}
//                     >
//                       <div className="text-xs">{day.month}</div>
//                       <div className="font-bold">{day.displayDate}</div>
//                       <div className="text-xs">{day.status}</div>
//                     </button>
//                   ))}
//                 </CardContent>
//               </Card>
//             </TabsContent>
//           </Tabs>
//         </DialogContent>
//       </Dialog>

//       <AlertDialog open={showDateActions} onOpenChange={setShowDateActions}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Date Actions</AlertDialogTitle>
//             <AlertDialogDescription>{selectedDate}</AlertDialogDescription>
//           </AlertDialogHeader>
//           <div className="grid gap-2 py-4">
//             {currentDateStatus !== 'booked' && (
//               <>
//                 <Button
//                   onClick={() => {
//                     setShowBookingForm(true);
//                     setShowDateActions(false);
//                   }}
//                 >
//                   <CalendarIcon /> Book
//                 </Button>
//                 <Button variant="outline" onClick={() => updateRoomStatus('blocked')}>
//                   Block
//                 </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => updateRoomStatus('maintenance')}
//                 >
//                   Maintenance
//                 </Button>
//               </>
//             )}
//             {(currentDateStatus === 'blocked' ||
//               currentDateStatus === 'maintenance') && (
//               <Button onClick={() => updateRoomStatus('available')}>
//                 Mark Available
//               </Button>
//             )}
//           </div>
//           <AlertDialogFooter>
//             <AlertDialogCancel>Cancel</AlertDialogCancel>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>

//       {showBookingForm && selectedDate && (
//         <BookingForm
//           roomId={roomId}
//           preSelectedDate={selectedDate}
//           spreadsheetId={spreadsheetId}
//           hotelId={hotelId}
//           customerId={customerId}
//           onClose={() => setShowBookingForm(false)}
//           onSuccess={fetchData}
//         />
//       )}
//     </>
//   );
// }




// import { useState, useEffect } from 'react';
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from '@/components/ui/dialog';
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogCancel,
// } from '@/components/ui/alert-dialog';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent } from '@/components/ui/card';
// import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
// import BookingForm from './BookingForm';

// interface Props {
//   open: boolean;
//   roomId: string;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
// }

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbzTlqfh5eomjHoihvRlkIiOxDoJ_s0_J5Wp8teEo17Qwmg-7998Tu_X0ko84-Ypz1I/exec';

// export default function RoomDetailsModal({
//   open,
//   roomId,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
// }: Props) {
//   const [room, setRoom] = useState<any>(null);
//   const [bookings, setBookings] = useState<any[]>([]);
//   const [showBookingForm, setShowBookingForm] = useState(false);
//   const [bookingMode, setBookingMode] = useState<'book' | 'block' | 'maintenance'>('book');
//   const [preSelectedDateRange, setPreSelectedDateRange] = useState<{ from?: string; to?: string } | null>(null);
//   const [selectedDate, setSelectedDate] = useState<string | null>(null);
//   const [showDateActions, setShowDateActions] = useState(false);
//   const [currentDateStatus, setCurrentDateStatus] = useState('');
//   const [monthOffset, setMonthOffset] = useState(0);

//   // ---------- JSONP loader ----------
//   const loadScript = (src: string) =>
//     new Promise<any>((resolve, reject) => {
//       const callbackName = 'cb_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
//       (window as any)[callbackName] = (data: any) => {
//         resolve(data);
//         delete (window as any)[callbackName];
//         script.remove();
//       };
//       const script = document.createElement('script');
//       script.src = src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
//       script.onerror = () => {
//         reject(new Error('Failed to load script'));
//         delete (window as any)[callbackName];
//         script.remove();
//       };
//       document.body.appendChild(script);
//     });

//   // ---------- Fetch data ----------
//   const fetchData = async () => {
//     try {
//       const roomData = await loadScript(
//         `${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${spreadsheetId}`
//       );
//       const bookingsData = await loadScript(
//         `${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${spreadsheetId}`
//       );
//       const foundRoom = (roomData.rooms || []).find((r: any) => String(r.roomId) === String(roomId));
//       setRoom(foundRoom || null);
//       setBookings(bookingsData.bookings || []);
//     } catch (err) {
//       console.error('fetchData error', err);
//     }
//   };

//   useEffect(() => {
//     if (roomId && spreadsheetId) fetchData();
//     // reset month offset when room changes
//     setMonthOffset(0);
//   }, [roomId, spreadsheetId]);

//   if (!room) return null;

//   // ---------- Calendar generation ----------
//   const today = new Date();
//   const currentMonth = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
//   const year = currentMonth.getFullYear();
//   const month = currentMonth.getMonth();

//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   const firstDayOfWeek = new Date(year, month, 1).getDay();

//   // helper to get status for a single date by checking all bookings
//   const getStatusForDate = (dateStr: string) => {
//     // bookings array expected to have objects with: roomId, fromDate, toDate, status
//     const matches = bookings.filter(
//       (b) =>
//         String(b.roomId) === String(roomId) &&
//         dateStr >= b.fromDate &&
//         dateStr < b.toDate // exclusive toDate (checkout)
//     );
//     // priority: booked > blocked > maintenance
//     if (matches.some((m) => m.status === 'booked')) return 'booked';
//     if (matches.some((m) => m.status === 'blocked')) return 'blocked';
//     if (matches.some((m) => m.status === 'maintenance')) return 'maintenance';
//     // fallback to room.status or available
//     return room.status && room.status !== 'available' ? room.status : 'available';
//   };

//   const calendarDays: Array<null | { date: string; day: number; status: string }> = [];
//   for (let i = 0; i < firstDayOfWeek; i++) calendarDays.push(null);
//   for (let day = 1; day <= daysInMonth; day++) {
//     const dateStr = new Date(year, month, day).toISOString().split('T')[0];
//     const status = getStatusForDate(dateStr);
//     calendarDays.push({ date: dateStr, day, status });
//   }

//   const handleDateClick = (date: string, status: string) => {
//     setSelectedDate(date);
//     setCurrentDateStatus(status);
//     setShowDateActions(true);
//   };

//   const openBookingForm = (mode: 'book' | 'block' | 'maintenance', preFrom?: string, preTo?: string) => {
//     setBookingMode(mode);
//     setPreSelectedDateRange(preFrom || preTo ? { from: preFrom, to: preTo } : null);
//     setShowBookingForm(true);
//   };

//   // When updateRoomStatus is used previously to set whole-room status, keep it, but prefer user to select dates.
//   // Here we still offer an API call to update overall room default status if needed.
//   const updateRoomStatus = async (status: string) => {
//     try {
//       await loadScript(
//         `${APPS_SCRIPT_URL}?action=updateRoomStatus&spreadsheetid=${spreadsheetId}&roomId=${roomId}&status=${status}`
//       );
//       await fetchData();
//       setShowDateActions(false);
//     } catch (err) {
//       console.error('updateRoomStatus error', err);
//     }
//   };

//   return (
//     <>
//       <Dialog open={open} onOpenChange={onClose}>
//         <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle>
//               Room {room.number} - {room.type}
//             </DialogTitle>
//           </DialogHeader>

//           <Tabs defaultValue="overview" className="w-full">
//             <TabsList className="grid w-full grid-cols-2">
//               <TabsTrigger value="overview">Overview</TabsTrigger>
//               <TabsTrigger value="calendar">Calendar</TabsTrigger>
//             </TabsList>

//             {/* ---------- OVERVIEW TAB ---------- */}
//             <TabsContent value="overview">
//               <Card>
//                 <CardContent className="space-y-3 py-4">
//                   <div className="grid grid-cols-2 gap-2">
//                     <div>Number: {room.number}</div>
//                     <div>Type: {room.type}</div>
//                     <div>Floor: {room.floor}</div>
//                     <div>Price: ₹{room.price}</div>
//                     <div>
//                       Status: <Badge>{room.status || 'available'}</Badge>
//                     </div>
//                   </div>

//                   {room.amenities && (
//                     <div>
//                       <strong>Amenities:</strong>{' '}
//                       <span>{room.amenities || 'N/A'}</span>
//                     </div>
//                   )}

//                   <div className="flex gap-3 pt-4">
//                     <Button
//                       onClick={() =>
//                         openBookingForm('book') // open book modal (user will pick dates inside)
//                       }
//                     >
//                       <CalendarIcon className="mr-2 h-4 w-4" /> Book
//                     </Button>
//                     <Button
//                       variant="outline"
//                       onClick={() =>
//                         openBookingForm('block') // open block modal to choose dates
//                       }
//                     >
//                       Block
//                     </Button>
//                     <Button
//                       variant="outline"
//                       onClick={() => openBookingForm('maintenance')}
//                     >
//                       Set Under Maintenance
//                     </Button>
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>

//             {/* ---------- CALENDAR TAB ---------- */}
//             <TabsContent value="calendar">
//               <div className="flex justify-between items-center mb-3">
//                 <Button
//                   variant="outline"
//                   size="icon"
//                   onClick={() => setMonthOffset((prev) => prev - 1)}
//                 >
//                   <ChevronLeft />
//                 </Button>
//                 <h3 className="text-lg font-semibold">
//                   {currentMonth.toLocaleString('default', {
//                     month: 'long',
//                     year: 'numeric',
//                   })}
//                 </h3>
//                 <Button
//                   variant="outline"
//                   size="icon"
//                   onClick={() => setMonthOffset((prev) => prev + 1)}
//                 >
//                   <ChevronRight />
//                 </Button>
//               </div>

//               <div className="grid grid-cols-7 gap-2 text-center font-medium text-sm mb-2">
//                 {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
//                   <div key={d}>{d}</div>
//                 ))}
//               </div>

//               <div className="grid grid-cols-7 gap-2">
//                 {calendarDays.map((day, idx) =>
//                   day ? (
//                     <button
//                       key={idx}
//                       onClick={() => handleDateClick(day.date, day.status)}
//                       className={`p-2 rounded text-white transition ${
//                         day.status === 'booked'
//                           ? 'bg-blue-500'
//                           : day.status === 'blocked'
//                           ? 'bg-red-500'
//                           : day.status === 'maintenance'
//                           ? 'bg-yellow-500'
//                           : 'bg-green-500'
//                       }`}
//                     >
//                       <div>{day.day}</div>
//                     </button>
//                   ) : (
//                     <div key={idx}></div>
//                   )
//                 )}
//               </div>
//             </TabsContent>
//           </Tabs>
//         </DialogContent>
//       </Dialog>

//       {/* ---------- Date Actions Dialog ---------- */}
//       <AlertDialog open={showDateActions} onOpenChange={setShowDateActions}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Date Actions</AlertDialogTitle>
//             <AlertDialogDescription>{selectedDate}</AlertDialogDescription>
//           </AlertDialogHeader>
//           <div className="grid gap-2 py-4">
//             {currentDateStatus !== 'booked' && (
//               <>
//                 <Button
//                   onClick={() => {
//                     // open booking modal with preselected from = selectedDate, checkout default next day
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('book', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 >
//                   <CalendarIcon /> Book
//                 </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     // open block modal with preselected from = selectedDate
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('block', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 >
//                   Block
//                 </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('maintenance', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 >
//                   Maintenance
//                 </Button>
//               </>
//             )}
//             {(currentDateStatus === 'blocked' ||
//               currentDateStatus === 'maintenance') && (
//               <Button
//                 onClick={async () => {
//                   // remove block/maintenance that matches this date by calling an API to remove bookings for that date
//                   // there isn't a delete API in original code sample; fallback: create a small patch call that sets status to available for that date range
//                   // we'll call a helper action clearBookingForDate (you need to implement server-side) OR we can call updateRoomStatus('available') to set default available.
//                   // To be safe, we'll just offer to mark this single date available by adding an ephemeral "available" booking? Better approach requires backend support.
//                   // Here we just close actions and instruct user to use maintenance/block remove flow in UI (or you can implement clear API).
//                   // For now we'll call fetchData to refresh.
//                   await fetchData();
//                   setShowDateActions(false);
//                 }}
//               >
//                 Mark Available
//               </Button>
//             )}
//           </div>
//           <AlertDialogFooter>
//             <AlertDialogCancel>Cancel</AlertDialogCancel>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>

//       {/* ---------- Booking Form ---------- */}
//       {showBookingForm && (
//         <BookingForm
//           room={room}
//           mode={bookingMode}
//           preSelectedDateRange={preSelectedDateRange}
//           roomId={roomId}
//           spreadsheetId={spreadsheetId}
//           hotelId={hotelId}
//           customerId={customerId}
//           onClose={() => {
//             setShowBookingForm(false);
//             setPreSelectedDateRange(null);
//           }}
//           onSuccess={async () => {
//             await fetchData();
//             setShowBookingForm(false);
//             setPreSelectedDateRange(null);
//           }}
//         />
//       )}
//     </>
//   );
// }



// import { useState, useEffect } from 'react';
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
// import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel } from '@/components/ui/alert-dialog';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent } from '@/components/ui/card';
// import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
// import BookingForm from './BookingForm';

// interface Props {
//   open: boolean;
//   roomId: string;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
// }

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbzpCt_YV574afvzb8Ec8ox8d2feO-npyOjcoNR8PGjWXSg5wUctjhz029tKZm_DrSGU/exec';

// export default function RoomDetailsModal({
//   open,
//   roomId,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
// }: Props) {
//   const [room, setRoom] = useState<any>(null);
//   const [bookings, setBookings] = useState<any[]>([]);
//   const [showBookingForm, setShowBookingForm] = useState(false);
//   const [bookingMode, setBookingMode] = useState<'book' | 'block' | 'maintenance'>('book');
//   const [preSelectedDateRange, setPreSelectedDateRange] = useState<{ from?: string; to?: string } | null>(null);
//   const [selectedDate, setSelectedDate] = useState<string | null>(null);
//   const [showDateActions, setShowDateActions] = useState(false);
//   const [currentDateStatus, setCurrentDateStatus] = useState('');
//   const [monthOffset, setMonthOffset] = useState(0);

//   // JSONP loader
//   const loadScript = (src: string) =>
//     new Promise<any>((resolve, reject) => {
//       const callbackName = 'cb_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
//       (window as any)[callbackName] = (data: any) => {
//         resolve(data);
//         delete (window as any)[callbackName];
//         script.remove();
//       };
//       const script = document.createElement('script');
//       script.src = src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
//       script.onerror = () => {
//         reject(new Error('Failed to load script'));
//         delete (window as any)[callbackName];
//         script.remove();
//       };
//       document.body.appendChild(script);
//     });

//   // Fetch data
//   const fetchData = async () => {
//     try {
//       const roomData = await loadScript(`${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${spreadsheetId}`);
//       const bookingsData = await loadScript(`${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${spreadsheetId}`);
//       const foundRoom = (roomData.rooms || []).find((r: any) => String(r.roomId) === String(roomId));
//       setRoom(foundRoom || null);
//       setBookings(bookingsData.bookings || []);
//     } catch (err) {
//       console.error('fetchData error', err);
//     }
//   };

//   useEffect(() => {
//     if (roomId && spreadsheetId) fetchData();
//     setMonthOffset(0);
//   }, [roomId, spreadsheetId]);

//   if (!room) return null;

//   // Calendar calculations
//   const today = new Date();
//   const currentMonth = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
//   const year = currentMonth.getFullYear();
//   const month = currentMonth.getMonth();
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   const firstDayOfWeek = new Date(year, month, 1).getDay();

//   // For the given room, get all bookings, maintenance, and blocks relevant
//   const bookingsForRoom = bookings.filter(
//     (b) => String(b.roomId) === String(roomId)
//   );

//   // Get all statuses for a particular date, for the current room
//   function getStatusForDate(dateStr: string) {
//     // Find all bookings where dateStr >= fromDate && dateStr < toDate
//     const matches = bookingsForRoom.filter(
//       (b) => dateStr >= b.fromDate && dateStr < b.toDate
//     );
//     if (matches.some(m => m.status === 'booked')) return 'booked';
//     if (matches.some(m => m.status === 'blocked')) return 'blocked';
//     if (matches.some(m => m.status === 'maintenance')) return 'maintenance';
//     // fallback: available if not matched
//     return 'available';
//   }

//   const calendarDays: Array<null | { date: string; day: number; status: string }> = [];
//   for (let i = 0; i < firstDayOfWeek; i++) calendarDays.push(null);
//   for (let day = 1; day <= daysInMonth; day++) {
//     const dateStr = new Date(year, month, day).toISOString().split('T')[0];
//     const status = getStatusForDate(dateStr);
//     calendarDays.push({ date: dateStr, day, status });
//   }

//   const handleDateClick = (date: string, status: string) => {
//     setSelectedDate(date);
//     setCurrentDateStatus(status);
//     setShowDateActions(true);
//   };

//   const openBookingForm = (mode: 'book' | 'block' | 'maintenance', preFrom?: string, preTo?: string) => {
//     setBookingMode(mode);
//     setPreSelectedDateRange(preFrom || preTo ? { from: preFrom, to: preTo } : null);
//     setShowBookingForm(true);
//   };

//   // Set overall status (if needed); for per-date just use bookings
//   const updateRoomStatus = async (status: string) => {
//     try {
//       await loadScript(
//         `${APPS_SCRIPT_URL}?action=updateRoomStatus&spreadsheetid=${spreadsheetId}&roomId=${roomId}&status=${status}`
//       );
//       await fetchData();
//       setShowDateActions(false);
//     } catch (err) {
//       console.error('updateRoomStatus error', err);
//     }
//   };

//   return (
//     <>
//       <Dialog open={open} onOpenChange={onClose}>
//         <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle>Room {room.number} - {room.type}</DialogTitle>
//           </DialogHeader>
//           <Tabs defaultValue="overview" className="w-full">
//             <TabsList className="grid w-full grid-cols-2">
//               <TabsTrigger value="overview">Overview</TabsTrigger>
//               <TabsTrigger value="calendar">Calendar</TabsTrigger>
//             </TabsList>
//             {/* OVERVIEW TAB */}
//             <TabsContent value="overview">
//               <Card>
//                 <CardContent className="space-y-3 py-4">
//                   <div className="grid grid-cols-2 gap-2">
//                     <div>Number: {room.number}</div>
//                     <div>Type: {room.type}</div>
//                     <div>Floor: {room.floor}</div>
//                     <div>Price: ₹{room.price}</div>
//                     <div>
//                       Status: <Badge>{room.status || 'available'}</Badge>
//                     </div>
//                   </div>
//                   {room.amenities && (
//                     <div>
//                       <strong>Amenities:</strong>{' '}
//                       <span>{room.amenities || 'N/A'}</span>
//                     </div>
//                   )}
//                   <div className="flex gap-3 pt-4">
//                     <Button onClick={() => openBookingForm('book')}>
//                       <CalendarIcon className="mr-2 h-4 w-4" /> Book
//                     </Button>
//                     <Button variant="outline" onClick={() => openBookingForm('block')}>
//                       Block
//                     </Button>
//                     <Button variant="outline" onClick={() => openBookingForm('maintenance')}>
//                       Set Under Maintenance
//                     </Button>
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//             {/* CALENDAR TAB */}
//             <TabsContent value="calendar">
//               <div className="flex justify-between items-center mb-3">
//                 <Button variant="outline" size="icon" onClick={() => setMonthOffset((prev) => prev - 1)}>
//                   <ChevronLeft />
//                 </Button>
//                 <h3 className="text-lg font-semibold">
//                   {currentMonth.toLocaleString('default', {
//                     month: 'long',
//                     year: 'numeric',
//                   })}
//                 </h3>
//                 <Button variant="outline" size="icon" onClick={() => setMonthOffset((prev) => prev + 1)}>
//                   <ChevronRight />
//                 </Button>
//               </div>
//               <div className="grid grid-cols-7 gap-2 text-center font-medium text-sm mb-2">
//                 {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
//                   <div key={d}>{d}</div>
//                 ))}
//               </div>
//               <div className="grid grid-cols-7 gap-2">
//                 {calendarDays.map((day, idx) =>
//                   day ? (
//                     <button
//                       key={idx}
//                       onClick={() => handleDateClick(day.date, day.status)}
//                       className={`p-2 rounded transition flex flex-col items-center
//                       ${
//                         day.status === 'booked'
//                           ? 'bg-blue-500 text-white'
//                           : day.status === 'blocked'
//                           ? 'bg-red-500 text-white'
//                           : day.status === 'maintenance'
//                           ? 'bg-yellow-500 text-black'
//                           : 'bg-green-500 text-white'
//                       }`}
//                     >
//                       <div>{day.day}</div>
//                       <div className="text-xs mt-1">
//                         {day.status === 'booked'
//                           ? 'Booked'
//                           : day.status === 'blocked'
//                           ? 'Blocked'
//                           : day.status === 'maintenance'
//                           ? 'Maintenance'
//                           : 'Available'}
//                       </div>
//                     </button>
//                   ) : (
//                     <div key={idx}></div>
//                   )
//                 )}
//               </div>
//             </TabsContent>
//           </Tabs>
//         </DialogContent>
//       </Dialog>
//       {/* DATE ACTIONS DIALOG */}
//       <AlertDialog open={showDateActions} onOpenChange={setShowDateActions}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Date Actions</AlertDialogTitle>
//             <AlertDialogDescription>{selectedDate}</AlertDialogDescription>
//           </AlertDialogHeader>
//           <div className="grid gap-2 py-4">
//             {currentDateStatus !== 'booked' && (
//               <>
//                 <Button
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('book', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 >
//                   <CalendarIcon /> Book
//                 </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('block', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 >
//                   Block
//                 </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('maintenance', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 >
//                   Maintenance
//                 </Button>
//               </>
//             )}
//             {(currentDateStatus === 'blocked' || currentDateStatus === 'maintenance') && (
//               <Button
//                 onClick={async () => {
//                   // Future: implement REMOVE block/maintenance here (requires backend support)
//                   await fetchData();
//                   setShowDateActions(false);
//                 }}
//               >
//                 Mark Available
//               </Button>
//             )}
//           </div>
//           <AlertDialogFooter>
//             <AlertDialogCancel>Cancel</AlertDialogCancel>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//       {/* BOOKING FORM DIALOG */}
//       {showBookingForm && (
//         <BookingForm
//           room={room}
//           mode={bookingMode}
//           preSelectedDateRange={preSelectedDateRange}
//           roomId={roomId}
//           spreadsheetId={spreadsheetId}
//           hotelId={hotelId}
//           customerId={customerId}
//           onClose={() => {
//             setShowBookingForm(false);
//             setPreSelectedDateRange(null);
//           }}
//           onSuccess={async () => {
//             await fetchData();
//             setShowBookingForm(false);
//             setPreSelectedDateRange(null);
//           }}
//         />
//       )}
//     </>
//   );
// }


// import { useState, useEffect } from 'react';
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
// } from '@/components/ui/dialog';
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogCancel,
// } from '@/components/ui/alert-dialog';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent } from '@/components/ui/card';
// import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
// import BookingForm from './BookingForm';

// interface Props {
//   open: boolean;
//   roomId: string;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
// }

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbw0zrGU1chbJ2KIkRkJAOX2kzx8NPizGiSvJxTNs1SeB5iCqBXZwvAhku64KQuDl0LD/exec';

// export default function RoomDetailsModal({
//   open,
//   roomId,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
// }: Props) {
//   const [room, setRoom] = useState<any>(null);
//   const [bookings, setBookings] = useState<any[]>([]);
//   const [showBookingForm, setShowBookingForm] = useState(false);
//   const [bookingMode, setBookingMode] = useState<'book' | 'block' | 'maintenance'>('book');
//   const [preSelectedDateRange, setPreSelectedDateRange] = useState<{ from?: string; to?: string } | null>(null);
//   const [selectedDate, setSelectedDate] = useState<string | null>(null);
//   const [showDateActions, setShowDateActions] = useState(false);
//   const [currentDateStatus, setCurrentDateStatus] = useState('');
//   const [monthOffset, setMonthOffset] = useState(0);

//   // Improved JSONP loader with script cleanup
//   const loadScript = (src: string) =>
//     new Promise<any>((resolve, reject) => {
//       const callbackName = 'cb_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
//       (window as any)[callbackName] = (data: any) => {
//         resolve(data);
//         delete (window as any)[callbackName];
//         const script = document.getElementById(callbackName);
//         if (script && script.parentNode) {
//           script.parentNode.removeChild(script);
//         }
//       };
//       const script = document.createElement('script');
//       script.src = src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
//       script.id = callbackName;
//       script.onerror = () => {
//         reject(new Error('Failed to load script'));
//         delete (window as any)[callbackName];
//         if (script.parentNode) {
//           script.parentNode.removeChild(script);
//         }
//       };
//       document.body.appendChild(script);
//     });

//   // Fetch rooms and bookings data
//   const fetchData = async () => {
//     try {
//       const roomData = await loadScript(`${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${encodeURIComponent(spreadsheetId)}`);
//       const bookingsData = await loadScript(`${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${encodeURIComponent(spreadsheetId)}`);
//       const foundRoom = (roomData.rooms || []).find((r: any) => String(r.roomId) === String(roomId));
//       setRoom(foundRoom || null);
//       setBookings(bookingsData.bookings || []);
//     } catch (err) {
//       console.error('fetchData error', err);
//     }
//   };

//   useEffect(() => {
//     if (roomId && spreadsheetId) fetchData();
//     setMonthOffset(0);
//   }, [roomId, spreadsheetId]);

//   if (!room) return null;

//   // Calendar calculations
//   const today = new Date();
//   const currentMonth = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
//   const year = currentMonth.getFullYear();
//   const month = currentMonth.getMonth();
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   const firstDayOfWeek = new Date(year, month, 1).getDay();

//   const bookingsForRoom = bookings.filter((b) => String(b.roomId) === String(roomId));

//   // Determine status for a given date with priority booked > blocked > maintenance > available
//   function getStatusForDate(dateStr: string) {
//     const matches = bookingsForRoom.filter(
//       (b) => dateStr >= b.fromDate && dateStr < b.toDate
//     );
//     if (matches.some(m => m.status === 'booked')) return 'booked';
//     if (matches.some(m => m.status === 'blocked')) return 'blocked';
//     if (matches.some(m => m.status === 'maintenance')) return 'maintenance';
//     return 'available';
//   }

//   // Build calendarDays array with nulls padding before first day
//   const calendarDays: Array<null | { date: string; day: number; status: string }> = [];
//   for (let i = 0; i < firstDayOfWeek; i++) calendarDays.push(null);
//   for (let day = 1; day <= daysInMonth; day++) {
//     const dateStr = new Date(year, month, day).toISOString().split('T')[0];
//     const status = getStatusForDate(dateStr);
//     calendarDays.push({ date: dateStr, day, status });
//   }

//   const handleDateClick = (date: string, status: string) => {
//     setSelectedDate(date);
//     setCurrentDateStatus(status);
//     setShowDateActions(true);
//   };

//   const openBookingForm = (mode: 'book' | 'block' | 'maintenance', preFrom?: string, preTo?: string) => {
//     setBookingMode(mode);
//     setPreSelectedDateRange(preFrom || preTo ? { from: preFrom, to: preTo } : null);
//     setShowBookingForm(true);
//   };

//   return (
//     <>
//       <Dialog open={open} onOpenChange={onClose}>
//         <DialogContent aria-describedby="room-details-description" className="max-w-4xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle>Room {room.number} - {room.type}</DialogTitle>
//             <DialogDescription id="room-details-description">
//               Details and booking options for the selected room.
//             </DialogDescription>
//           </DialogHeader>
//           <Tabs defaultValue="overview" className="w-full">
//             <TabsList className="grid w-full grid-cols-2">
//               <TabsTrigger value="overview">Overview</TabsTrigger>
//               <TabsTrigger value="calendar">Calendar</TabsTrigger>
//             </TabsList>
//             <TabsContent value="overview">
//               <Card>
//                 <CardContent className="space-y-3 py-4">
//                   <div className="grid grid-cols-2 gap-2">
//                     <div>Number: {room.number}</div>
//                     <div>Type: {room.type}</div>
//                     <div>Floor: {room.floor}</div>
//                     <div>Price: ₹{room.price}</div>
//                     <div>Status: <Badge>{room.status || 'available'}</Badge></div>
//                   </div>
//                   {room.amenities && (
//                     <div>
//                       <strong>Amenities:</strong> <span>{room.amenities || 'N/A'}</span>
//                     </div>
//                   )}
//                   <div className="flex gap-3 pt-4">
//                     <Button onClick={() => openBookingForm('book')}>
//                       <CalendarIcon className="mr-2 h-4 w-4" /> Book
//                     </Button>
//                     <Button variant="outline" onClick={() => openBookingForm('block')}>
//                       Block
//                     </Button>
//                     <Button variant="outline" onClick={() => openBookingForm('maintenance')}>
//                       Set Under Maintenance
//                     </Button>
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//             <TabsContent value="calendar">
//               <div className="flex justify-between items-center mb-3">
//                 <Button variant="outline" size="icon" onClick={() => setMonthOffset((prev) => prev - 1)}>
//                   <ChevronLeft />
//                 </Button>
//                 <h3 className="text-lg font-semibold">
//                   {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
//                 </h3>
//                 <Button variant="outline" size="icon" onClick={() => setMonthOffset((prev) => prev + 1)}>
//                   <ChevronRight />
//                 </Button>
//               </div>
//               <div className="grid grid-cols-7 gap-2 text-center font-medium text-sm mb-2">
//                 {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
//                   <div key={d}>{d}</div>
//                 ))}
//               </div>
//               <div className="grid grid-cols-7 gap-2">
//                 {calendarDays.map((day, idx) =>
//                   day ? (
//                     <button
//                       key={idx}
//                       onClick={() => handleDateClick(day.date, day.status)}
//                       className={`p-2 rounded transition flex flex-col items-center 
//                         ${
//                           day.status === 'booked'
//                             ? 'bg-blue-500 text-white'
//                             : day.status === 'blocked'
//                             ? 'bg-red-500 text-white'
//                             : day.status === 'maintenance'
//                             ? 'bg-yellow-500 text-black'
//                             : 'bg-green-500 text-white'
//                         }`}
//                     >
//                       <div>{day.day}</div>
//                       <div className="text-xs mt-1">
//                         {day.status === 'booked'
//                           ? 'Booked'
//                           : day.status === 'blocked'
//                           ? 'Blocked'
//                           : day.status === 'maintenance'
//                           ? 'Maintenance'
//                           : 'Available'}
//                       </div>
//                     </button>
//                   ) : (
//                     <div key={idx} />
//                   )
//                 )}
//               </div>
//             </TabsContent>
//           </Tabs>
//         </DialogContent>
//       </Dialog>

//       <AlertDialog open={showDateActions} onOpenChange={setShowDateActions}>
//         <AlertDialogContent aria-describedby="date-actions-description">
//           <AlertDialogHeader>
//             <AlertDialogTitle>Date Actions</AlertDialogTitle>
//             <AlertDialogDescription id="date-actions-description">{selectedDate}</AlertDialogDescription>
//           </AlertDialogHeader>
//           <div className="grid gap-2 py-4">
//             {currentDateStatus !== 'booked' && (
//               <>
//                 <Button
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('book', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 >
//                   <CalendarIcon /> Book
//                 </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('block', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 >
//                   Block
//                 </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('maintenance', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 >
//                   Maintenance
//                 </Button>
//               </>
//             )}
//             {(currentDateStatus === 'blocked' || currentDateStatus === 'maintenance') && (
//               <Button
//                 onClick={async () => {
//                   // Implement remove block/maintenance backend call (optional)
//                   await fetchData();
//                   setShowDateActions(false);
//                 }}
//               >
//                 Mark Available
//               </Button>
//             )}
//           </div>
//           <AlertDialogFooter>
//             <AlertDialogCancel>Cancel</AlertDialogCancel>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>

//       {showBookingForm && (
//         <BookingForm
//           room={room}
//           mode={bookingMode}
//           preSelectedDateRange={preSelectedDateRange}
//           roomId={roomId}
//           spreadsheetId={spreadsheetId}
//           hotelId={hotelId}
//           customerId={customerId}
//           onClose={() => {
//             setShowBookingForm(false);
//             setPreSelectedDateRange(null);
//           }}
//           onSuccess={async () => {
//             await fetchData();
//             setShowBookingForm(false);
//             setPreSelectedDateRange(null);
//           }}
//         />
//       )}
//     </>
//   );
// }


// import { useState, useEffect } from 'react';
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
// } from '@/components/ui/dialog';
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogCancel,
// } from '@/components/ui/alert-dialog';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent } from '@/components/ui/card';
// import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
// import BookingForm from './BookingForm';

// interface Props {
//   open: boolean;
//   roomId: string;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
// }

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbw0zrGU1chbJ2KIkRkJAOX2kzx8NPizGiSvJxTNs1SeB5iCqBXZwvAhku64KQuDl0LD/exec';

// export default function RoomDetailsModal({
//   open,
//   roomId,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
// }: Props) {
//   const [room, setRoom] = useState<any>(null);
//   const [bookings, setBookings] = useState<any[]>([]);
//   const [showBookingForm, setShowBookingForm] = useState(false);
//   const [bookingMode, setBookingMode] = useState<'book' | 'block' | 'maintenance'>('book');
//   const [preSelectedDateRange, setPreSelectedDateRange] = useState<{ from?: string; to?: string } | null>(null);
//   const [selectedDate, setSelectedDate] = useState<string | null>(null);
//   const [showDateActions, setShowDateActions] = useState(false);
//   const [currentDateStatus, setCurrentDateStatus] = useState('');
//   const [monthOffset, setMonthOffset] = useState(0);

//   // Improved JSONP loader with script cleanup
//   const loadScript = (src: string) =>
//     new Promise<any>((resolve, reject) => {
//       const callbackName = 'cb_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
//       (window as any)[callbackName] = (data: any) => {
//         resolve(data);
//         delete (window as any)[callbackName];
//         const script = document.getElementById(callbackName);
//         if (script && script.parentNode) {
//           script.parentNode.removeChild(script);
//         }
//       };
//       const script = document.createElement('script');
//       script.src = src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
//       script.id = callbackName;
//       script.onerror = () => {
//         reject(new Error('Failed to load script'));
//         delete (window as any)[callbackName];
//         if (script.parentNode) {
//           script.parentNode.removeChild(script);
//         }
//       };
//       document.body.appendChild(script);
//     });

//   // Fetch rooms and bookings data
//   const fetchData = async () => {
//     try {
//       const roomData = await loadScript(`${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${encodeURIComponent(spreadsheetId)}`);
//       const bookingsData = await loadScript(`${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${encodeURIComponent(spreadsheetId)}`);
//       const foundRoom = (roomData.rooms || []).find((r: any) => String(r.roomId) === String(roomId));
//       setRoom(foundRoom || null);
//       setBookings(bookingsData.bookings || []);
//     } catch (err) {
//       console.error('fetchData error', err);
//     }
//   };

//   useEffect(() => {
//     if (roomId && spreadsheetId) fetchData();
//     setMonthOffset(0);
//   }, [roomId, spreadsheetId]);

//   if (!room) return null;

//   // Calendar calculations
//   const today = new Date();
//   const currentMonth = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
//   const year = currentMonth.getFullYear();
//   const month = currentMonth.getMonth();
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   const firstDayOfWeek = new Date(year, month, 1).getDay();

//   const bookingsForRoom = bookings.filter((b) => String(b.roomId) === String(roomId));

//   // Determine status for a given date with priority booked > blocked > maintenance > available
//   function getStatusForDate(dateStr: string) {
//     const matches = bookingsForRoom.filter(
//       (b) => dateStr >= b.fromDate && dateStr < b.toDate
//     );
//     if (matches.some(m => m.status === 'booked')) return 'booked';
//     if (matches.some(m => m.status === 'blocked' || m.status === 'block')) return 'blocked';
//     if (matches.some(m => m.status === 'maintenance')) return 'maintenance';
//     return 'available';
//   }

//   // Build calendarDays array with nulls padding before first day
//   const calendarDays: Array<null | { date: string; day: number; status: string }> = [];
//   for (let i = 0; i < firstDayOfWeek; i++) calendarDays.push(null);
//   for (let day = 1; day <= daysInMonth; day++) {
//     const dateStr = new Date(year, month, day).toISOString().split('T')[0];
//     const status = getStatusForDate(dateStr);
//     calendarDays.push({ date: dateStr, day, status });
//   }

//   const handleDateClick = (date: string, status: string) => {
//     setSelectedDate(date);
//     setCurrentDateStatus(status);
//     setShowDateActions(true);
//   };

//   const openBookingForm = (mode: 'book' | 'block' | 'maintenance', preFrom?: string, preTo?: string) => {
//     setBookingMode(mode);
//     setPreSelectedDateRange(preFrom || preTo ? { from: preFrom, to: preTo } : null);
//     setShowBookingForm(true);
//   };

//   return (
//     <>
//       <Dialog open={open} onOpenChange={onClose}>
//         <DialogContent aria-describedby="room-details-description" className="max-w-4xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle>Room {room.number} - {room.type}</DialogTitle>
//             <DialogDescription id="room-details-description">
//               Details and booking options for the selected room.
//             </DialogDescription>
//           </DialogHeader>
//           <Tabs defaultValue="overview" className="w-full">
//             <TabsList className="grid w-full grid-cols-2">
//               <TabsTrigger value="overview">Overview</TabsTrigger>
//               <TabsTrigger value="calendar">Calendar</TabsTrigger>
//             </TabsList>
//             <TabsContent value="overview">
//               <Card>
//                 <CardContent className="space-y-3 py-4">
//                   <div className="grid grid-cols-2 gap-2">
//                     <div>Number: {room.number}</div>
//                     <div>Type: {room.type}</div>
//                     <div>Floor: {room.floor}</div>
//                     <div>Price: ₹{room.price}</div>
//                     <div>Status: <Badge>{room.status || 'available'}</Badge></div>
//                   </div>
//                   {room.amenities && (
//                     <div>
//                       <strong>Amenities:</strong> <span>{room.amenities || 'N/A'}</span>
//                     </div>
//                   )}
//                   <div className="flex gap-3 pt-4">
//                     <Button onClick={() => openBookingForm('book')}>
//                       <CalendarIcon className="mr-2 h-4 w-4" /> Book
//                     </Button>
//                     <Button variant="outline" onClick={() => openBookingForm('block')}>
//                       Block
//                     </Button>
//                     <Button variant="outline" onClick={() => openBookingForm('maintenance')}>
//                       Set Under Maintenance
//                     </Button>
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//             <TabsContent value="calendar">
//               <div className="flex justify-between items-center mb-3">
//                 <Button variant="outline" size="icon" onClick={() => setMonthOffset((prev) => prev - 1)}>
//                   <ChevronLeft />
//                 </Button>
//                 <h3 className="text-lg font-semibold">
//                   {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
//                 </h3>
//                 <Button variant="outline" size="icon" onClick={() => setMonthOffset((prev) => prev + 1)}>
//                   <ChevronRight />
//                 </Button>
//               </div>
//               <div className="grid grid-cols-7 gap-2 text-center font-medium text-sm mb-2">
//                 {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
//                   <div key={d}>{d}</div>
//                 ))}
//               </div>
//               <div className="grid grid-cols-7 gap-2">
//                 {calendarDays.map((day, idx) =>
//                   day ? (
//                     <button
//                       key={idx}
//                       onClick={() => handleDateClick(day.date, day.status)}
//                       className={`p-2 rounded transition flex flex-col items-center 
//                         ${
//                           day.status === 'booked'
//                             ? 'bg-blue-500 text-white'
//                             : day.status === 'blocked'
//                             ? 'bg-red-500 text-white'
//                             : day.status === 'maintenance'
//                             ? 'bg-yellow-500 text-black'
//                             : 'bg-green-500 text-white'
//                         }`}
//                     >
//                       <div>{day.day}</div>
//                       <div className="text-xs mt-1">
//                         {day.status === 'booked'
//                           ? 'Booked'
//                           : day.status === 'blocked'
//                           ? 'Blocked'
//                           : day.status === 'maintenance'
//                           ? 'Maintenance'
//                           : 'Available'}
//                       </div>
//                     </button>
//                   ) : (
//                     <div key={idx} />
//                   )
//                 )}
//               </div>
//             </TabsContent>
//           </Tabs>
//         </DialogContent>
//       </Dialog>

//       <AlertDialog open={showDateActions} onOpenChange={setShowDateActions}>
//         <AlertDialogContent aria-describedby="date-actions-description">
//           <AlertDialogHeader>
//             <AlertDialogTitle>Date Actions</AlertDialogTitle>
//             <AlertDialogDescription id="date-actions-description">{selectedDate}</AlertDialogDescription>
//           </AlertDialogHeader>
//           <div className="grid gap-2 py-4">
//             {currentDateStatus !== 'booked' && (
//               <>
//                 <Button
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('book', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 >
//                   <CalendarIcon /> Book
//                 </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('block', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 >
//                   Block
//                 </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('maintenance', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 >
//                   Maintenance
//                 </Button>
//               </>
//             )}
//             {(currentDateStatus === 'blocked' || currentDateStatus === 'maintenance') && (
//               <Button
//                 onClick={async () => {
//                   // Implement remove block/maintenance backend call (optional)
//                   await fetchData();
//                   setShowDateActions(false);
//                 }}
//               >
//                 Mark Available
//               </Button>
//             )}
//           </div>
//           <AlertDialogFooter>
//             <AlertDialogCancel>Cancel</AlertDialogCancel>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>

//       {showBookingForm && (
//         <BookingForm
//           room={room}
//           mode={bookingMode}
//           preSelectedDateRange={preSelectedDateRange}
//           roomId={roomId}
//           spreadsheetId={spreadsheetId}
//           hotelId={hotelId}
//           customerId={customerId}
//           onClose={() => {
//             setShowBookingForm(false);
//             setPreSelectedDateRange(null);
//           }}
//           onSuccess={async () => {
//             await fetchData();
//             setShowBookingForm(false);
//             setPreSelectedDateRange(null);
//           }}
//         />
//       )}
//     </>
//   );
// }





// import { useState, useEffect } from 'react';
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
// } from '@/components/ui/dialog';
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogCancel,
// } from '@/components/ui/alert-dialog';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent } from '@/components/ui/card';
// import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
// import BookingForm from './BookingForm';

// interface Props {
//   open: boolean;
//   roomId: string;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
// }

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbw0zrGU1chbJ2KIkRkJAOX2kzx8NPizGiSvJxTNs1SeB5iCqBXZwvAhku64KQuDl0LD/exec';

// // returns all date strings between from and to (exclusive of to)
// function getDatesBetween(from: string, to: string) {
//   const start = new Date(from);
//   const end = new Date(to);
//   const dates: string[] = [];
//   for (let d = new Date(start); d < end; d.setDate(d.getDate() + 1)) {
//     dates.push(new Date(d).toISOString().split('T')[0]);
//   }
//   return dates;
// }

// const todayStr = new Date().toISOString().split('T')[0];

// export default function RoomDetailsModal({
//   open,
//   roomId,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
// }: Props) {
//   const [room, setRoom] = useState<any>(null);
//   const [bookings, setBookings] = useState<any[]>([]);
//   const [showBookingForm, setShowBookingForm] = useState(false);
//   const [bookingMode, setBookingMode] = useState<'book' | 'block' | 'maintenance'>('book');
//   const [preSelectedDateRange, setPreSelectedDateRange] = useState<{ from?: string; to?: string } | null>(null);
//   const [selectedDate, setSelectedDate] = useState<string | null>(null);
//   const [showDateActions, setShowDateActions] = useState(false);
//   const [currentDateStatus, setCurrentDateStatus] = useState('');
//   const [monthOffset, setMonthOffset] = useState(0);

//   // Improved JSONP loader with script cleanup
//   const loadScript = (src: string) =>
//     new Promise<any>((resolve, reject) => {
//       const callbackName = 'cb_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
//       (window as any)[callbackName] = (data: any) => {
//         resolve(data);
//         delete (window as any)[callbackName];
//         const script = document.getElementById(callbackName);
//         if (script && script.parentNode) {
//           script.parentNode.removeChild(script);
//         }
//       };
//       const script = document.createElement('script');
//       script.src = src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
//       script.id = callbackName;
//       script.onerror = () => {
//         reject(new Error('Failed to load script'));
//         delete (window as any)[callbackName];
//         if (script.parentNode) {
//           script.parentNode.removeChild(script);
//         }
//       };
//       document.body.appendChild(script);
//     });

//   // Fetch rooms and bookings data
//   const fetchData = async () => {
//     try {
//       const roomData = await loadScript(`${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${encodeURIComponent(spreadsheetId)}`);
//       const bookingsData = await loadScript(`${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${encodeURIComponent(spreadsheetId)}`);
//       const foundRoom = (roomData.rooms || []).find((r: any) => String(r.roomId) === String(roomId));
//       setRoom(foundRoom || null);
//       setBookings(bookingsData.bookings || []);
//     } catch (err) {
//       console.error('fetchData error', err);
//     }
//   };

//   useEffect(() => {
//     if (roomId && spreadsheetId) fetchData();
//     setMonthOffset(0);
//   }, [roomId, spreadsheetId]);

//   if (!room) return null;

//   // Calendar calculations
//   const today = new Date();
//   const currentMonth = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
//   const year = currentMonth.getFullYear();
//   const month = currentMonth.getMonth();
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   const firstDayOfWeek = new Date(year, month, 1).getDay();

//   const bookingsForRoom = bookings.filter((b) => String(b.roomId) === String(roomId));
//   function getStatusForDate(dateStr: string) {
//     const matches = bookingsForRoom.filter(
//       b => getDatesBetween(b.fromDate, b.toDate).includes(dateStr)
//     );
//     if (matches.some(m => m.status === 'booked')) return 'booked';
//     if (matches.some(m => m.status === 'blocked' || m.status === 'block')) return 'blocked';
//     if (matches.some(m => m.status === 'maintenance')) return 'maintenance';
//     return 'available';
//   }

//   function pastDate(dateStr: string) {
//     return new Date(dateStr) < new Date(todayStr);
//   }

//   // Build calendarDays array with nulls padding before first day
//   const calendarDays: Array<null | { date: string; day: number; status: string; }> = [];
//   for (let i = 0; i < firstDayOfWeek; i++) calendarDays.push(null);
//   for (let day = 1; day <= daysInMonth; day++) {
//     const dateStr = new Date(year, month, day).toISOString().split('T')[0];
//     const status = getStatusForDate(dateStr);
//     calendarDays.push({ date: dateStr, day, status });
//   }

//   const handleDateClick = (date: string, status: string) => {
//     setSelectedDate(date);
//     setCurrentDateStatus(status);
//     setShowDateActions(true);
//   };

//   // Implement mark available logic here (call backend and refresh)
//   async function markAvailableForSelectedDate() {
//     // You should implement removeBooking endpoint in backend 
//     // that deletes blocks/maintenance for roomId and selectedDate.
//     await loadScript(`${APPS_SCRIPT_URL}?action=removeBooking&spreadsheetid=${encodeURIComponent(spreadsheetId)}&roomId=${encodeURIComponent(roomId)}&targetDate=${selectedDate}`);
//     await fetchData();
//     setShowDateActions(false);
//   }

//   const openBookingForm = (mode: 'book' | 'block' | 'maintenance', preFrom?: string, preTo?: string) => {
//     setBookingMode(mode);
//     setPreSelectedDateRange(preFrom || preTo ? { from: preFrom, to: preTo } : null);
//     setShowBookingForm(true);
//   };

//   return (
//     <>
//       <Dialog open={open} onOpenChange={onClose}>
//         <DialogContent aria-describedby="room-details-description" className="max-w-4xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle>Room {room.number} - {room.type}</DialogTitle>
//             <DialogDescription id="room-details-description">
//               Details and booking options for the selected room.
//             </DialogDescription>
//           </DialogHeader>
//           <Tabs defaultValue="overview" className="w-full">
//             <TabsList className="grid w-full grid-cols-2">
//               <TabsTrigger value="overview">Overview</TabsTrigger>
//               <TabsTrigger value="calendar">Calendar</TabsTrigger>
//             </TabsList>
//             <TabsContent value="overview">
//               <Card>
//                 <CardContent className="space-y-3 py-4">
//                   <div className="grid grid-cols-2 gap-2">
//                     <div>Number: {room.number}</div>
//                     <div>Type: {room.type}</div>
//                     <div>Floor: {room.floor}</div>
//                     <div>Price: ₹{room.price}</div>
//                     <div>Status: <Badge>{room.status || 'available'}</Badge></div>
//                   </div>
//                   {room.amenities && (
//                     <div>
//                       <strong>Amenities:</strong> <span>{room.amenities || 'N/A'}</span>
//                     </div>
//                   )}
//                   <div className="flex gap-3 pt-4">
//                     <Button onClick={() => openBookingForm('book')}>
//                       <CalendarIcon className="mr-2 h-4 w-4" /> Book
//                     </Button>
//                     <Button variant="outline" onClick={() => openBookingForm('block')}>
//                       Block
//                     </Button>
//                     <Button variant="outline" onClick={() => openBookingForm('maintenance')}>
//                       Set Under Maintenance
//                     </Button>
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//             <TabsContent value="calendar">
//               <div className="flex justify-between items-center mb-3">
//                 <Button variant="outline" size="icon" onClick={() => setMonthOffset((prev) => prev - 1)}>
//                   <ChevronLeft />
//                 </Button>
//                 <h3 className="text-lg font-semibold">
//                   {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
//                 </h3>
//                 <Button variant="outline" size="icon" onClick={() => setMonthOffset((prev) => prev + 1)}>
//                   <ChevronRight />
//                 </Button>
//               </div>
//               <div className="grid grid-cols-7 gap-2 text-center font-medium text-sm mb-2">
//                 {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
//                   <div key={d}>{d}</div>
//                 ))}
//               </div>
//               <div className="grid grid-cols-7 gap-2">
//                 {calendarDays.map((day, idx) =>
//                   day ? (
//                     <button
//                       key={idx}
//                       onClick={() => handleDateClick(day.date, day.status)}
//                       className={`p-2 rounded transition flex flex-col items-center 
//                         ${pastDate(day.date)
//                           ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
//                           : day.status === 'booked'
//                           ? 'bg-blue-500 text-white'
//                           : day.status === 'blocked'
//                           ? 'bg-red-500 text-white'
//                           : day.status === 'maintenance'
//                           ? 'bg-yellow-500 text-black'
//                           : 'bg-green-500 text-white'}
//                         `}
//                       disabled={pastDate(day.date)}
//                     >
//                       <div>{day.day}</div>
//                       <div className="text-xs mt-1">
//                         {day.status === 'booked'
//                           ? 'Booked'
//                           : day.status === 'blocked'
//                           ? 'Blocked'
//                           : day.status === 'maintenance'
//                           ? 'Maintenance'
//                           : 'Available'}
//                       </div>
//                     </button>
//                   ) : (
//                     <div key={idx} />
//                   )
//                 )}
//               </div>
//             </TabsContent>
//           </Tabs>
//         </DialogContent>
//       </Dialog>

//       <AlertDialog open={showDateActions} onOpenChange={setShowDateActions}>
//         <AlertDialogContent aria-describedby="date-actions-description">
//           <AlertDialogHeader>
//             <AlertDialogTitle>Date Actions</AlertDialogTitle>
//             <AlertDialogDescription id="date-actions-description">{selectedDate}</AlertDialogDescription>
//           </AlertDialogHeader>
//           <div className="grid gap-2 py-4">
//             {currentDateStatus !== 'booked' && !pastDate(selectedDate!) && (
//               <>
//                 <Button
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('book', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 >
//                   <CalendarIcon /> Book
//                 </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('block', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 >
//                   Block
//                 </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('maintenance', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 >
//                   Maintenance
//                 </Button>
//               </>
//             )}
//             {(currentDateStatus === 'blocked' || currentDateStatus === 'maintenance') && (
//               <Button
//                 onClick={markAvailableForSelectedDate}
//               >
//                 Mark Available
//               </Button>
//             )}
//           </div>
//           <AlertDialogFooter>
//             <AlertDialogCancel>Cancel</AlertDialogCancel>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>

//       {showBookingForm && (
//         <BookingForm
//           room={room}
//           mode={bookingMode}
//           preSelectedDateRange={preSelectedDateRange}
//           roomId={roomId}
//           spreadsheetId={spreadsheetId}
//           hotelId={hotelId}
//           customerId={customerId}
//           onClose={() => {
//             setShowBookingForm(false);
//             setPreSelectedDateRange(null);
//           }}
//           onSuccess={async () => {
//             await fetchData();
//             setShowBookingForm(false);
//             setPreSelectedDateRange(null);
//           }}
//         />
//       )}
//     </>
//   );
// }




// import { useState, useEffect } from 'react';
// import {
//   Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
// } from '@/components/ui/dialog';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent } from '@/components/ui/card';
// import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
// import BookingForm from './BookingForm';
// import {
//   AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle,
//   AlertDialogDescription, AlertDialogFooter, AlertDialogCancel
// } from '@/components/ui/alert-dialog';

// interface Props {
//   open: boolean;
//   roomId: string;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
// }

// type DailyStatusInfo = {
//   status?: string;
//   fromTime?: string;
//   toTime?: string;
// };

// const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzBFVi8SjyQeQk0bwwh5a_i4ClANbCsCAIG4oml8A8wDcpYqGiz3bhY-AyZmNKI2n4_/exec';

// function getMonthDates(year: number, month: number) {
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   return Array.from({ length: daysInMonth }, (_v, day) => {
//     const date = new Date(year, month, day + 1);
//     return date.toISOString().split('T')[0];
//   });
// }
// const todayStr = new Date().toISOString().split('T')[0];

// export default function RoomDetailsModal({
//   open,
//   roomId,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
// }: Props) {
//   const [room, setRoom] = useState<any>(null);
//   const [showBookingForm, setShowBookingForm] = useState(false);
//   const [bookingMode, setBookingMode] = useState<'book' | 'block' | 'maintenance'>('book');
//   const [preSelectedDateRange, setPreSelectedDateRange] = useState<{ from?: string; to?: string } | null>(null);
//   const [selectedDate, setSelectedDate] = useState<string | null>(null);
//   const [showDateActions, setShowDateActions] = useState(false);
//   const [currentDateStatus, setCurrentDateStatus] = useState('');
//   const [monthOffset, setMonthOffset] = useState(0);

//   const [calendarStatus, setCalendarStatus] = useState<Record<string, DailyStatusInfo>>({});

//   // Simple JSONP loader
//   const loadScript = (src: string) =>
//     new Promise<any>((resolve, reject) => {
//       const callbackName = 'cb_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
//       (window as any)[callbackName] = (data: any) => {
//         resolve(data);
//         delete (window as any)[callbackName];
//         const script = document.getElementById(callbackName);
//         if (script && script.parentNode) script.parentNode.removeChild(script);
//       };
//       const script = document.createElement('script');
//       script.src = src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
//       script.id = callbackName;
//       script.onerror = () => {
//         reject(new Error('Failed to load script'));
//         delete (window as any)[callbackName];
//         if (script.parentNode) script.parentNode.removeChild(script);
//       };
//       document.body.appendChild(script);
//     });

//   const fetchData = async () => {
//     const roomData = await loadScript(`${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${encodeURIComponent(spreadsheetId)}`);
//     const foundRoom = (roomData.rooms || []).find((r: any) => String(r.roomId) === String(roomId));
//     setRoom(foundRoom || null);

//     // GET daily calendar
//     const result = await loadScript(`${APPS_SCRIPT_URL}?action=getroomcalendarstatus&spreadsheetid=${encodeURIComponent(spreadsheetId)}&roomid=${encodeURIComponent(roomId)}`);
//     setCalendarStatus(result.dailyStatus || {});
//   };

//   useEffect(() => { if (roomId && spreadsheetId) fetchData(); setMonthOffset(0); }, [roomId, spreadsheetId]);
//   if (!room) return null;

//   // Calendar build
//   const today = new Date();
//   const currentMonth = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
//   const year = currentMonth.getFullYear();
//   const month = currentMonth.getMonth();
//   const allMonthDates = getMonthDates(year, month);
//   const firstDayOfWeek = new Date(year, month, 1).getDay();

//   // Calendar day cell type
//   type CalendarDayInfo = { date: string; day: number; status: string; fromTime: string; toTime: string };
//   const calendarDays: Array<null | CalendarDayInfo> = [];
//   for (let i = 0; i < firstDayOfWeek; i++) calendarDays.push(null);
//   allMonthDates.forEach(dateStr => {
//     const info: DailyStatusInfo = calendarStatus[dateStr] || {};
//     calendarDays.push({
//       date: dateStr,
//       day: parseInt(dateStr.split("-")[2], 10),
//       status: info.status || "available",
//       fromTime: info.fromTime || "",
//       toTime: info.toTime || ""
//     });
//   });

//   function pastDate(dateStr: string) { return new Date(dateStr) < new Date(todayStr); }
//   const handleDateClick = (date: string, status: string) => {
//     setSelectedDate(date);
//     setCurrentDateStatus(status);
//     setShowDateActions(true);
//   };

//   async function markAvailableForSelectedDate() {
//     await loadScript(`${APPS_SCRIPT_URL}?action=removeBooking&spreadsheetid=${encodeURIComponent(spreadsheetId)}&roomId=${encodeURIComponent(roomId)}&targetDate=${selectedDate}`);
//     await fetchData();
//     setShowDateActions(false);
//   }

//   const openBookingForm = (mode: 'book' | 'block' | 'maintenance', preFrom?: string, preTo?: string) => {
//     setBookingMode(mode);
//     setPreSelectedDateRange(preFrom || preTo ? { from: preFrom, to: preTo } : null);
//     setShowBookingForm(true);
//   };

//   return (
//     <>
//       <Dialog open={open} onOpenChange={onClose}>
//         <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle>Room {room.number} - {room.type}</DialogTitle>
//             <DialogDescription>Details and booking options for the selected room.</DialogDescription>
//           </DialogHeader>
//           <Tabs defaultValue="overview" className="w-full">
//             <TabsList className="grid w-full grid-cols-2">
//               <TabsTrigger value="overview">Overview</TabsTrigger>
//               <TabsTrigger value="calendar">Calendar</TabsTrigger>
//             </TabsList>
//             <TabsContent value="overview">
//               <Card>
//                 <CardContent className="space-y-3 py-4">
//                   <div className="grid grid-cols-2 gap-2">
//                     <div>Number: {room.number}</div>
//                     <div>Type: {room.type}</div>
//                     <div>Floor: {room.floor}</div>
//                     <div>Price: ₹{room.price}</div>
//                     <div>Status: <Badge>{room.status || 'available'}</Badge></div>
//                   </div>
//                   {room.amenities && (
//                     <div>
//                       <strong>Amenities:</strong> <span>{room.amenities || 'N/A'}</span>
//                     </div>
//                   )}
//                   <div className="flex gap-3 pt-4">
//                     <Button onClick={() => openBookingForm('book')}>
//                       <CalendarIcon className="mr-2 h-4 w-4" /> Book
//                     </Button>
//                     <Button variant="outline" onClick={() => openBookingForm('block')}>
//                       Block
//                     </Button>
//                     <Button variant="outline" onClick={() => openBookingForm('maintenance')}>
//                       Set Under Maintenance
//                     </Button>
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//             <TabsContent value="calendar">
//               <div className="flex justify-between items-center mb-3">
//                 <Button variant="outline" size="icon" onClick={() => setMonthOffset((prev) => prev - 1)}>
//                   <ChevronLeft />
//                 </Button>
//                 <h3 className="text-lg font-semibold">
//                   {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
//                 </h3>
//                 <Button variant="outline" size="icon" onClick={() => setMonthOffset((prev) => prev + 1)}>
//                   <ChevronRight />
//                 </Button>
//               </div>
//               <div className="grid grid-cols-7 gap-2 text-center font-medium text-sm mb-2">
//                 {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (<div key={d}>{d}</div>))}
//               </div>
//               <div className="grid grid-cols-7 gap-2">
//                 {calendarDays.map((day, idx) =>
//                   day ? (
//                     <button
//                       key={idx}
//                       disabled={pastDate(day.date)}
//                       onClick={() => handleDateClick(day.date, day.status)}
//                       className={`p-2 rounded transition flex flex-col items-center 
//                         ${pastDate(day.date) ? 'bg-gray-300 text-gray-500 cursor-not-allowed' :
//                           day.status === 'booked' ? 'bg-blue-500 text-white' :
//                           day.status === 'blocked' ? 'bg-red-500 text-white' :
//                           day.status === 'maintenance' ? 'bg-yellow-500 text-black' :
//                           'bg-green-500 text-white'}`}
//                     >
//                       <div>{day.day}</div>
//                       <div className="text-xs mt-1">
//                         {day.status === 'booked' ? 'Booked' :
//                           day.status === 'blocked' ? 'Blocked' :
//                             day.status === 'maintenance' ? 'Maintenance' : 'Available'}
//                         {(day.fromTime || day.toTime) && (
//                           <span>
//                             <br />{day.fromTime}-{day.toTime}
//                           </span>
//                         )}
//                       </div>
//                     </button>
//                   ) : <div key={idx} />
//                 )}
//               </div>
//             </TabsContent>
//           </Tabs>
//         </DialogContent>
//       </Dialog>
//       <AlertDialog open={showDateActions} onOpenChange={setShowDateActions}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Date Actions</AlertDialogTitle>
//             <AlertDialogDescription>{selectedDate}</AlertDialogDescription>
//           </AlertDialogHeader>
//           <div className="grid gap-2 py-4">
//             {currentDateStatus !== 'booked' && selectedDate && !pastDate(selectedDate) && (
//               <>
//                 <Button
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('book', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 > <CalendarIcon /> Book </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('block', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 > Block </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('maintenance', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 > Maintenance </Button>
//               </>
//             )}
//             {['blocked', 'maintenance'].includes(currentDateStatus) && (
//               <Button onClick={markAvailableForSelectedDate}>Mark Available</Button>
//             )}
//           </div>
//           <AlertDialogFooter>
//             <AlertDialogCancel>Cancel</AlertDialogCancel>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//       {showBookingForm && (
//         <BookingForm
//           room={room}
//           mode={bookingMode}
//           preSelectedDateRange={preSelectedDateRange}
//           roomId={roomId}
//           spreadsheetId={spreadsheetId}
//           hotelId={hotelId}
//           customerId={customerId}
//           onClose={() => {
//             setShowBookingForm(false);
//             setPreSelectedDateRange(null);
//           }}
//           onSuccess={async () => {
//             await fetchData();
//             setShowBookingForm(false);
//             setPreSelectedDateRange(null);
//           }}
//         />
//       )}
//     </>
//   );
// }





// import { useState, useEffect } from 'react';
// import {
//   Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
// } from '@/components/ui/dialog';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent } from '@/components/ui/card';
// import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
// import BookingForm from './BookingForm';
// import {
//   AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle,
//   AlertDialogDescription, AlertDialogFooter, AlertDialogCancel
// } from '@/components/ui/alert-dialog';

// interface Props {
//   open: boolean;
//   roomId: string;
//   spreadsheetId: string;
//   hotelId: string;
//   customerId: string;
//   onClose: () => void;
// }

// type DailyStatusInfo = {
//   status?: string;
//   fromTime?: string;
//   toTime?: string;
// };

// const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxj5RuhBKDMWAW0VeIf04ecW4pCaZomhHUtbDf4GZq5bIPaGBkggn1rn6nf8myo2QtZ/exec';

// function getMonthDates(year: number, month: number) {
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   return Array.from({ length: daysInMonth }, (_v, day) => {
//     const date = new Date(year, month, day + 1);
//     return date.toISOString().split('T')[0];
//   });
// }
// const todayStr = new Date().toISOString().split('T')[0];

// export default function RoomDetailsModal({
//   open,
//   roomId,
//   spreadsheetId,
//   hotelId,
//   customerId,
//   onClose,
// }: Props) {
//   const [room, setRoom] = useState<any>(null);
//   const [showBookingForm, setShowBookingForm] = useState(false);
//   const [bookingMode, setBookingMode] = useState<'book' | 'block' | 'maintenance'>('book');
//   const [preSelectedDateRange, setPreSelectedDateRange] = useState<{ from?: string; to?: string } | null>(null);
//   const [selectedDate, setSelectedDate] = useState<string | null>(null);
//   const [showDateActions, setShowDateActions] = useState(false);
//   const [currentDateStatus, setCurrentDateStatus] = useState('');
//   const [monthOffset, setMonthOffset] = useState(0);

//   const [calendarStatus, setCalendarStatus] = useState<Record<string, DailyStatusInfo>>({});

//   // Simple JSONP loader
//   const loadScript = (src: string) =>
//     new Promise<any>((resolve, reject) => {
//       const callbackName = 'cb_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
//       (window as any)[callbackName] = (data: any) => {
//         resolve(data);
//         delete (window as any)[callbackName];
//         const script = document.getElementById(callbackName);
//         if (script && script.parentNode) script.parentNode.removeChild(script);
//       };
//       const script = document.createElement('script');
//       script.src = src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
//       script.id = callbackName;
//       script.onerror = () => {
//         reject(new Error('Failed to load script'));
//         delete (window as any)[callbackName];
//         if (script.parentNode) script.parentNode.removeChild(script);
//       };
//       document.body.appendChild(script);
//     });

//   const fetchData = async () => {
//     const roomData = await loadScript(`${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${encodeURIComponent(spreadsheetId)}`);
//     const foundRoom = (roomData.rooms || []).find((r: any) => String(r.roomId) === String(roomId));
//     setRoom(foundRoom || null);

//     // GET daily calendar
//     const result = await loadScript(`${APPS_SCRIPT_URL}?action=getroomcalendarstatus&spreadsheetid=${encodeURIComponent(spreadsheetId)}&roomid=${encodeURIComponent(roomId)}`);
//     setCalendarStatus(result.dailyStatus || {});
//   };

//   useEffect(() => { if (roomId && spreadsheetId) fetchData(); setMonthOffset(0); }, [roomId, spreadsheetId]);
//   if (!room) return null;

//   // Calendar build
//   const today = new Date();
//   const currentMonth = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
//   const year = currentMonth.getFullYear();
//   const month = currentMonth.getMonth();
//   const allMonthDates = getMonthDates(year, month);
//   const firstDayOfWeek = new Date(year, month, 1).getDay();

//   // Calendar day cell type
//   type CalendarDayInfo = { date: string; day: number; status: string; fromTime: string; toTime: string };
//   const calendarDays: Array<null | CalendarDayInfo> = [];
//   for (let i = 0; i < firstDayOfWeek; i++) calendarDays.push(null);
//   allMonthDates.forEach(dateStr => {
//     const info: DailyStatusInfo = calendarStatus[dateStr] || {};
//     calendarDays.push({
//       date: dateStr,
//       day: parseInt(dateStr.split("-")[2], 10),
//       status: info.status || "available",
//       fromTime: info.fromTime || "",
//       toTime: info.toTime || ""
//     });
//   });

//   function pastDate(dateStr: string) { return new Date(dateStr) < new Date(todayStr); }
//   const handleDateClick = (date: string, status: string) => {
//     setSelectedDate(date);
//     setCurrentDateStatus(status);
//     setShowDateActions(true);
//   };

//   async function markAvailableForSelectedDate() {
//     await loadScript(`${APPS_SCRIPT_URL}?action=removeBooking&spreadsheetid=${encodeURIComponent(spreadsheetId)}&roomId=${encodeURIComponent(roomId)}&targetDate=${selectedDate}`);
//     await fetchData();
//     setShowDateActions(false);
//   }

//   const openBookingForm = (mode: 'book' | 'block' | 'maintenance', preFrom?: string, preTo?: string) => {
//     setBookingMode(mode);
//     setPreSelectedDateRange(preFrom || preTo ? { from: preFrom, to: preTo } : null);
//     setShowBookingForm(true);
//   };

//   return (
//     <>
//       <Dialog open={open} onOpenChange={onClose}>
//         <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle>Room {room.number} - {room.type}</DialogTitle>
//             <DialogDescription>Details and booking options for the selected room.</DialogDescription>
//           </DialogHeader>
//           <Tabs defaultValue="overview" className="w-full">
//             <TabsList className="grid w-full grid-cols-2">
//               <TabsTrigger value="overview">Overview</TabsTrigger>
//               <TabsTrigger value="calendar">Calendar</TabsTrigger>
//             </TabsList>
//             <TabsContent value="overview">
//               <Card>
//                 <CardContent className="space-y-3 py-4">
//                   <div className="grid grid-cols-2 gap-2">
//                     <div>Number: {room.number}</div>
//                     <div>Type: {room.type}</div>
//                     <div>Floor: {room.floor}</div>
//                     <div>Price: ₹{room.price}</div>
//                     <div>Status: <Badge>{room.status || 'available'}</Badge></div>
//                   </div>
//                   {room.amenities && (
//                     <div>
//                       <strong>Amenities:</strong> <span>{room.amenities || 'N/A'}</span>
//                     </div>
//                   )}
//                   <div className="flex gap-3 pt-4">
//                     <Button onClick={() => openBookingForm('book')}>
//                       <CalendarIcon className="mr-2 h-4 w-4" /> Book
//                     </Button>
//                     <Button variant="outline" onClick={() => openBookingForm('block')}>
//                       Block
//                     </Button>
//                     <Button variant="outline" onClick={() => openBookingForm('maintenance')}>
//                       Set Under Maintenance
//                     </Button>
//                   </div>
//                 </CardContent>
//               </Card>
//             </TabsContent>
//             <TabsContent value="calendar">
//               <div className="flex justify-between items-center mb-3">
//                 <Button variant="outline" size="icon" onClick={() => setMonthOffset((prev) => prev - 1)}>
//                   <ChevronLeft />
//                 </Button>
//                 <h3 className="text-lg font-semibold">
//                   {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
//                 </h3>
//                 <Button variant="outline" size="icon" onClick={() => setMonthOffset((prev) => prev + 1)}>
//                   <ChevronRight />
//                 </Button>
//               </div>
//               <div className="grid grid-cols-7 gap-2 text-center font-medium text-sm mb-2">
//                 {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (<div key={d}>{d}</div>))}
//               </div>
//               <div className="grid grid-cols-7 gap-2">
//                 {calendarDays.map((day, idx) =>
//                   day ? (
//                     <button
//                       key={idx}
//                       disabled={pastDate(day.date)}
//                       onClick={() => handleDateClick(day.date, day.status)}
//                       className={`p-2 rounded transition flex flex-col items-center 
//                         ${pastDate(day.date) ? 'bg-gray-300 text-gray-500 cursor-not-allowed' :
//                           day.status === 'booked' ? 'bg-blue-500 text-white' :
//                           day.status === 'blocked' ? 'bg-red-500 text-white' :
//                           day.status === 'maintenance' ? 'bg-yellow-500 text-black' :
//                           'bg-green-500 text-white'}`}
//                     >
//                       <div>{day.day}</div>
//                       <div className="text-xs mt-1">
//                         {day.status === 'booked' ? 'Booked' :
//                           day.status === 'blocked' ? 'Blocked' :
//                             day.status === 'maintenance' ? 'Maintenance' : 'Available'}
//                         {(day.fromTime || day.toTime) && (
//                           <span>
//                             <br />{day.fromTime}-{day.toTime}
//                           </span>
//                         )}
//                       </div>
//                     </button>
//                   ) : <div key={idx} />
//                 )}
//               </div>
//             </TabsContent>
//           </Tabs>
//         </DialogContent>
//       </Dialog>
//       <AlertDialog open={showDateActions} onOpenChange={setShowDateActions}>
//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle>Date Actions</AlertDialogTitle>
//             <AlertDialogDescription>{selectedDate}</AlertDialogDescription>
//           </AlertDialogHeader>
//           <div className="grid gap-2 py-4">
//             {currentDateStatus !== 'booked' && selectedDate && !pastDate(selectedDate) && (
//               <>
//                 <Button
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('book', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 > <CalendarIcon /> Book </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('block', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 > Block </Button>
//                 <Button
//                   variant="outline"
//                   onClick={() => {
//                     const nextDay = new Date(selectedDate as string);
//                     nextDay.setDate(nextDay.getDate() + 1);
//                     openBookingForm('maintenance', selectedDate as string, nextDay.toISOString().split('T')[0]);
//                     setShowDateActions(false);
//                   }}
//                 > Maintenance </Button>
//               </>
//             )}
//             {['blocked', 'maintenance'].includes(currentDateStatus) && (
//               <Button onClick={markAvailableForSelectedDate}>Mark Available</Button>
//             )}
//           </div>
//           <AlertDialogFooter>
//             <AlertDialogCancel>Cancel</AlertDialogCancel>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//       {showBookingForm && (
//         <BookingForm
//           room={room}
//           mode={bookingMode}
//           preSelectedDateRange={preSelectedDateRange}
//           roomId={roomId}
//           spreadsheetId={spreadsheetId}
//           hotelId={hotelId}
//           customerId={customerId}
//           onClose={() => {
//             setShowBookingForm(false);
//             setPreSelectedDateRange(null);
//           }}
//           onSuccess={async () => {
//             await fetchData();
//             setShowBookingForm(false);
//             setPreSelectedDateRange(null);
//           }}
//         />
//       )}
//     </>
//   );
// }



import { useState, useEffect } from 'react';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import BookingForm from './BookingForm';
import {
  AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle,
  AlertDialogDescription, AlertDialogFooter, AlertDialogCancel
} from '@/components/ui/alert-dialog';

interface Props {
  open: boolean;
  roomId: string;
  spreadsheetId: string;
  hotelId: string;
  customerId: string;
  onClose: () => void;
}

type DailyStatusInfo = {
  status?: string;
};

const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxj5RuhBKDMWAW0VeIf04ecW4pCaZomhHUtbDf4GZq5bIPaGBkggn1rn6nf8myo2QtZ/exec';

function getMonthDates(year: number, month: number) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  return Array.from({ length: daysInMonth }, (_v, day) => {
    const date = new Date(year, month, day + 1);
    return date.toISOString().split('T')[0];
  });
}
const todayStr = new Date().toISOString().split('T')[0];

export default function RoomDetailsModal({
  open,
  roomId,
  spreadsheetId,
  hotelId,
  customerId,
  onClose,
}: Props) {
  const [room, setRoom] = useState<any>(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingMode, setBookingMode] = useState<'book' | 'block' | 'maintenance'>('book');
  const [preSelectedDateRange, setPreSelectedDateRange] = useState<{ from?: string; to?: string } | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [showDateActions, setShowDateActions] = useState(false);
  const [currentDateStatus, setCurrentDateStatus] = useState('');
  const [monthOffset, setMonthOffset] = useState(0);

  const [calendarStatus, setCalendarStatus] = useState<Record<string, DailyStatusInfo>>({});

  const loadScript = (src: string) =>
    new Promise<any>((resolve, reject) => {
      const callbackName = 'cb_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
      (window as any)[callbackName] = (data: any) => {
        resolve(data);
        delete (window as any)[callbackName];
        const script = document.getElementById(callbackName);
        if (script && script.parentNode) script.parentNode.removeChild(script);
      };
      const script = document.createElement('script');
      script.src = src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
      script.id = callbackName;
      script.onerror = () => {
        reject(new Error('Failed to load script'));
        delete (window as any)[callbackName];
        if (script.parentNode) script.parentNode.removeChild(script);
      };
      document.body.appendChild(script);
    });

  const fetchData = async () => {
    const roomData = await loadScript(`${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${encodeURIComponent(spreadsheetId)}`);
    const foundRoom = (roomData.rooms || []).find((r: any) => String(r.roomId) === String(roomId));
    setRoom(foundRoom || null);

    const result = await loadScript(`${APPS_SCRIPT_URL}?action=getroomcalendarstatus&spreadsheetid=${encodeURIComponent(spreadsheetId)}&roomid=${encodeURIComponent(roomId)}`);
    setCalendarStatus(result.dailyStatus || {});
  };

  useEffect(() => { if (roomId && spreadsheetId) fetchData(); setMonthOffset(0); }, [roomId, spreadsheetId]);
  if (!room) return null;

  const today = new Date();
  const currentMonth = new Date(today.getFullYear(), today.getMonth() + monthOffset, 1);
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const allMonthDates = getMonthDates(year, month);
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  type CalendarDayInfo = { date: string; day: number; status: string };
  const calendarDays: Array<null | CalendarDayInfo> = [];
  for (let i = 0; i < firstDayOfWeek; i++) calendarDays.push(null);
  allMonthDates.forEach(dateStr => {
    const info: DailyStatusInfo = calendarStatus[dateStr] || {};
    calendarDays.push({
      date: dateStr,
      day: parseInt(dateStr.split("-")[2], 10),
      status: info.status || "available",
    });
  });

  function pastDate(dateStr: string) { return new Date(dateStr) < new Date(todayStr); }
  const handleDateClick = (date: string, status: string) => {
    setSelectedDate(date);
    setCurrentDateStatus(status);
    setShowDateActions(true);
  };

  async function markAvailableForSelectedDate() {
    await loadScript(`${APPS_SCRIPT_URL}?action=removeBooking&spreadsheetid=${encodeURIComponent(spreadsheetId)}&roomId=${encodeURIComponent(roomId)}&targetDate=${selectedDate}`);
    await fetchData();
    setShowDateActions(false);
  }

  const openBookingForm = (mode: 'book' | 'block' | 'maintenance', preFrom?: string, preTo?: string) => {
    setBookingMode(mode);
    setPreSelectedDateRange(preFrom || preTo ? { from: preFrom, to: preTo } : null);
    setShowBookingForm(true);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Room {room.number} - {room.type}</DialogTitle>
            <DialogDescription>Details and booking options for the selected room.</DialogDescription>
          </DialogHeader>
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="calendar">Calendar</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <Card>
                <CardContent className="space-y-3 py-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div>Number: {room.number}</div>
                    <div>Type: {room.type}</div>
                    <div>Floor: {room.floor}</div>
                    <div>Price: ₹{room.price}</div>
                    <div>Status: <Badge>{room.status || 'available'}</Badge></div>
                  </div>
                  {room.amenities && (
                    <div>
                      <strong>Amenities:</strong> <span>{room.amenities || 'N/A'}</span>
                    </div>
                  )}
                  <div className="flex gap-3 pt-4">
                    <Button onClick={() => openBookingForm('book')}>
                      <CalendarIcon className="mr-2 h-4 w-4" /> Book
                    </Button>
                    <Button variant="outline" onClick={() => openBookingForm('block')}>
                      Block
                    </Button>
                    <Button variant="outline" onClick={() => openBookingForm('maintenance')}>
                      Set Under Maintenance
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="calendar">
              <div className="flex justify-between items-center mb-3">
                <Button variant="outline" size="icon" onClick={() => setMonthOffset((prev) => prev - 1)}>
                  <ChevronLeft />
                </Button>
                <h3 className="text-lg font-semibold">
                  {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
                </h3>
                <Button variant="outline" size="icon" onClick={() => setMonthOffset((prev) => prev + 1)}>
                  <ChevronRight />
                </Button>
              </div>
              <div className="grid grid-cols-7 gap-2 text-center font-medium text-sm mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (<div key={d}>{d}</div>))}
              </div>
              <div className="grid grid-cols-7 gap-2">
                {calendarDays.map((day, idx) =>
                  day ? (
                    <button
                      key={idx}
                      disabled={pastDate(day.date)}
                      onClick={() => handleDateClick(day.date, day.status)}
                      className={`p-2 rounded transition flex flex-col items-center 
                        ${pastDate(day.date) ? 'bg-gray-300 text-gray-500 cursor-not-allowed' :
                          day.status === 'booked' ? 'bg-blue-500 text-white' :
                          day.status === 'blocked' ? 'bg-red-500 text-white' :
                          day.status === 'maintenance' ? 'bg-yellow-500 text-black' :
                          'bg-green-500 text-white'}`}
                    >
                      <div>{day.day}</div>
                      <div className="text-xs mt-1">
                        {day.status === 'booked' ? 'Booked' :
                          day.status === 'blocked' ? 'Blocked' :
                          day.status === 'maintenance' ? 'Maintenance' : 'Available'}
                      </div>
                    </button>
                  ) : <div key={idx} />
                )}
              </div>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      <AlertDialog open={showDateActions} onOpenChange={setShowDateActions}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Date Actions</AlertDialogTitle>
            <AlertDialogDescription>{selectedDate}</AlertDialogDescription>
          </AlertDialogHeader>
          <div className="grid gap-2 py-4">
            {currentDateStatus !== 'booked' && selectedDate && !pastDate(selectedDate) && (
              <>
                <Button
                  onClick={() => {
                    const nextDay = new Date(selectedDate as string);
                    nextDay.setDate(nextDay.getDate() + 1);
                    openBookingForm('book', selectedDate as string, nextDay.toISOString().split('T')[0]);
                    setShowDateActions(false);
                  }}
                > <CalendarIcon /> Book </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    const nextDay = new Date(selectedDate as string);
                    nextDay.setDate(nextDay.getDate() + 1);
                    openBookingForm('block', selectedDate as string, nextDay.toISOString().split('T')[0]);
                    setShowDateActions(false);
                  }}
                > Block </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    const nextDay = new Date(selectedDate as string);
                    nextDay.setDate(nextDay.getDate() + 1);
                    openBookingForm('maintenance', selectedDate as string, nextDay.toISOString().split('T')[0]);
                    setShowDateActions(false);
                  }}
                > Maintenance </Button>
              </>
            )}
            {['blocked', 'maintenance'].includes(currentDateStatus) && (
              <Button onClick={markAvailableForSelectedDate}>Mark Available</Button>
            )}
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {showBookingForm && (
        <BookingForm
          room={room}
          mode={bookingMode}
          preSelectedDateRange={preSelectedDateRange}
          roomId={roomId}
          spreadsheetId={spreadsheetId}
          hotelId={hotelId}
          customerId={customerId}
          onClose={() => {
            setShowBookingForm(false);
            setPreSelectedDateRange(null);
          }}
          onSuccess={async () => {
            await fetchData();
            setShowBookingForm(false);
            setPreSelectedDateRange(null);
          }}
        />
      )}
    </>
  );
}
