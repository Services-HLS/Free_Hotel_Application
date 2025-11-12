// import { useMemo, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { getCurrentUser, getRooms, getBookings, getCustomers } from '@/lib/storage';
// import Layout from '@/components/Layout';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Bed, Calendar as CalendarIcon, Users, Wrench, TrendingUp, ArrowRight } from 'lucide-react';
// import { Calendar } from '@/components/ui/calendar';
// import { useIsMobile } from '@/hooks/use-mobile';

// const Dashboard = () => {
//   const navigate = useNavigate();
//   const isMobile = useIsMobile();
//   const currentUser = getCurrentUser();
//   const rooms = getRooms(currentUser?.id);
//   const bookings = getBookings(currentUser?.id);
//   const customers = getCustomers(currentUser?.id);
//   const [selectedDate, setSelectedDate] = useState<Date>(new Date());

//   const stats = useMemo(() => {
//     const totalRooms = rooms.length;
//     const availableRooms = rooms.filter(r => r.status === 'available').length;
//     const bookedRooms = rooms.filter(r => r.status === 'booked').length;
//     const maintenanceRooms = rooms.filter(r => r.status === 'maintenance').length;
//     const activeBookings = bookings.filter(b => b.status === 'confirmed').length;
//     const totalRevenue = bookings
//       .filter(b => b.status === 'confirmed' || b.status === 'completed')
//       .reduce((sum, b) => sum + b.totalAmount, 0);

//     return {
//       totalRooms,
//       availableRooms,
//       bookedRooms,
//       maintenanceRooms,
//       activeBookings,
//       totalRevenue,
//       totalCustomers: customers.length,
//     };
//   }, [rooms, bookings, customers]);

//   const recentBookings = useMemo(() => {
//     return bookings
//       .filter(b => b.status === 'confirmed')
//       .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
//       .slice(0, 5);
//   }, [bookings]);

//   const bookingsForSelectedDate = useMemo(() => {
//     const selectedDateStr = selectedDate.toISOString().split('T')[0];
//     return bookings.filter(booking => {
//       const checkIn = new Date(booking.checkInDate).toISOString().split('T')[0];
//       const checkOut = new Date(booking.checkOutDate).toISOString().split('T')[0];
//       return selectedDateStr >= checkIn && selectedDateStr <= checkOut;
//     });
//   }, [bookings, selectedDate]);

//   const statCards = [
//     {
//       title: 'Total Rooms',
//       value: stats.totalRooms,
//       icon: Bed,
//       color: 'bg-primary',
//       onClick: () => navigate('/rooms'),
//     },
//     {
//       title: 'Available',
//       value: stats.availableRooms,
//       icon: Bed,
//       color: 'bg-success',
//       onClick: () => navigate('/rooms'),
//     },
//     {
//       title: 'Booked',
//       value: stats.bookedRooms,
//       icon: CalendarIcon,
//       color: 'bg-info',
//       onClick: () => navigate('/bookings'),
//     },
//     {
//       title: 'Maintenance',
//       value: stats.maintenanceRooms,
//       icon: Wrench,
//       color: 'bg-warning',
//       onClick: () => navigate('/rooms'),
//     },
//     {
//       title: 'Total Revenue',
//       value: `₹${stats.totalRevenue.toLocaleString()}`,
//       icon: TrendingUp,
//       color: 'bg-accent',
//     },
//     {
//       title: 'Total Customers',
//       value: stats.totalCustomers,
//       icon: Users,
//       color: 'bg-primary',
//       onClick: () => navigate('/customers'),
//     },
//   ];

//   return (
//     <Layout>
//       <div className="space-y-4 md:space-y-6">
//         <div>
//           <h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>
//           <p className="text-muted-foreground mt-1 text-sm md:text-base">
//             Welcome back, {currentUser?.adminName}
//           </p>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
//           {statCards.map((stat, index) => {
//             const Icon = stat.icon;
//             return (
//               <Card
//                 key={index}
//                 className="cursor-pointer hover:shadow-lg transition-shadow"
//                 onClick={stat.onClick}
//               >
//                 <CardHeader className="flex flex-row items-center justify-between pb-2">
//                   <CardTitle className="text-sm font-medium text-muted-foreground">
//                     {stat.title}
//                   </CardTitle>
//                   <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
//                     <Icon className="w-5 h-5 text-white" />
//                   </div>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl md:text-3xl font-bold">{stat.value}</div>
//                 </CardContent>
//               </Card>
//             );
//           })}
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
//           <Card className="lg:col-span-1">
//             <CardHeader>
//               <CardTitle className="text-lg md:text-xl">Select Date</CardTitle>
//             </CardHeader>
//             <CardContent className="flex justify-center">
//               <Calendar
//                 mode="single"
//                 selected={selectedDate}
//                 onSelect={(date) => date && setSelectedDate(date)}
//                 className="rounded-md border pointer-events-auto"
//               />
//             </CardContent>
//           </Card>

//           <Card className="lg:col-span-2">
//             <CardHeader>
//               <CardTitle className="text-base md:text-xl">
//                 Bookings for {selectedDate.toLocaleDateString('en-US', { 
//                   weekday: isMobile ? 'short' : 'long', 
//                   year: 'numeric', 
//                   month: isMobile ? 'short' : 'long', 
//                   day: 'numeric' 
//                 })}
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               {bookingsForSelectedDate.length === 0 ? (
//                 <p className="text-muted-foreground text-center py-8 text-sm md:text-base">
//                   No bookings for this date
//                 </p>
//               ) : (
//                 <div className="space-y-3">
//                   {bookingsForSelectedDate.map((booking) => {
//                     const room = rooms.find(r => r.id === booking.roomId);
//                     return (
//                       <div
//                         key={booking.id}
//                         className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 md:p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors cursor-pointer gap-2"
//                         onClick={() => navigate('/bookings')}
//                       >
//                         <div className="flex-1">
//                           <p className="font-medium text-base md:text-lg">{booking.customerName}</p>
//                           <p className="text-sm text-muted-foreground">
//                             Room {room?.roomNumber} ({room?.roomType})
//                           </p>
//                           <p className="text-xs text-muted-foreground mt-1">
//                             Check-in: {new Date(booking.checkInDate).toLocaleDateString()} • 
//                             Check-out: {new Date(booking.checkOutDate).toLocaleDateString()}
//                           </p>
//                         </div>
//                         <div className="text-left sm:text-right">
//                           <p className="font-semibold text-base md:text-lg">₹{booking.totalAmount.toLocaleString()}</p>
//                           <p className="text-xs text-muted-foreground capitalize">{booking.status}</p>
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               )}
//             </CardContent>
//           </Card>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
//           <Card>
//             <CardHeader>
//               <div className="flex items-center justify-between">
//                 <CardTitle>Recent Bookings</CardTitle>
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                   onClick={() => navigate('/bookings')}
//                 >
//                   View All <ArrowRight className="ml-2 w-4 h-4" />
//                 </Button>
//               </div>
//             </CardHeader>
//             <CardContent>
//               {recentBookings.length === 0 ? (
//                 <p className="text-muted-foreground text-center py-8">
//                   No bookings yet
//                 </p>
//               ) : (
//                 <div className="space-y-3">
//                   {recentBookings.map((booking) => {
//                     const room = rooms.find(r => r.id === booking.roomId);
//                     return (
//                       <div
//                         key={booking.id}
//                         className="flex items-center justify-between p-3 rounded-lg bg-secondary"
//                       >
//                         <div className="flex-1">
//                           <p className="font-medium">{booking.customerName}</p>
//                           <p className="text-sm text-muted-foreground">
//                             Room {room?.roomNumber} • {new Date(booking.checkInDate).toLocaleDateString()}
//                           </p>
//                         </div>
//                         <div className="text-right">
//                           <p className="font-semibold">₹{booking.totalAmount.toLocaleString()}</p>
//                           <p className="text-xs text-muted-foreground">{booking.status}</p>
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               )}
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader>
//               <CardTitle>Quick Actions</CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-3">
//               <Button
//                 className="w-full justify-start"
//                 variant="outline"
//                 onClick={() => navigate('/rooms')}
//               >
//                 <Bed className="mr-3 w-5 h-5" />
//                 Manage Rooms
//               </Button>
//               <Button
//                 className="w-full justify-start"
//                 variant="outline"
//                 onClick={() => navigate('/bookings')}
//               >
//                 <CalendarIcon className="mr-3 w-5 h-5" />
//                 View Bookings
//               </Button>
//               <Button
//                 className="w-full justify-start"
//                 variant="outline"
//                 onClick={() => navigate('/customers')}
//               >
//                 <Users className="mr-3 w-5 h-5" />
//                 View Customers
//               </Button>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Dashboard;


// import { useMemo, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { getCurrentUser, getRooms, getBookings, getCustomers } from '@/lib/storage';
// import Layout from '@/components/Layout';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Bed, Calendar as CalendarIcon, Users, Wrench, TrendingUp, ArrowRight } from 'lucide-react';
// import { Calendar } from '@/components/ui/calendar';
// import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
// import { format } from 'date-fns';
// import { useIsMobile } from '@/hooks/use-mobile';

// const Dashboard = () => {
//   const navigate = useNavigate();
//   const isMobile = useIsMobile();
//   const currentUser = getCurrentUser();
//   const rooms = getRooms(currentUser?.id);
//   const bookings = getBookings(currentUser?.id);
//   const customers = getCustomers(currentUser?.id);
//   const [selectedDate, setSelectedDate] = useState<Date>(new Date());

//   const stats = useMemo(() => {
//     const totalRooms = rooms.length;
//     const availableRooms = rooms.filter(r => r.status === 'available').length;
//     const bookedRooms = rooms.filter(r => r.status === 'booked').length;
//     const maintenanceRooms = rooms.filter(r => r.status === 'maintenance').length;
//     const activeBookings = bookings.filter(b => b.status === 'confirmed').length;
//     const totalRevenue = bookings
//       .filter(b => b.status === 'confirmed' || b.status === 'completed')
//       .reduce((sum, b) => sum + b.totalAmount, 0);

//     return {
//       totalRooms,
//       availableRooms,
//       bookedRooms,
//       maintenanceRooms,
//       activeBookings,
//       totalRevenue,
//       totalCustomers: customers.length,
//     };
//   }, [rooms, bookings, customers]);

//   const recentBookings = useMemo(() => {
//     return bookings
//       .filter(b => b.status === 'confirmed')
//       .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
//       .slice(0, 5);
//   }, [bookings]);

//   const bookingsForSelectedDate = useMemo(() => {
//     const selectedDateStr = selectedDate.toISOString().split('T')[0];
//     return bookings.filter(booking => {
//       const checkIn = new Date(booking.checkInDate).toISOString().split('T')[0];
//       const checkOut = new Date(booking.checkOutDate).toISOString().split('T')[0];
//       return selectedDateStr >= checkIn && selectedDateStr <= checkOut;
//     });
//   }, [bookings, selectedDate]);

//   const statCards = [
//     {
//       title: 'Total Rooms',
//       value: stats.totalRooms,
//       icon: Bed,
//       color: 'bg-primary',
//       onClick: () => navigate('/rooms'),
//     },
//     {
//       title: 'Available',
//       value: stats.availableRooms,
//       icon: Bed,
//       color: 'bg-success',
//       onClick: () => navigate('/rooms'),
//     },
//     {
//       title: 'Booked',
//       value: stats.bookedRooms,
//       icon: CalendarIcon,
//       color: 'bg-info',
//       onClick: () => navigate('/bookings'),
//     },
//     {
//       title: 'Maintenance',
//       value: stats.maintenanceRooms,
//       icon: Wrench,
//       color: 'bg-warning',
//       onClick: () => navigate('/rooms'),
//     },
//     {
//       title: 'Total Revenue',
//       value: `₹${stats.totalRevenue.toLocaleString()}`,
//       icon: TrendingUp,
//       color: 'bg-accent',
//     },
//     {
//       title: 'Total Customers',
//       value: stats.totalCustomers,
//       icon: Users,
//       color: 'bg-primary',
//       onClick: () => navigate('/customers'),
//     },
//   ];

//   return (
//     <Layout>
//       <div className="space-y-4 md:space-y-6">
//         {/* Header + Date Filter */}
//         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
//           <div>
//             <h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>
//             <p className="text-muted-foreground mt-1 text-sm md:text-base">
//               Welcome back, {currentUser?.adminName}
//             </p>
//           </div>
//           <div>
//             <Popover>
//               <PopoverTrigger asChild>
//                 <Button variant="outline" className="w-full md:w-auto">
//                   <CalendarIcon className="mr-2 h-4 w-4" />
//                   {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
//                 </Button>
//               </PopoverTrigger>
//               <PopoverContent className="p-0" align="end">
//                 <Calendar
//                   mode="single"
//                   selected={selectedDate}
//                   onSelect={(date) => date && setSelectedDate(date)}
//                   className="rounded-md border"
//                 />
//               </PopoverContent>
//             </Popover>
//           </div>
//         </div>

//         {/* Stats */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
//           {statCards.map((stat, index) => {
//             const Icon = stat.icon;
//             return (
//               <Card
//                 key={index}
//                 className="cursor-pointer hover:shadow-lg transition-shadow"
//                 onClick={stat.onClick}
//               >
//                 <CardHeader className="flex flex-row items-center justify-between pb-2">
//                   <CardTitle className="text-sm font-medium text-muted-foreground">
//                     {stat.title}
//                   </CardTitle>
//                   <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
//                     <Icon className="w-5 h-5 text-white" />
//                   </div>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl md:text-3xl font-bold">{stat.value}</div>
//                 </CardContent>
//               </Card>
//             );
//           })}
//         </div>

//         {/* Bookings for Selected Date */}
//         <Card>
//           <CardHeader>
//             <CardTitle className="text-base md:text-xl">
//               Bookings for {selectedDate.toLocaleDateString('en-US', { 
//                 weekday: isMobile ? 'short' : 'long', 
//                 year: 'numeric', 
//                 month: isMobile ? 'short' : 'long', 
//                 day: 'numeric' 
//               })}
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             {bookingsForSelectedDate.length === 0 ? (
//               <p className="text-muted-foreground text-center py-8 text-sm md:text-base">
//                 No bookings for this date
//               </p>
//             ) : (
//               <div className="space-y-3">
//                 {bookingsForSelectedDate.map((booking) => {
//                   const room = rooms.find(r => r.id === booking.roomId);
//                   return (
//                     <div
//                       key={booking.id}
//                       className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 md:p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors cursor-pointer gap-2"
//                       onClick={() => navigate('/bookings')}
//                     >
//                       <div className="flex-1">
//                         <p className="font-medium text-base md:text-lg">{booking.customerName}</p>
//                         <p className="text-sm text-muted-foreground">
//                           Room {room?.roomNumber} ({room?.roomType})
//                         </p>
//                         <p className="text-xs text-muted-foreground mt-1">
//                           Check-in: {new Date(booking.checkInDate).toLocaleDateString()} • 
//                           Check-out: {new Date(booking.checkOutDate).toLocaleDateString()}
//                         </p>
//                       </div>
//                       <div className="text-left sm:text-right">
//                         <p className="font-semibold text-base md:text-lg">₹{booking.totalAmount.toLocaleString()}</p>
//                         <p className="text-xs text-muted-foreground capitalize">{booking.status}</p>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             )}
//           </CardContent>
//         </Card>

//         {/* Recent Bookings & Quick Actions */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
//           <Card>
//             <CardHeader>
//               <div className="flex items-center justify-between">
//                 <CardTitle>Recent Bookings</CardTitle>
//                 <Button
//                   variant="ghost"
//                   size="sm"
//                   onClick={() => navigate('/bookings')}
//                 >
//                   View All <ArrowRight className="ml-2 w-4 h-4" />
//                 </Button>
//               </div>
//             </CardHeader>
//             <CardContent>
//               {recentBookings.length === 0 ? (
//                 <p className="text-muted-foreground text-center py-8">
//                   No bookings yet
//                 </p>
//               ) : (
//                 <div className="space-y-3">
//                   {recentBookings.map((booking) => {
//                     const room = rooms.find(r => r.id === booking.roomId);
//                     return (
//                       <div
//                         key={booking.id}
//                         className="flex items-center justify-between p-3 rounded-lg bg-secondary"
//                       >
//                         <div className="flex-1">
//                           <p className="font-medium">{booking.customerName}</p>
//                           <p className="text-sm text-muted-foreground">
//                             Room {room?.roomNumber} • {new Date(booking.checkInDate).toLocaleDateString()}
//                           </p>
//                         </div>
//                         <div className="text-right">
//                           <p className="font-semibold">₹{booking.totalAmount.toLocaleString()}</p>
//                           <p className="text-xs text-muted-foreground">{booking.status}</p>
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               )}
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader>
//               <CardTitle>Quick Actions</CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-3">
//               <Button
//                 className="w-full justify-start"
//                 variant="outline"
//                 onClick={() => navigate('/rooms')}
//               >
//                 <Bed className="mr-3 w-5 h-5" />
//                 Manage Rooms
//               </Button>
//               <Button
//                 className="w-full justify-start"
//                 variant="outline"
//                 onClick={() => navigate('/bookings')}
//               >
//                 <CalendarIcon className="mr-3 w-5 h-5" />
//                 View Bookings
//               </Button>
//               <Button
//                 className="w-full justify-start"
//                 variant="outline"
//                 onClick={() => navigate('/customers')}
//               >
//                 <Users className="mr-3 w-5 h-5" />
//                 View Customers
//               </Button>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Dashboard;

// import { useMemo, useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Layout from '@/components/Layout';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Bed, Calendar as CalendarIcon, Users, Wrench, TrendingUp, ArrowRight } from 'lucide-react';
// import { Calendar } from '@/components/ui/calendar';
// import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
// import { format } from 'date-fns';
// import { useIsMobile } from '@/hooks/use-mobile';
// import { useToast } from '@/hooks/use-toast';

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbxj5RuhBKDMWAW0VeIf04ecW4pCaZomhHUtbDf4GZq5bIPaGBkggn1rn6nf8myo2QtZ/exec';

// // ---------------- Types ----------------
// type RawRoom = Record<string, any>;
// type RawBooking = Record<string, any>;
// type RawCustomer = Record<string, any>;

// interface Room {
//   roomId: string;
//   number: string | number;
//   type: string;
//   status: string;
// }

// interface Booking {
//   bookingId: string;
//   roomId: string;
//   customerId: string;
//   customerName: string;
//   fromDate: string;
//   toDate: string;
//   status: string;
//   total: number;
//   createdAt: string;
// }

// interface Customer {
//   customerId: string;
//   customerName: string;
// }

// // ------------- JSONP fetch util -------------
// function jsonpFetch<T>(src: string): Promise<T> {
//   return new Promise<T>((resolve, reject) => {
//     const callbackName = 'cb_' + String(Date.now()) + String(Math.floor(Math.random() * 10000));
//     (window as any)[callbackName] = (data: T) => {
//       resolve(data);
//       delete (window as any)[callbackName];
//       const script = document.getElementById(callbackName);
//       if (script && script.parentNode) script.parentNode.removeChild(script);
//     };
//     const script = document.createElement('script');
//     script.src = src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
//     script.id = callbackName;
//     script.onerror = () => {
//       reject(new Error('Failed to load script'));
//       delete (window as any)[callbackName];
//       if (script && script.parentNode) script.parentNode.removeChild(script);
//     };
//     document.body.appendChild(script);
//   });
// }

// // ---------------- Helper functions ----------------
// const parseAmount = (val: any): number => {
//   if (val === null || val === undefined) return 0;
//   if (typeof val === 'number' && !isNaN(val)) return val;
//   if (typeof val === 'string') {
//     const cleaned = val.replace(/[^\d.-]/g, '').trim();
//     const num = parseFloat(cleaned);
//     return isNaN(num) ? 0 : num;
//   }
//   return 0;
// };
// const formatISODate = (val: any): string => {
//   if (!val) return '';
//   try {
//     const date = new Date(val);
//     return !isNaN(date.getTime()) ? date.toISOString().split('T')[0] : val;
//   } catch {
//     return val;
//   }
// };

// // ------------------ Dashboard --------------------
// const Dashboard = () => {
//   const navigate = useNavigate();
//   const isMobile = useIsMobile();
//   const { toast } = useToast();

//   const [rooms, setRooms] = useState<Room[]>([]);
//   const [bookings, setBookings] = useState<Booking[]>([]);
//   const [customers, setCustomers] = useState<Customer[]>([]);
//   const [selectedDate, setSelectedDate] = useState<Date>(new Date());
//   const [currentUser, setCurrentUser] = useState<any>(null);
//   const [loading, setLoading] = useState(false);

//   // Setup user from localStorage once
//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
//     setCurrentUser(user);
//   }, []);

//   // Fetch from backend with strict typing
//   useEffect(() => {
//     if (!currentUser?.spreadsheetId) return;
//     setLoading(true);

//     const spreadsheetid = encodeURIComponent(currentUser.spreadsheetId);

//     Promise.all([
//       jsonpFetch<{ rooms: RawRoom[] }>(`${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${spreadsheetid}`),
//       jsonpFetch<{ bookings: RawBooking[] }>(`${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${spreadsheetid}`),
//       jsonpFetch<{ customers: RawCustomer[] }>(`${APPS_SCRIPT_URL}?action=getCustomers&spreadsheetid=${spreadsheetid}`)
//     ]).then(([r, b, c]) => {
//       // Rooms strict
//       const normRooms: Room[] = Array.isArray(r.rooms)
//         ? r.rooms.map((raw: RawRoom): Room => {
//             const rec = {} as RawRoom;
//             Object.keys(raw).forEach(k => rec[k.trim().toLowerCase()] = raw[k]);
//             return {
//               roomId: rec.roomid?.toString() || '',
//               number: rec.number ?? rec.roomnumber ?? '',
//               type: rec.type?.toString() || '',
//               status: (rec.status || '').toString().toLowerCase()
//             };
//           })
//         : [];
//       setRooms(normRooms);

//       // Bookings strict
//       const normBookings: Booking[] = Array.isArray(b.bookings)
//         ? b.bookings.map((raw: RawBooking): Booking => {
//             const rec = {} as RawBooking;
//             Object.keys(raw).forEach(k => rec[k.trim().toLowerCase()] = raw[k]);
//             return {
//               bookingId: rec.bookingid?.toString() || '',
//               roomId: rec.roomid?.toString() || '',
//               customerId: rec.customerid?.toString() || '',
//               customerName: rec.customername?.toString() || '',
//               fromDate: formatISODate(rec.fromdate ?? rec.checkindate),
//               toDate: formatISODate(rec.todate ?? rec.checkoutdate),
//               status: (rec.status || '').toString().toLowerCase(),
//               total: parseAmount(rec.total),
//               createdAt: formatISODate(rec.createdat ?? rec.created_at),
//             };
//           })
//         : [];
//       setBookings(normBookings);

//       // Customers strict
//       const normCustomers: Customer[] = Array.isArray(c.customers)
//         ? c.customers.map((raw: RawCustomer): Customer => {
//             const rec = {} as RawCustomer;
//             Object.keys(raw).forEach(k => rec[k.trim().toLowerCase()] = raw[k]);
//             return {
//               customerId: rec.customerid?.toString() || '',
//               customerName: (rec.name ?? rec.customername)?.toString() || ''
//             };
//           })
//         : [];
//       setCustomers(normCustomers);

//     }).catch((error) => {
//       toast({ title: "Error", description: "Failed to load data: " + error.message, variant: "destructive" });
//     }).finally(() => setLoading(false));
//   }, [currentUser, toast]);

//   // Stats calculations
//   const stats = useMemo(() => ({
//     totalRooms: rooms.length,
//     availableRooms: rooms.filter(r => r.status === 'available').length,
//     bookedRooms: rooms.filter(r => r.status === 'booked').length,
//     maintenanceRooms: rooms.filter(r => r.status === 'maintenance').length,
//     totalRevenue: bookings
//       .filter(b => ['confirmed', 'completed', 'booked'].includes(b.status))
//       .reduce((sum, b) => sum + Number(b.total || 0), 0),
//     totalCustomers: customers.length
//   }), [rooms, bookings, customers]);

//   const recentBookings = useMemo(
//     () => bookings.filter(b => ['confirmed', 'booked'].includes(b.status))
//       .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
//       .slice(0, 5),
//     [bookings]
//   );

//   const bookingsForSelectedDate = useMemo(() => {
//     const selectedDateStr = selectedDate.toISOString().split('T')[0];
//     return bookings.filter((booking) =>
//       selectedDateStr >= booking.fromDate && selectedDateStr <= booking.toDate
//     );
//   }, [bookings, selectedDate]);

//   const statCards = [
//     { title: 'Total Rooms', value: stats.totalRooms, icon: Bed, color: 'bg-primary', onClick: () => navigate('/rooms') },
//     { title: 'Available', value: stats.availableRooms, icon: Bed, color: 'bg-success', onClick: () => navigate('/rooms') },
//     { title: 'Booked', value: stats.bookedRooms, icon: CalendarIcon, color: 'bg-info', onClick: () => navigate('/bookings') },
//     { title: 'Maintenance', value: stats.maintenanceRooms, icon: Wrench, color: 'bg-warning', onClick: () => navigate('/rooms') },
//     { title: 'Total Revenue', value: `₹${stats.totalRevenue.toLocaleString()}`, icon: TrendingUp, color: 'bg-accent' },
//     { title: 'Total Customers', value: stats.totalCustomers, icon: Users, color: 'bg-primary', onClick: () => navigate('/customers') },
//   ];

//   return (
//     <Layout>
//       <div className="space-y-4 md:space-y-6">
//         {/* Header + Date Picker */}
//         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
//           <div>
//             <h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>
//             <p className="text-muted-foreground mt-1 text-sm md:text-base">
//               Welcome back, {currentUser?.adminName || 'User'}
//             </p>
//           </div>
//           <div>
//             <Popover>
//               <PopoverTrigger asChild>
//                 <Button variant="outline" className="w-full md:w-auto">
//                   <CalendarIcon className="mr-2 h-4 w-4" />
//                   {selectedDate ? format(selectedDate, 'PPP') : 'Pick a date'}
//                 </Button>
//               </PopoverTrigger>
//               <PopoverContent className="p-0" align="end">
//                 <Calendar
//                   mode="single"
//                   selected={selectedDate}
//                   onSelect={date => date && setSelectedDate(date)}
//                   className="rounded-md border"
//                 />
//               </PopoverContent>
//             </Popover>
//           </div>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
//           {statCards.map((stat, idx) => {
//             const Icon = stat.icon;
//             return (
//               <Card
//                 key={idx}
//                 className={`hover:shadow-lg transition-shadow ${stat.onClick ? 'cursor-pointer' : ''}`}
//                 onClick={stat.onClick}
//               >
//                 <CardHeader className="flex flex-row items-center justify-between pb-2">
//                   <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
//                   <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
//                     <Icon className="w-5 h-5 text-white" />
//                   </div>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-2xl md:text-3xl font-bold">{stat.value}</div>
//                 </CardContent>
//               </Card>
//             );
//           })}
//         </div>

//         {/* Bookings for selected date */}
//         <Card>
//           <CardHeader>
//             <CardTitle className="text-base md:text-xl">
//               Bookings for{' '}
//               {selectedDate.toLocaleDateString('en-US', {
//                 weekday: isMobile ? 'short' : 'long',
//                 year: 'numeric',
//                 month: isMobile ? 'short' : 'long',
//                 day: 'numeric',
//               })}
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             {bookingsForSelectedDate.length === 0 ? (
//               <p className="text-muted-foreground text-center py-8 text-sm md:text-base">No bookings for this date</p>
//             ) : (
//               <div className="space-y-3">
//                 {bookingsForSelectedDate.map((b) => {
//                   const room = rooms.find((r) => r.roomId === b.roomId);
//                   return (
//                     <div
//                       key={b.bookingId}
//                       className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 md:p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors cursor-pointer gap-2"
//                       onClick={() => navigate('/bookings')}
//                     >
//                       <div className="flex-1">
//                         <p className="font-medium text-base md:text-lg">{b.customerName}</p>
//                         <p className="text-sm text-muted-foreground">
//                           Room {room?.number} ({room?.type})
//                         </p>
//                         <p className="text-xs text-muted-foreground mt-1">
//                           Check-in: {new Date(b.fromDate).toLocaleDateString()} • Check-out:{' '}
//                           {new Date(b.toDate).toLocaleDateString()}
//                         </p>
//                       </div>
//                       <div className="text-left sm:text-right">
//                         <p className="font-semibold text-base md:text-lg">₹{Number(b.total).toLocaleString()}</p>
//                         <p className="text-xs text-muted-foreground capitalize">{b.status}</p>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             )}
//           </CardContent>
//         </Card>

//         {/* Recent Bookings & Quick Actions */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
//           <Card>
//             <CardHeader className="flex items-center justify-between">
//               <CardTitle>Recent Bookings</CardTitle>
//               <Button variant="ghost" size="sm" onClick={() => navigate('/bookings')}>
//                 View All <ArrowRight className="ml-2 w-4 h-4" />
//               </Button>
//             </CardHeader>
//             <CardContent>
//               {recentBookings.length === 0 ? (
//                 <p className="text-muted-foreground text-center py-8">No bookings yet</p>
//               ) : (
//                 <div className="space-y-3">
//                   {recentBookings.map((b) => {
//                     const room = rooms.find((r) => r.roomId === b.roomId);
//                     return (
//                       <div key={b.bookingId} className="flex items-center justify-between p-3 rounded-lg bg-secondary">
//                         <div className="flex-1">
//                           <p className="font-medium">{b.customerName}</p>
//                           <p className="text-sm text-muted-foreground">
//                             Room {room?.number} • {new Date(b.fromDate).toLocaleDateString()}
//                           </p>
//                         </div>
//                         <div className="text-right">
//                           <p className="font-semibold">₹{Number(b.total).toLocaleString()}</p>
//                           <p className="text-xs text-muted-foreground">{b.status}</p>
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>
//               )}
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader>
//               <CardTitle>Quick Actions</CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-3">
//               <Button className="w-full justify-start" variant="outline" onClick={() => navigate('/rooms')}>
//                 <Bed className="mr-3 w-5 h-5" /> Manage Rooms
//               </Button>
//               <Button className="w-full justify-start" variant="outline" onClick={() => navigate('/bookings')}>
//                 <CalendarIcon className="mr-3 w-5 h-5" /> View Bookings
//               </Button>
//               <Button className="w-full justify-start" variant="outline" onClick={() => navigate('/customers')}>
//                 <Users className="mr-3 w-5 h-5" /> View Customers
//               </Button>
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </Layout>
//   );
// };

// export default Dashboard;

import { useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bed, Calendar as CalendarIcon, Users, Wrench, TrendingUp, ArrowRight, RefreshCw } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { useIsMobile } from '@/hooks/use-mobile';
import { useToast } from '@/hooks/use-toast';

const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxj5RuhBKDMWAW0VeIf04ecW4pCaZomhHUtbDf4GZq5bIPaGBkggn1rn6nf8myo2QtZ/exec';

// ---------------- Types ----------------
type RawRoom = Record<string, any>;
type RawBooking = Record<string, any>;
type RawCustomer = Record<string, any>;

interface Room {
  roomId: string;
  number: string | number;
  type: string;
  status: string;
}

interface Booking {
  bookingId: string;
  roomId: string;
  customerId: string;
  customerName: string;
  fromDate: string;
  toDate: string;
  status: string;
  total: number;
  createdAt: string;
}

interface Customer {
  customerId: string;
  customerName: string;
}

// ------------- JSONP fetch util -------------
function jsonpFetch<T>(src: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const callbackName = 'cb_' + String(Date.now()) + String(Math.floor(Math.random() * 10000));
    (window as any)[callbackName] = (data: T) => {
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
      if (script && script.parentNode) script.parentNode.removeChild(script);
    };
    document.body.appendChild(script);
  });
}

// ---------------- Helper functions ----------------
const parseAmount = (val: any): number => {
  if (val === null || val === undefined) return 0;
  if (typeof val === 'number' && !isNaN(val)) return val;
  if (typeof val === 'string') {
    const cleaned = val.replace(/[^\d.-]/g, '').trim();
    const num = parseFloat(cleaned);
    return isNaN(num) ? 0 : num;
  }
  return 0;
};

const formatISODate = (val: any): string => {
  if (!val) return '';
  try {
    const date = new Date(val);
    return !isNaN(date.getTime()) ? date.toISOString().split('T')[0] : val;
  } catch {
    return val;
  }
};

// ------------------ Dashboard --------------------
const Dashboard = () => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const { toast } = useToast();

  const [rooms, setRooms] = useState<Room[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);

  // Setup user from localStorage once
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    setCurrentUser(user);
  }, []);

  // Fetch from backend with strict typing
  const fetchData = async () => {
    if (!currentUser?.spreadsheetId) return;
    
    setLoading(true);
    const spreadsheetid = encodeURIComponent(currentUser.spreadsheetId);

    try {
      const [r, b, c] = await Promise.all([
        jsonpFetch<{ rooms: RawRoom[] }>(`${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${spreadsheetid}`),
        jsonpFetch<{ bookings: RawBooking[] }>(`${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${spreadsheetid}`),
        jsonpFetch<{ customers: RawCustomer[] }>(`${APPS_SCRIPT_URL}?action=getCustomers&spreadsheetid=${spreadsheetid}`)
      ]);

      // Rooms strict
      const normRooms: Room[] = Array.isArray(r.rooms)
        ? r.rooms.map((raw: RawRoom): Room => {
            const rec = {} as RawRoom;
            Object.keys(raw).forEach(k => rec[k.trim().toLowerCase()] = raw[k]);
            return {
              roomId: rec.roomid?.toString() || '',
              number: rec.number ?? rec.roomnumber ?? '',
              type: rec.type?.toString() || '',
              status: (rec.status || '').toString().toLowerCase()
            };
          })
        : [];
      setRooms(normRooms);

      // Bookings strict
      const normBookings: Booking[] = Array.isArray(b.bookings)
        ? b.bookings.map((raw: RawBooking): Booking => {
            const rec = {} as RawBooking;
            Object.keys(raw).forEach(k => rec[k.trim().toLowerCase()] = raw[k]);
            return {
              bookingId: rec.bookingid?.toString() || '',
              roomId: rec.roomid?.toString() || '',
              customerId: rec.customerid?.toString() || '',
              customerName: rec.customername?.toString() || '',
              fromDate: formatISODate(rec.fromdate ?? rec.checkindate),
              toDate: formatISODate(rec.todate ?? rec.checkoutdate),
              status: (rec.status || '').toString().toLowerCase(),
              total: parseAmount(rec.total),
              createdAt: formatISODate(rec.createdat ?? rec.created_at),
            };
          })
        : [];
      setBookings(normBookings);

      // Customers strict
      const normCustomers: Customer[] = Array.isArray(c.customers)
        ? c.customers.map((raw: RawCustomer): Customer => {
            const rec = {} as RawCustomer;
            Object.keys(raw).forEach(k => rec[k.trim().toLowerCase()] = raw[k]);
            return {
              customerId: rec.customerid?.toString() || '',
              customerName: (rec.name ?? rec.customername)?.toString() || ''
            };
          })
        : [];
      setCustomers(normCustomers);

    } catch (error: any) {
      toast({ 
        title: "Error", 
        description: "Failed to load data: " + error.message, 
        variant: "destructive" 
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentUser, toast]);

  // Manual sync function
  const syncRoomStatuses = async () => {
    if (!currentUser?.spreadsheetId) return;
    
    try {
      setSyncing(true);
      await jsonpFetch(`${APPS_SCRIPT_URL}?action=syncroomstatuses&spreadsheetid=${encodeURIComponent(currentUser.spreadsheetId)}`);
      
      // Refetch data after sync
      await fetchData();
      
      toast({ 
        title: "Success", 
        description: "Room statuses synced successfully" 
      });
    } catch (error: any) {
      toast({ 
        title: "Error", 
        description: "Failed to sync room statuses: " + error.message, 
        variant: "destructive" 
      });
    } finally {
      setSyncing(false);
    }
  };

  // Debug logging
  useEffect(() => {
    if (rooms.length > 0) {
      console.log('Room statuses:', rooms.map(r => ({ 
        roomId: r.roomId, 
        number: r.number, 
        status: r.status 
      })));
    }
  }, [rooms]);

  useEffect(() => {
    if (bookings.length > 0) {
      console.log('Booking statuses:', bookings.map(b => ({
        bookingId: b.bookingId,
        customerName: b.customerName,
        status: b.status,
        total: b.total
      })));
    }
  }, [bookings]);

  // Stats calculations - UPDATED to use selected date
  const stats = useMemo(() => {
    const selectedDateStr = selectedDate.toISOString().split('T')[0];
    
    // Get active bookings for the SELECTED DATE (not today)
    const activeBookingsForSelectedDate = bookings.filter(b => {
      const isActive = selectedDateStr >= b.fromDate && selectedDateStr <= b.toDate;
      const isBookedStatus = ['booked', 'confirmed', 'checked-in'].includes(b.status);
      return isActive && isBookedStatus;
    });

    // Get unique room IDs from active bookings for selected date
    const bookedRoomIdsForSelectedDate = [...new Set(activeBookingsForSelectedDate.map(b => b.roomId))];
    
    // Calculate maintenance rooms for selected date
    const maintenanceBookingsForSelectedDate = bookings.filter(b => {
      const isActive = selectedDateStr >= b.fromDate && selectedDateStr <= b.toDate;
      return isActive && b.status === 'blocked';
    });
    const maintenanceRoomIdsForSelectedDate = [...new Set(maintenanceBookingsForSelectedDate.map(b => b.roomId))];
    
    // Calculate available rooms for selected date
    const availableRoomsForSelectedDate = rooms.length - bookedRoomIdsForSelectedDate.length - maintenanceRoomIdsForSelectedDate.length;

    // Calculate revenue for selected date (only from bookings active on that date)
    const revenueForSelectedDate = activeBookingsForSelectedDate.reduce((sum, b) => sum + Number(b.total || 0), 0);

    return {
      totalRooms: rooms.length,
      availableRooms: Math.max(0, availableRoomsForSelectedDate),
      bookedRooms: bookedRoomIdsForSelectedDate.length,
      maintenanceRooms: maintenanceRoomIdsForSelectedDate.length,
      totalRevenue: revenueForSelectedDate,
      totalCustomers: customers.length // This stays as total customers
    };
  }, [rooms, bookings, customers, selectedDate]); // Added selectedDate dependency

  const recentBookings = useMemo(
    () => bookings.filter(b => ['confirmed', 'booked', 'checked-in'].includes(b.status))
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5),
    [bookings]
  );

  const bookingsForSelectedDate = useMemo(() => {
    const selectedDateStr = selectedDate.toISOString().split('T')[0];
    
    console.log('Filtering bookings for date:', selectedDateStr);
    
    const filteredBookings = bookings.filter((booking) => {
      // Skip if dates are invalid
      if (!booking.fromDate || !booking.toDate) return false;
      
      const fromDate = new Date(booking.fromDate);
      const toDate = new Date(booking.toDate);
      const selected = new Date(selectedDateStr);
      
      // Reset times to avoid timezone issues
      fromDate.setHours(0, 0, 0, 0);
      toDate.setHours(0, 0, 0, 0);
      selected.setHours(0, 0, 0, 0);
      
      // Check if selected date is within booking range
      const isInRange = selected >= fromDate && selected <= toDate;
      const isValidStatus = ['booked', 'confirmed', 'checked-in'].includes(booking.status);
      
      if (isInRange && isValidStatus) {
        console.log('MATCH - Booking:', {
          customer: booking.customerName,
          from: booking.fromDate,
          to: booking.toDate,
          selected: selectedDateStr
        });
      }
      
      return isInRange && isValidStatus;
    });
    
    console.log('Final filtered count:', filteredBookings.length);
    return filteredBookings;
  }, [bookings, selectedDate]);

  const statCards = [
    { 
      title: 'Total Rooms', 
      value: stats.totalRooms, 
      icon: Bed, 
      color: 'bg-primary', 
      onClick: () => navigate('/rooms'),
      description: 'All rooms'
    },
    { 
      title: 'Available', 
      value: stats.availableRooms, 
      icon: Bed, 
      color: 'bg-success', 
      onClick: () => navigate('/rooms'),
      description: `on ${format(selectedDate, 'MMM dd')}`
    },
    { 
      title: 'Booked', 
      value: stats.bookedRooms, 
      icon: CalendarIcon, 
      color: 'bg-info', 
      onClick: () => navigate('/bookings'),
      description: `on ${format(selectedDate, 'MMM dd')}`
    },
    { 
      title: 'Maintenance', 
      value: stats.maintenanceRooms, 
      icon: Wrench, 
      color: 'bg-warning', 
      onClick: () => navigate('/rooms'),
      description: `on ${format(selectedDate, 'MMM dd')}`
    },
    { 
      title: 'Daily Revenue', 
      value: `₹${stats.totalRevenue.toLocaleString()}`, 
      icon: TrendingUp, 
      color: 'bg-accent',
      description: `on ${format(selectedDate, 'MMM dd')}`
    },
    { 
      title: 'Total Customers', 
      value: stats.totalCustomers, 
      icon: Users, 
      color: 'bg-primary', 
      onClick: () => navigate('/customers'),
      description: 'All time'
    },
  ];

  useEffect(() => {
    if (bookingsForSelectedDate.length > 0) {
      console.log('Selected Date:', selectedDate.toISOString().split('T')[0]);
      console.log('Bookings for selected date:', bookingsForSelectedDate.map(b => ({
        bookingId: b.bookingId,
        customerName: b.customerName,
        fromDate: b.fromDate,
        toDate: b.toDate,
        status: b.status
      })));
    }
  }, [bookingsForSelectedDate, selectedDate]);

  return (
    <Layout>
      <div className="space-y-4 md:space-y-6">
        {/* Header + Date Picker */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground mt-1 text-sm md:text-base">
              Welcome back, {currentUser?.adminName || 'User'}
            </p>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={syncRoomStatuses}
              disabled={syncing}
              className="flex items-center gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${syncing ? 'animate-spin' : ''}`} />
              {syncing ? 'Syncing...' : 'Sync Status'}
            </Button>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="w-full md:w-auto">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {selectedDate ? format(selectedDate, 'PPP') : 'Pick a date'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="p-0" align="end">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={date => date && setSelectedDate(date)}
                  className="rounded-md border"
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {statCards.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Card
                key={idx}
                className={`hover:shadow-lg transition-shadow ${stat.onClick ? 'cursor-pointer' : ''}`}
                onClick={stat.onClick}
              >
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                  <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl md:text-3xl font-bold">{stat.value}</div>
                  {stat.description && (
                    <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bookings for selected date */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base md:text-xl">
              Bookings for{' '}
              {selectedDate.toLocaleDateString('en-US', {
                weekday: isMobile ? 'short' : 'long',
                year: 'numeric',
                month: isMobile ? 'short' : 'long',
                day: 'numeric',
              })}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {bookingsForSelectedDate.length === 0 ? (
              <p className="text-muted-foreground text-center py-8 text-sm md:text-base">No bookings for this date</p>
            ) : (
              <div className="space-y-3">
                {bookingsForSelectedDate.map((b) => {
                  const room = rooms.find((r) => r.roomId === b.roomId);
                  return (
                    <div
                      key={b.bookingId}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 md:p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors cursor-pointer gap-2"
                      onClick={() => navigate('/bookings')}
                    >
                      <div className="flex-1">
                        <p className="font-medium text-base md:text-lg">{b.customerName}</p>
                        <p className="text-sm text-muted-foreground">
                          Room {room?.number} ({room?.type})
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Check-in: {new Date(b.fromDate).toLocaleDateString()} • Check-out:{' '}
                          {new Date(b.toDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="font-semibold text-base md:text-lg">₹{Number(b.total).toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground capitalize">{b.status}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Bookings & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          <Card>
            <CardHeader className="flex items-center justify-between">
              <CardTitle>Recent Bookings</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => navigate('/bookings')}>
                View All <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent>
              {recentBookings.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No bookings yet</p>
              ) : (
                <div className="space-y-3">
                  {recentBookings.map((b) => {
                    const room = rooms.find((r) => r.roomId === b.roomId);
                    return (
                      <div key={b.bookingId} className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                        <div className="flex-1">
                          <p className="font-medium">{b.customerName}</p>
                          <p className="text-sm text-muted-foreground">
                            Room {room?.number} • {new Date(b.fromDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">₹{Number(b.total).toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground capitalize">{b.status}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" variant="outline" onClick={() => navigate('/rooms')}>
                <Bed className="mr-3 w-5 h-5" /> Manage Rooms
              </Button>
              <Button className="w-full justify-start" variant="outline" onClick={() => navigate('/bookings')}>
                <CalendarIcon className="mr-3 w-5 h-5" /> View Bookings
              </Button>
              <Button className="w-full justify-start" variant="outline" onClick={() => navigate('/customers')}>
                <Users className="mr-3 w-5 h-5" /> View Customers
              </Button>
              <Button 
                className="w-full justify-start" 
                variant="outline" 
                onClick={syncRoomStatuses}
                disabled={syncing}
              >
                <RefreshCw className={`mr-3 w-5 h-5 ${syncing ? 'animate-spin' : ''}`} />
                {syncing ? 'Syncing...' : 'Sync Room Status'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
