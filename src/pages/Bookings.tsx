// import { useState, useMemo } from 'react';
// import { getCurrentUser, getBookings, getRooms, cancelBooking } from '@/lib/storage';
// import Layout from '@/components/Layout';
// import { DataGrid, GridColDef } from '@mui/x-data-grid';
// import { Card, CardContent, CardHeader } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { Search, FileText, X } from 'lucide-react';
// import InvoiceModal from '@/components/InvoiceModal';
// import { useToast } from '@/hooks/use-toast';
// import { useIsMobile } from '@/hooks/use-mobile';

// const Bookings = () => {
//   const { toast } = useToast();
//   const isMobile = useIsMobile();
//   const currentUser = getCurrentUser();
//   const bookings = getBookings(currentUser?.id);
//   const rooms = getRooms(currentUser?.id);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);

//   const filteredBookings = useMemo(() => {
//     return bookings.filter(booking =>
//       booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       booking.customerPhone.includes(searchTerm) ||
//       rooms.find(r => r.id === booking.roomId)?.roomNumber.includes(searchTerm)
//     );
//   }, [bookings, searchTerm, rooms]);

//   const getStatusBadge = (status: string) => {
//     const variants: Record<string, { variant: 'default' | 'secondary' | 'destructive' | 'outline', label: string }> = {
//       confirmed: { variant: 'default', label: 'Confirmed' },
//       completed: { variant: 'secondary', label: 'Completed' },
//       cancelled: { variant: 'destructive', label: 'Cancelled' },
//     };
//     const config = variants[status] || variants.confirmed;
//     return <Badge variant={config.variant}>{config.label}</Badge>;
//   };

//   const handleCancelBooking = (bookingId: string) => {
//     if (confirm('Are you sure you want to cancel this booking?')) {
//       cancelBooking(bookingId);
//       toast({
//         title: 'Booking Cancelled',
//         description: 'The booking has been cancelled successfully.',
//       });
//     }
//   };

//   const columns: GridColDef[] = [
//     {
//       field: 'customerName',
//       headerName: 'Customer',
//       width: 180,
//     },
//     {
//       field: 'customerPhone',
//       headerName: 'Phone',
//       width: 150,
//     },
//     {
//       field: 'roomNumber',
//       headerName: 'Room',
//       width: 100,
//       renderCell: (params) => {
//         const room = rooms.find(r => r.id === params.row.roomId);
//         return room?.roomNumber || '-';
//       },
//     },
//     {
//       field: 'checkInDate',
//       headerName: 'Check-In',
//       width: 120,
//       renderCell: (params) => new Date(params.value).toLocaleDateString(),
//     },
//     {
//       field: 'checkOutDate',
//       headerName: 'Check-Out',
//       width: 120,
//       renderCell: (params) => new Date(params.value).toLocaleDateString(),
//     },
//     {
//       field: 'totalAmount',
//       headerName: 'Total Amount',
//       width: 150,
//       renderCell: (params) => `₹${params.value.toLocaleString()}`,
//     },
//     {
//       field: 'status',
//       headerName: 'Status',
//       width: 130,
//       renderCell: (params) => getStatusBadge(params.value),
//     },
//     {
//       field: 'actions',
//       headerName: 'Actions',
//       width: 180,
//       sortable: false,
//       renderCell: (params) => (
//         <div className="flex gap-2">
//           <Button
//             size="sm"
//             variant="outline"
//             onClick={() => setSelectedBookingId(params.row.id)}
//           >
//             <FileText className="w-3 h-3 mr-1" />
//             Invoice
//           </Button>
//           {params.row.status === 'confirmed' && (
//             <Button
//               size="sm"
//               variant="destructive"
//               onClick={() => handleCancelBooking(params.row.id)}
//             >
//               <X className="w-3 h-3" />
//             </Button>
//           )}
//         </div>
//       ),
//     },
//   ];

//   return (
//     <Layout>
//       <div className="space-y-4 md:space-y-6">
//         <div>
//           <h1 className="text-2xl md:text-3xl font-bold">Bookings Management</h1>
//           <p className="text-muted-foreground mt-1 text-sm md:text-base">
//             View and manage all room bookings
//           </p>
//         </div>

//         <Card>
//           <CardHeader>
//             <div className="flex items-center gap-4">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
//                 <Input
//                   placeholder={isMobile ? "Search bookings..." : "Search by customer name, phone, or room..."}
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="pl-10"
//                 />
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent className="px-0 md:px-6">
//             <div className="w-full overflow-auto" style={{ height: isMobile ? 400 : 600 }}>
//               <DataGrid
//                 rows={filteredBookings}
//                 columns={columns}
//                 initialState={{
//                   pagination: {
//                     paginationModel: { page: 0, pageSize: isMobile ? 5 : 10 },
//                   },
//                 }}
//                 pageSizeOptions={isMobile ? [5, 10] : [5, 10, 25]}
//                 disableRowSelectionOnClick
//                 sx={{
//                   border: 'none',
//                   '& .MuiDataGrid-cell': {
//                     borderColor: 'hsl(var(--border))',
//                   },
//                   '& .MuiDataGrid-columnHeaders': {
//                     borderColor: 'hsl(var(--border))',
//                     backgroundColor: 'hsl(var(--muted))',
//                   },
//                   '& .MuiDataGrid-footerContainer': {
//                     borderColor: 'hsl(var(--border))',
//                   },
//                 }}
//               />
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       {selectedBookingId && (
//         <InvoiceModal
//           bookingId={selectedBookingId}
//           onClose={() => setSelectedBookingId(null)}
//         />
//       )}
//     </Layout>
//   );
// };

// export default Bookings;





// import { useState, useEffect, useMemo } from 'react';
// import Layout from '@/components/Layout';
// import { DataGrid, GridColDef } from '@mui/x-data-grid';
// import { Card, CardContent, CardHeader } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { Search, FileText, X } from 'lucide-react';
// import InvoiceModal from '@/components/InvoiceModal';
// import { useToast } from '@/hooks/use-toast';
// import { useIsMobile } from '@/hooks/use-mobile';

// const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwCJDMGVSeWHeMWGSRZ9rLWdp0oNXMxqH5kKuNQS2QS67modyFh9sowm6naNhywdIY/exec';

// interface Booking {
//   id: string;
//   roomId: string;
//   customerName: string;
//   customerPhone: string;
//   checkInDate: string;
//   checkOutDate: string;
//   totalAmount: number;
//   status: string;
// }

// interface Room {
//   id: string;
//   roomNumber: string;
// }

// const Bookings = () => {
//   const { toast } = useToast();
//   const isMobile = useIsMobile();

//   const [currentUser, setCurrentUser] = useState<any>(null);
//   const [bookings, setBookings] = useState<Booking[]>([]);
//   const [rooms, setRooms] = useState<Room[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);

//   // JSONP Loader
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

//   useEffect(() => {
//     (async () => {
//       try {
//         const userData = await loadScript(`${APPS_SCRIPT_URL}?action=getCurrentUser`);
//         setCurrentUser(userData.user);

//         if (userData.user?.id) {
//           const roomsData = await loadScript(`${APPS_SCRIPT_URL}?action=getRooms&userId=${userData.user.id}`);
//           setRooms(roomsData.rooms || []);

//           const bookingsData = await loadScript(`${APPS_SCRIPT_URL}?action=getBookings&userId=${userData.user.id}`);
//           setBookings(bookingsData.bookings || []);
//         }
//       } catch (err) {
//         toast({ title: 'Error', description: 'Failed to load data', variant: 'destructive' });
//       }
//     })();
//   }, [toast]);

//   const filteredBookings = useMemo(() => {
//     return bookings.filter(booking =>
//       booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       booking.customerPhone.includes(searchTerm) ||
//       rooms.find(r => r.id === booking.roomId)?.roomNumber.includes(searchTerm)
//     );
//   }, [bookings, searchTerm, rooms]);

//   const getStatusBadge = (status: string) => {
//     const variants: Record<string, { variant: 'default' | 'secondary' | 'destructive' | 'outline', label: string }> = {
//       confirmed: { variant: 'default', label: 'Confirmed' },
//       completed: { variant: 'secondary', label: 'Completed' },
//       cancelled: { variant: 'destructive', label: 'Cancelled' },
//     };
//     const config = variants[status] || variants.confirmed;
//     return <Badge variant={config.variant}>{config.label}</Badge>;
//   };

//   const handleCancelBooking = async (bookingId: string) => {
//     if (!confirm('Are you sure you want to cancel this booking?')) return;
//     try {
//       await loadScript(`${APPS_SCRIPT_URL}?action=cancelBooking&bookingId=${bookingId}`);
//       setBookings(prev => prev.map(b => (b.id === bookingId ? { ...b, status: 'cancelled' } : b)));
//       toast({ title: 'Booking Cancelled', description: 'The booking has been cancelled successfully.' });
//     } catch {
//       toast({ title: 'Error', description: 'Failed to cancel booking.', variant: 'destructive' });
//     }
//   };

//   const columns: GridColDef[] = [
//     { field: 'customerName', headerName: 'Customer', width: 180 },
//     { field: 'customerPhone', headerName: 'Phone', width: 150 },
//     {
//       field: 'roomNumber',
//       headerName: 'Room',
//       width: 100,
//       renderCell: params => rooms.find(r => r.id === params.row.roomId)?.roomNumber || '-',
//     },
//     {
//       field: 'checkInDate',
//       headerName: 'Check-In',
//       width: 120,
//       renderCell: params => new Date(params.value).toLocaleDateString(),
//     },
//     {
//       field: 'checkOutDate',
//       headerName: 'Check-Out',
//       width: 120,
//       renderCell: params => new Date(params.value).toLocaleDateString(),
//     },
//     {
//       field: 'totalAmount',
//       headerName: 'Total Amount',
//       width: 150,
//       renderCell: params => `₹${params.value.toLocaleString()}`,
//     },
//     {
//       field: 'status',
//       headerName: 'Status',
//       width: 130,
//       renderCell: params => getStatusBadge(params.value),
//     },
//     {
//       field: 'actions',
//       headerName: 'Actions',
//       width: 180,
//       sortable: false,
//       renderCell: params => (
//         <div className="flex gap-2">
//           <Button size="sm" variant="outline" onClick={() => setSelectedBookingId(params.row.id)}>
//             <FileText className="w-3 h-3 mr-1" />
//             Invoice
//           </Button>
//           {params.row.status === 'confirmed' && (
//             <Button size="sm" variant="destructive" onClick={() => handleCancelBooking(params.row.id)}>
//               <X className="w-3 h-3" />
//             </Button>
//           )}
//         </div>
//       ),
//     },
//   ];

//   return (
//     <Layout>
//       <div className="space-y-4 md:space-y-6">
//         <div>
//           <h1 className="text-2xl md:text-3xl font-bold">Bookings Management</h1>
//           <p className="text-muted-foreground mt-1 text-sm md:text-base">View and manage all room bookings</p>
//         </div>

//         <Card>
//           <CardHeader>
//             <div className="flex items-center gap-4">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
//                 <Input
//                   placeholder={isMobile ? "Search bookings..." : "Search by customer, phone, or room..."}
//                   value={searchTerm}
//                   onChange={e => setSearchTerm(e.target.value)}
//                   className="pl-10"
//                 />
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent className="px-0 md:px-6">
//             <div className="w-full overflow-auto" style={{ height: isMobile ? 400 : 600 }}>
//               <DataGrid
//                 rows={filteredBookings}
//                 columns={columns}
//                 getRowId={row => row.id}
//                 initialState={{ pagination: { paginationModel: { page: 0, pageSize: isMobile ? 5 : 10 } } }}
//                 pageSizeOptions={isMobile ? [5, 10] : [5, 10, 25]}
//                 disableRowSelectionOnClick
//               />
//             </div>
//           </CardContent>
//         </Card>

//         {selectedBookingId && (
//           <InvoiceModal bookingId={selectedBookingId} onClose={() => setSelectedBookingId(null)} />
//         )}
//       </div>
//     </Layout>
//   );
// };

// export default Bookings;


// import { useState, useEffect, useMemo } from 'react';
// import Layout from '@/components/Layout';
// import { DataGrid, GridColDef } from '@mui/x-data-grid';
// import { Card, CardContent, CardHeader } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { Search, FileText, X } from 'lucide-react';
// import InvoiceModal from '@/components/InvoiceModal';
// import { useToast } from '@/hooks/use-toast';
// import { useIsMobile } from '@/hooks/use-mobile';

// const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz1Zah1k7j4KaCMpBOucxofTIFkuyrWQfZBk4NXI0ujxIEPqwstdL3Vh5ejFQm_Mozb/exec';

// interface Booking {
//   id: string;
//   roomId: string;
//   customerName: string;
//   customerPhone: string;
//   checkInDate: string;
//   checkOutDate: string;
//   totalAmount: number;
//   status: string;
// }

// interface Room {
//   id: string;
//   roomNumber: string;
// }

// const Bookings = () => {
//   const { toast } = useToast();
//   const isMobile = useIsMobile();

//   const [currentUser, setCurrentUser] = useState<any>(null);
//   const [bookings, setBookings] = useState<Booking[]>([]);
//   const [rooms, setRooms] = useState<Room[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);

//   // JSONP Loader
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

//   useEffect(() => {
//     (async () => {
//       try {
//         const userData = await loadScript(`${APPS_SCRIPT_URL}?action=getCurrentUser`);
//         setCurrentUser(userData.user);

//         if (userData.user?.id) {
//           const roomsData = await loadScript(`${APPS_SCRIPT_URL}?action=getRooms&userId=${userData.user.id}`);
//           setRooms(roomsData.rooms || []);

//           const bookingsData = await loadScript(`${APPS_SCRIPT_URL}?action=getBookings&userId=${userData.user.id}`);
//           setBookings(bookingsData.bookings || []);
//         }
//       } catch {
//         toast({ title: 'Error', description: 'Failed to load data', variant: 'destructive' });
//       }
//     })();
//   }, [toast]);

//   const filteredBookings = useMemo(() => {
//     return bookings.filter(booking =>
//       booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       booking.customerPhone.includes(searchTerm) ||
//       rooms.find(r => r.id === booking.roomId)?.roomNumber.includes(searchTerm)
//     );
//   }, [bookings, searchTerm, rooms]);

//   const getStatusBadge = (status: string) => {
//     const variants: Record<string, { variant: 'default' | 'secondary' | 'destructive' | 'outline'; label: string }> = {
//       confirmed: { variant: 'default', label: 'Confirmed' },
//       completed: { variant: 'secondary', label: 'Completed' },
//       cancelled: { variant: 'destructive', label: 'Cancelled' },
//     };
//     const config = variants[status] || variants.confirmed;
//     return <Badge variant={config.variant}>{config.label}</Badge>;
//   };

//   const handleCancelBooking = async (bookingId: string) => {
//     if (!confirm('Are you sure you want to cancel this booking?')) return;
//     try {
//       await loadScript(`${APPS_SCRIPT_URL}?action=cancelBooking&bookingId=${bookingId}`);
//       setBookings(prev => prev.map(b => (b.id === bookingId ? { ...b, status: 'cancelled' } : b)));
//       toast({ title: 'Booking Cancelled', description: 'The booking has been cancelled successfully.' });
//     } catch {
//       toast({ title: 'Error', description: 'Failed to cancel booking.', variant: 'destructive' });
//     }
//   };

//   const columns: GridColDef[] = [
//     { field: 'customerName', headerName: 'Customer', width: 180 },
//     { field: 'customerPhone', headerName: 'Phone', width: 150 },
//     {
//       field: 'roomNumber',
//       headerName: 'Room',
//       width: 100,
//       renderCell: params => rooms.find(r => r.id === params.row.roomId)?.roomNumber || '-',
//     },
//     {
//       field: 'checkInDate',
//       headerName: 'Check-In',
//       width: 120,
//       renderCell: params => new Date(params.value).toLocaleDateString(),
//     },
//     {
//       field: 'checkOutDate',
//       headerName: 'Check-Out',
//       width: 120,
//       renderCell: params => new Date(params.value).toLocaleDateString(),
//     },
//     {
//       field: 'totalAmount',
//       headerName: 'Total Amount',
//       width: 150,
//       renderCell: params => `₹${params.value.toLocaleString()}`,
//     },
//     {
//       field: 'status',
//       headerName: 'Status',
//       width: 130,
//       renderCell: params => getStatusBadge(params.value),
//     },
//     {
//       field: 'actions',
//       headerName: 'Actions',
//       width: 180,
//       sortable: false,
//       renderCell: params => (
//         <div className="flex gap-2">
//           <Button size="sm" variant="outline" onClick={() => setSelectedBookingId(params.row.id)}>
//             <FileText className="w-3 h-3 mr-1" />
//             Invoice
//           </Button>
//           {params.row.status === 'confirmed' && (
//             <Button size="sm" variant="destructive" onClick={() => handleCancelBooking(params.row.id)}>
//               <X className="w-3 h-3" />
//             </Button>
//           )}
//         </div>
//       ),
//     },
//   ];

//   return (
//     <Layout>
//       <div className="space-y-4 md:space-y-6">
//         <div>
//           <h1 className="text-2xl md:text-3xl font-bold">Bookings Management</h1>
//           <p className="text-muted-foreground mt-1 text-sm md:text-base">View and manage all room bookings</p>
//         </div>

//         <Card>
//           <CardHeader>
//             <div className="flex items-center gap-4">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
//                 <Input
//                   placeholder={isMobile ? "Search bookings..." : "Search by customer, phone, or room..."}
//                   value={searchTerm}
//                   onChange={e => setSearchTerm(e.target.value)}
//                   className="pl-10"
//                 />
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent className="px-0 md:px-6">
//             <div className="w-full overflow-auto" style={{ height: isMobile ? 400 : 600 }}>
//               <DataGrid
//                 rows={filteredBookings}
//                 columns={columns}
//                 getRowId={row => row.id}
//                 initialState={{ pagination: { paginationModel: { page: 0, pageSize: isMobile ? 5 : 10 } } }}
//                 pageSizeOptions={isMobile ? [5, 10] : [5, 10, 25]}
//                 disableRowSelectionOnClick
//               />
//             </div>
//           </CardContent>
//         </Card>

//         {selectedBookingId && (
//           <InvoiceModal bookingId={selectedBookingId} onClose={() => setSelectedBookingId(null)} />
//         )}
//       </div>
//     </Layout>
//   );
// };

// export default Bookings;






// import { useState, useEffect, useMemo } from 'react';
// import Layout from '@/components/Layout';
// import { DataGrid, GridColDef, GridRenderCellParams, GridCellParams } from '@mui/x-data-grid';
// import { Card, CardContent, CardHeader } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { Search, FileText, X } from 'lucide-react';
// import InvoiceModal from '@/components/InvoiceModal';
// import { useToast } from '@/hooks/use-toast';
// import { useIsMobile } from '@/hooks/use-mobile';

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbw69iuE6XxDqibW7rqg-FyYPiiTWAgP3Y_1LaGdn6IUVo7viME52g6VYgGggy3QJYJI/exec';

// interface Booking {
//   bookingId: string;
//   roomId: string;
//   customerId: string;
//   name: string;
//   phone: string;
//   number: string;
//   fromDate: string;
//   toDate: string;
//   status: string;
//   amount: string | number;
//   service: string | number;
//   gst: string | number;
//   total: string | number;
//   createdAt: string;
//   fromTime?: string;
//   toTime?: string;
// }

// const Bookings = () => {
//   const { toast } = useToast();
//   const isMobile = useIsMobile();

//   const [currentUser] = useState(() => {
//     try {
//       return JSON.parse(localStorage.getItem('currentUser') || '{}');
//     } catch {
//       return {};
//     }
//   });
//   const spreadsheetId = currentUser?.spreadsheetId;

//   const [bookings, setBookings] = useState<Booking[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);

//   const loadScript = (src: string) =>
//     new Promise<any>((resolve, reject) => {
//       const callbackName = 'cb_' + Date.now();
//       (window as any)[callbackName] = (data: any) => {
//         resolve(data);
//         delete (window as any)[callbackName];
//         if (script && script.parentNode) script.parentNode.removeChild(script);
//       };
//       const script = document.createElement('script');
//       script.src = src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
//       script.onerror = () => {
//         reject(new Error('Failed to load script'));
//         delete (window as any)[callbackName];
//         if (script && script.parentNode) script.parentNode.removeChild(script);
//       };
//       document.body.appendChild(script);
//     });

//   useEffect(() => {
//     if (!spreadsheetId) return;
//     (async () => {
//       try {
//         const res = await loadScript(`${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${encodeURIComponent(spreadsheetId)}`);
//         setBookings(res.bookings ?? []);
//       } catch {
//         toast({ title: 'Error', description: 'Failed to load bookings data', variant: 'destructive' });
//       }
//     })();
//   }, [spreadsheetId, toast]);

//   const filteredBookings = useMemo(() => {
//     return bookings.filter(booking =>
//       (booking.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
//       (booking.phone || '').includes(searchTerm) ||
//       (booking.number || '').includes(searchTerm)
//     );
//   }, [bookings, searchTerm]);

//   const getStatusBadge = (status: string) => {
//     const variants: Record<string, { variant: 'default' | 'secondary' | 'destructive' | 'outline'; label: string }> = {
//       booked: { variant: 'default', label: 'Booked' },
//       blocked: { variant: 'destructive', label: 'Blocked' },
//       maintenance: { variant: 'outline', label: 'Maintenance' },
//       available: { variant: 'secondary', label: 'Available' },
//       completed: { variant: 'secondary', label: 'Completed' },
//       cancelled: { variant: 'destructive', label: 'Cancelled' },
//     };
//     const config = variants[status?.toLowerCase()] || { variant: 'default', label: status || status };
//     return <Badge variant={config.variant}>{config.label}</Badge>;
//   };

//   const handleCancelBooking = async (bookingId: string) => {
//     if (!window.confirm('Are you sure you want to cancel this booking?')) return;
//     try {
//       setBookings(prev => prev.map(b => (b.bookingId === bookingId ? { ...b, status: 'cancelled' } : b)));
//       toast({ title: 'Booking Cancelled', description: 'The booking has been cancelled successfully.' });
//     } catch {
//       toast({ title: 'Error', description: 'Failed to cancel booking.', variant: 'destructive' });
//     }
//   };

//   const columns: GridColDef<Booking>[] = [
//     { field: 'name', headerName: 'Customer', width: 150, flex: 1 },
//     { field: 'phone', headerName: 'Phone', width: 120 },
//     { field: 'number', headerName: 'Room Number', width: 120 },
//     {
//       field: 'fromDate', headerName: 'Check-In', width: 120,
//       valueFormatter: (params: GridCellParams) => params.value ? new Date(String(params.value)).toLocaleDateString() : ''
//     },
//     {
//       field: 'toDate', headerName: 'Check-Out', width: 120,
//       valueFormatter: (params: GridCellParams) => params.value ? new Date(String(params.value)).toLocaleDateString() : ''
//     },
//     {
//       field: 'total', headerName: 'Total Amount', width: 130,
//       valueFormatter: (params: GridCellParams) => `₹${Number(params.value || 0).toLocaleString()}`
//     },
//     {
//       field: 'status', headerName: 'Status', width: 120,
//       renderCell: (params: GridRenderCellParams<Booking>) => getStatusBadge(params.value as string)
//     },
//     {
//       field: 'actions',
//       headerName: 'Actions',
//       width: 180,
//       sortable: false,
//       renderCell: (params: GridRenderCellParams<Booking>) => (
//         <div className="flex gap-2">
//           <Button size="sm" variant="outline" onClick={() => setSelectedBookingId(params.row.bookingId)}>
//             <FileText className="w-3 h-3 mr-1" />
//             Invoice
//           </Button>
//           {params.row.status === 'booked' && (
//             <Button size="sm" variant="destructive" onClick={() => handleCancelBooking(params.row.bookingId)}>
//               <X className="w-3 h-3" />
//             </Button>
//           )}
//         </div>
//       ),
//     },
//   ];

//   return (
//     <Layout>
//       <div className="space-y-4 md:space-y-6">
//         <div>
//           <h1 className="text-2xl md:text-3xl font-bold">Bookings Management</h1>
//           <p className="text-muted-foreground mt-1 text-sm md:text-base">View and manage all room bookings</p>
//         </div>
//         <Card>
//           <CardHeader>
//             <div className="flex items-center gap-4">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
//                 <Input
//                   placeholder={isMobile ? "Search bookings..." : "Search by customer, phone, or room..."}
//                   value={searchTerm}
//                   onChange={e => setSearchTerm(e.target.value)}
//                   className="pl-10"
//                 />
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent className="px-0 md:px-6">
//             <div className="w-full overflow-auto" style={{ height: isMobile ? 400 : 600 }}>
//               <DataGrid
//                 rows={filteredBookings}
//                 columns={columns}
//                 getRowId={row => row.bookingId}
//                 initialState={{ pagination: { paginationModel: { page: 0, pageSize: isMobile ? 5 : 10 } } }}
//                 pageSizeOptions={isMobile ? [5, 10] : [5, 10, 25]}
//                 disableRowSelectionOnClick
//               />
//             </div>
//           </CardContent>
//         </Card>
//         {selectedBookingId && (
//           <InvoiceModal bookingId={selectedBookingId} onClose={() => setSelectedBookingId(null)} />
//         )}
//       </div>
//     </Layout>
//   );
// };

// export default Bookings;




// import { useState, useEffect, useMemo } from 'react';
// import Layout from '@/components/Layout';
// import { DataGrid, GridColDef, GridRenderCellParams, GridCellParams } from '@mui/x-data-grid';
// import { Card, CardContent, CardHeader } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { Search, FileText, X } from 'lucide-react';
// import InvoiceModal from '@/components/InvoiceModal';
// import { useToast } from '@/hooks/use-toast';
// import { useIsMobile } from '@/hooks/use-mobile';

// // ✅ Your deployed Google Apps Script URL
// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbzMQpfzvHOwLtXmvuKbcU4es2_zhDEKpvgSaBx0x8eqAIomcnQiYdOlUxSF3OoI9Omk/exec';

// interface Booking {
//   bookingId: string;
//   roomId: string;
//   customerId: string;
//   customerName: string;
//   customerPhone: string;
//   roomNumber: string;
//   fromDate: string;
//   toDate: string;
//   status: string;
//   amount: number;
//   service: number;
//   gst: number;
//   total: number;
//   createdAt: string;
//   fromTime?: string;
//   toTime?: string;
// }

// const Bookings = () => {
//   const { toast } = useToast();
//   const isMobile = useIsMobile();

//   const [currentUser] = useState<any>(() => {
//     try {
//       return JSON.parse(localStorage.getItem('currentUser') || '{}');
//     } catch {
//       return {};
//     }
//   });

//   const spreadsheetId = currentUser?.spreadsheetId;
//   const [bookings, setBookings] = useState<Booking[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);

//   // ✅ JSONP Loader for Apps Script
//   const loadScript = (src: string) =>
//     new Promise<any>((resolve, reject) => {
//       const callbackName = 'cb_' + Math.random().toString(36).slice(2);
//       (window as any)[callbackName] = (data: any) => {
//         resolve(data);
//         delete (window as any)[callbackName];
//         if (script && script.parentNode) script.parentNode.removeChild(script);
//       };
//       const script = document.createElement('script');
//       script.src = src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
//       script.onerror = () => {
//         reject(new Error('Failed to load script'));
//         delete (window as any)[callbackName];
//         if (script && script.parentNode) script.parentNode.removeChild(script);
//       };
//       document.body.appendChild(script);
//     });

//   // ✅ Helpers
//   const formatDate = (value: any) => {
//     if (!value) return '';
//     try {
//       const date = new Date(value);
//       if (!isNaN(date.getTime())) {
//         return date.toLocaleDateString('en-IN', {
//           day: '2-digit',
//           month: 'short',
//           year: 'numeric',
//         });
//       }
//       return value;
//     } catch {
//       return value;
//     }
//   };

//   const formatTime = (value: any) => {
//     if (!value) return '';
//     try {
//       if (typeof value === 'number') {
//         const totalMinutes = Math.round(value * 24 * 60);
//         const hours = Math.floor(totalMinutes / 60);
//         const minutes = totalMinutes % 60;
//         const period = hours >= 12 ? 'PM' : 'AM';
//         const hr = hours % 12 === 0 ? 12 : hours % 12;
//         return `${hr.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${period}`;
//       }
//       const date = new Date(value);
//       if (!isNaN(date.getTime())) {
//         return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
//       }
//       return value;
//     } catch {
//       return value;
//     }
//   };

//   // ✅ FIXED: Robust amount parser
//   const parseAmount = (val: any): number => {
//     if (val === null || val === undefined || val === '') return 0;
//     if (typeof val === 'number' && !isNaN(val)) return val;
//     if (typeof val === 'string') {
//       const cleaned = val.replace(/[₹,\s]/g, '').trim();
//       const num = parseFloat(cleaned);
//       return isNaN(num) ? 0 : num;
//     }
//     return 0;
//   };

//   // ✅ Fetch Bookings
//   useEffect(() => {
//     if (!spreadsheetId) {
//       toast({
//         title: 'Error',
//         description: 'No spreadsheet ID found. Please log in again.',
//         variant: 'destructive',
//       });
//       return;
//     }

//     (async () => {
//       try {
//         const data = await loadScript(
//           `${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${encodeURIComponent(spreadsheetId)}`
//         );

//         if (Array.isArray(data.bookings)) {
//           const formatted = data.bookings.map((b: any) => ({
//             ...b,
//             amount: parseAmount(b.amount),
//             service: parseAmount(b.service),
//             gst: parseAmount(b.gst),
//             total: parseAmount(b.total),
//             fromDate: formatDate(b.fromDate),
//             toDate: formatDate(b.toDate),
//             fromTime: formatTime(b.fromTime),
//             toTime: formatTime(b.toTime),
//             createdAt: formatDate(b.createdAt || b.created_at),
//           }));
//           setBookings(formatted);
//         } else {
//           toast({
//             title: 'Error',
//             description: 'Invalid data received from backend.',
//             variant: 'destructive',
//           });
//         }
//       } catch (error) {
//         console.error('Error fetching bookings:', error);
//         toast({
//           title: 'Error',
//           description: 'Failed to load bookings data.',
//           variant: 'destructive',
//         });
//       }
//     })();
//   }, [spreadsheetId, toast]);

//   // ✅ Search Filter
//   const filteredBookings = useMemo(() => {
//     const term = searchTerm.toLowerCase();
//     return bookings.filter(
//       (b) =>
//         b.customerName?.toLowerCase().includes(term) ||
//         (b.customerPhone || '').includes(term) ||
//         (b.roomNumber || '').includes(term)
//     );
//   }, [bookings, searchTerm]);

//   // ✅ Status Badges
//   const getStatusBadge = (status: string) => {
//     const variants: Record<
//       string,
//       { variant: 'default' | 'secondary' | 'destructive' | 'outline'; label: string }
//     > = {
//       booked: { variant: 'default', label: 'Booked' },
//       blocked: { variant: 'destructive', label: 'Blocked' },
//       maintenance: { variant: 'outline', label: 'Maintenance' },
//       available: { variant: 'secondary', label: 'Available' },
//       completed: { variant: 'secondary', label: 'Completed' },
//       cancelled: { variant: 'destructive', label: 'Cancelled' },
//     };
//     const config = variants[status?.toLowerCase()] || { variant: 'outline', label: status || 'Unknown' };
//     return <Badge variant={config.variant}>{config.label}</Badge>;
//   };

//   // ✅ Cancel Booking (local only)
//   const handleCancelBooking = async (bookingId: string) => {
//     if (!window.confirm('Are you sure you want to cancel this booking?')) return;
//     try {
//       setBookings((prev) =>
//         prev.map((b) => (b.bookingId === bookingId ? { ...b, status: 'cancelled' } : b))
//       );
//       toast({ title: 'Booking Cancelled', description: 'The booking has been cancelled successfully.' });
//     } catch {
//       toast({ title: 'Error', description: 'Failed to cancel booking.', variant: 'destructive' });
//     }
//   };

//   // ✅ DataGrid Columns
//   const columns: GridColDef<Booking>[] = [
//     { field: 'bookingId', headerName: 'Booking ID', width: 120 },
//     { field: 'roomNumber', headerName: 'Room', width: 100 },
//     { field: 'customerName', headerName: 'Customer', width: 150 },
//     { field: 'customerPhone', headerName: 'Phone', width: 130 },
//     { field: 'fromDate', headerName: 'Check-In', width: 120 },
//     { field: 'toDate', headerName: 'Check-Out', width: 120 },
//     { field: 'fromTime', headerName: 'From Time', width: 100 },
//     { field: 'toTime', headerName: 'To Time', width: 100 },
//     {
//       field: 'status',
//       headerName: 'Status',
//       width: 110,
//       renderCell: (params: GridRenderCellParams<Booking>) => getStatusBadge(params.value as string),
//     },
//     {
//       field: 'amount',
//       headerName: 'Amount',
//       width: 100,
//       valueFormatter: (params: GridCellParams) =>
//         `₹${Number(params.value || 0).toLocaleString('en-IN')}`,
//     },
//     {
//       field: 'service',
//       headerName: 'Service',
//       width: 100,
//       valueFormatter: (params: GridCellParams) =>
//         `₹${Number(params.value || 0).toLocaleString('en-IN')}`,
//     },
//     {
//       field: 'gst',
//       headerName: 'GST',
//       width: 90,
//       valueFormatter: (params: GridCellParams) =>
//         `₹${Number(params.value || 0).toLocaleString('en-IN')}`,
//     },
//     {
//       field: 'total',
//       headerName: 'Total',
//       width: 110,
//       valueFormatter: (params: GridCellParams) =>
//         `₹${Number(params.value || 0).toLocaleString('en-IN')}`,
//     },
//     {
//       field: 'createdAt',
//       headerName: 'Created At',
//       width: 160,
//     },
//     {
//       field: 'actions',
//       headerName: 'Actions',
//       width: 180,
//       sortable: false,
//       renderCell: (params: GridRenderCellParams<Booking>) => (
//         <div className="flex gap-2">
//           <Button size="sm" variant="outline" onClick={() => setSelectedBookingId(params.row.bookingId)}>
//             <FileText className="w-3 h-3 mr-1" />
//             Invoice
//           </Button>
//           {params.row.status?.toLowerCase() === 'booked' && (
//             <Button size="sm" variant="destructive" onClick={() => handleCancelBooking(params.row.bookingId)}>
//               <X className="w-3 h-3" />
//             </Button>
//           )}
//         </div>
//       ),
//     },
//   ];

//   return (
//     <Layout>
//       <div className="space-y-4 md:space-y-6">
//         <div>
//           <h1 className="text-2xl md:text-3xl font-bold">Bookings Management</h1>
//           <p className="text-muted-foreground mt-1 text-sm md:text-base">
//             View and manage all room bookings (live from Google Sheets)
//           </p>
//         </div>

//         <Card>
//           <CardHeader>
//             <div className="flex items-center gap-4">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
//                 <Input
//                   placeholder={isMobile ? 'Search bookings...' : 'Search by customer, phone, or room...'}
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="pl-10"
//                 />
//               </div>
//             </div>
//           </CardHeader>

//           <CardContent className="px-0 md:px-6">
//             <div className="w-full overflow-auto" style={{ height: isMobile ? 400 : 600 }}>
//               <DataGrid
//                 rows={filteredBookings}
//                 columns={columns}
//                 getRowId={(row) => row.bookingId}
//                 initialState={{
//                   pagination: { paginationModel: { page: 0, pageSize: isMobile ? 5 : 10 } },
//                 }}
//                 pageSizeOptions={isMobile ? [5, 10] : [5, 10, 25]}
//                 disableRowSelectionOnClick
//               />
//             </div>
//           </CardContent>
//         </Card>

//         {selectedBookingId && (
//           <InvoiceModal bookingId={selectedBookingId} onClose={() => setSelectedBookingId(null)} />
//         )}
//       </div>
//     </Layout>
//   );
// };

// export default Bookings;



// import { useState, useEffect, useMemo } from 'react';
// import Layout from '@/components/Layout';
// import { DataGrid, GridColDef, GridRenderCellParams, GridCellParams } from '@mui/x-data-grid';
// import { Card, CardContent, CardHeader } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { Search, FileText, X } from 'lucide-react';
// import InvoiceModal from '@/components/InvoiceModal';
// import { useToast } from '@/hooks/use-toast';
// import { useIsMobile } from '@/hooks/use-mobile';

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbxj5RuhBKDMWAW0VeIf04ecW4pCaZomhHUtbDf4GZq5bIPaGBkggn1rn6nf8myo2QtZ/exec';

// interface Booking {
//   bookingId: string;
//   roomId: string;
//   customerId: string;
//   customerName: string;
//   customerPhone: string;
//   roomNumber: string | number;
//   fromDate: string;
//   toDate: string;
//   status: string;
//   amount: number;
//   service: number;
//   gst: number;
//   total: number;
//   createdAt: string;
//   fromTime?: string;
//   toTime?: string;
// }

// const Bookings = () => {
//   const { toast } = useToast();
//   const isMobile = useIsMobile();

//   const [currentUser] = useState<any>(() => {
//     try {
//       return JSON.parse(localStorage.getItem('currentUser') || '{}');
//     } catch {
//       return {};
//     }
//   });

//   const spreadsheetId = currentUser?.spreadsheetId;
//   const [bookings, setBookings] = useState<Booking[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);

//   // JSONP loader
//   const loadScript = (src: string) =>
//     new Promise<any>((resolve, reject) => {
//       const callbackName = 'cb_' + Math.random().toString(36).slice(2);
//       (window as any)[callbackName] = (data: any) => {
//         resolve(data);
//         delete (window as any)[callbackName];
//         if (script && script.parentNode) script.parentNode.removeChild(script);
//       };
//       const script = document.createElement('script');
//       script.src = src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
//       script.onerror = () => {
//         reject(new Error('Failed to load script'));
//         delete (window as any)[callbackName];
//         if (script && script.parentNode) script.parentNode.removeChild(script);
//       };
//       document.body.appendChild(script);
//     });

//   const formatDate = (value: any) => {
//     if (!value) return '';
//     try {
//       const date = new Date(value);
//       return !isNaN(date.getTime())
//         ? date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
//         : value;
//     } catch {
//       return value;
//     }
//   };

//   const formatTime = (value: any) => {
//     if (!value) return '';
//     try {
//       const date = new Date(value);
//       if (!isNaN(date.getTime())) {
//         return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
//       }
//       return value;
//     } catch {
//       return value;
//     }
//   };

//   const parseAmount = (val: any): number => {
//     if (val === null || val === undefined) return 0;
//     if (typeof val === 'number' && !isNaN(val)) return val;
//     if (typeof val === 'string') {
//       const cleaned = val.replace(/[^\d.-]/g, '').trim();
//       const num = parseFloat(cleaned);
//       return isNaN(num) ? 0 : num;
//     }
//     return 0;
//   };

//   useEffect(() => {
//     if (!spreadsheetId) {
//       toast({
//         title: 'Error',
//         description: 'No spreadsheet ID found. Please log in again.',
//         variant: 'destructive',
//       });
//       return;
//     }

//     (async () => {
//       try {
//         const url = `${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${encodeURIComponent(
//           spreadsheetId
//         )}`;
//         const data = await loadScript(url);
//         console.log('✅ Raw bookings data from backend:', data);

//         if (Array.isArray(data.bookings)) {
//           const formatted = data.bookings.map((b: any) => {
//             const record = Object.keys(b).reduce((acc: any, key: string) => {
//               acc[key.trim().toLowerCase()] = b[key];
//               return acc;
//             }, {});

//             const amount = parseAmount(record.amount);
//             const service = parseAmount(record.service);
//             const gst = parseAmount(record.gst);
//             const total =
//               parseAmount(record.total) || Math.round((amount + service + gst) * 100) / 100;

//             return {
//               id: record.bookingid, // ✅ Add ID for DataGrid
//               bookingId: record.bookingid,
//               roomId: record.roomid,
//               customerId: record.customerid,
//               customerName: record.customername,
//               customerPhone: record.customerphone?.toString(),
//               roomNumber: record.roomnumber,
//               fromDate: formatDate(record.fromdate),
//               toDate: formatDate(record.todate),
//               fromTime: formatTime(record.fromtime),
//               toTime: formatTime(record.totime),
//               status: record.status,
//               amount,
//               service,
//               gst,
//               total,
//               createdAt: formatDate(record.createdat || record.created_at),
//             } as Booking;
//           });

//           console.log('✅ Parsed bookings after normalization:', formatted);
//           setBookings(formatted);
//         } else {
//           toast({
//             title: 'Error',
//             description: 'Invalid data received from backend.',
//             variant: 'destructive',
//           });
//         }
//       } catch (error) {
//         console.error('❌ Error loading bookings:', error);
//         toast({
//           title: 'Error',
//           description: 'Failed to load bookings data.',
//           variant: 'destructive',
//         });
//       }
//     })();
//   }, [spreadsheetId, toast]);

//   // Search filter
//   const filteredBookings = useMemo(() => {
//     const term = searchTerm.toLowerCase();
//     return bookings.filter(
//       (b) =>
//         b.customerName?.toLowerCase().includes(term) ||
//         (b.customerPhone || '').includes(term) ||
//         (b.roomNumber || '').toString().includes(term)
//     );
//   }, [bookings, searchTerm]);

//   const getStatusBadge = (status: string) => {
//     const variants: Record<string, { variant: any; label: string }> = {
//       booked: { variant: 'default', label: 'Booked' },
//       blocked: { variant: 'destructive', label: 'Blocked' },
//       maintenance: { variant: 'outline', label: 'Maintenance' },
//       available: { variant: 'secondary', label: 'Available' },
//       completed: { variant: 'secondary', label: 'Completed' },
//       cancelled: { variant: 'destructive', label: 'Cancelled' },
//     };
//     const config = variants[status?.toLowerCase()] || { variant: 'outline', label: status || 'Unknown' };
//     return <Badge variant={config.variant}>{config.label}</Badge>;
//   };

//   const handleCancelBooking = async (bookingId: string) => {
//     if (!window.confirm('Are you sure you want to cancel this booking?')) return;
//     setBookings((prev) =>
//       prev.map((b) => (b.bookingId === bookingId ? { ...b, status: 'cancelled' } : b))
//     );
//     toast({
//       title: 'Booking Cancelled',
//       description: 'The booking has been cancelled successfully.',
//     });
//   };

//   const columns: GridColDef<Booking>[] = [
//     { field: 'bookingId', headerName: 'Booking ID', width: 120 },
//     { field: 'roomNumber', headerName: 'Room', width: 100 },
//     { field: 'customerName', headerName: 'Customer', width: 150 },
//     { field: 'customerPhone', headerName: 'Phone', width: 130 },
//     { field: 'fromDate', headerName: 'Check-In', width: 120 },
//     { field: 'toDate', headerName: 'Check-Out', width: 120 },
//     { field: 'fromTime', headerName: 'From Time', width: 100 },
//     { field: 'toTime', headerName: 'To Time', width: 100 },
//     {
//       field: 'status',
//       headerName: 'Status',
//       width: 110,
//       renderCell: (params) => getStatusBadge(params.value as string),
//     },
//     {
//       field: 'amount',
//       headerName: 'Amount',
//       width: 100,
//       renderCell: (p) => `₹${parseAmount(p.row.amount).toLocaleString('en-IN')}`,
//     },
//     {
//       field: 'service',
//       headerName: 'Service',
//       width: 100,
//       renderCell: (p) => `₹${parseAmount(p.row.service).toLocaleString('en-IN')}`,
//     },
//     {
//       field: 'gst',
//       headerName: 'GST',
//       width: 90,
//       renderCell: (p) => `₹${parseAmount(p.row.gst).toLocaleString('en-IN')}`,
//     },
//     {
//       field: 'total',
//       headerName: 'Total',
//       width: 110,
//       renderCell: (p) => `₹${parseAmount(p.row.total).toLocaleString('en-IN')}`,
//     },
//     { field: 'createdAt', headerName: 'Created At', width: 160 },
//     {
//       field: 'actions',
//       headerName: 'Actions',
//       width: 180,
//       sortable: false,
//       renderCell: (params) => (
//         <div className="flex gap-2">
//           <Button
//             size="sm"
//             variant="outline"
//             onClick={() => setSelectedBookingId(params.row.bookingId)}
//           >
//             <FileText className="w-3 h-3 mr-1" />
//             Invoice
//           </Button>
//           {params.row.status?.toLowerCase() === 'booked' && (
//             <Button
//               size="sm"
//               variant="destructive"
//               onClick={() => handleCancelBooking(params.row.bookingId)}
//             >
//               <X className="w-3 h-3" />
//             </Button>
//           )}
//         </div>
//       ),
//     },
//   ];

//   return (
//     <Layout>
//       <div className="space-y-4 md:space-y-6">
//         <div>
//           <h1 className="text-2xl md:text-3xl font-bold">Bookings Management</h1>
//           <p className="text-muted-foreground mt-1 text-sm md:text-base">
//             View and manage all room bookings (live from Google Sheets)
//           </p>
//         </div>

//         <Card>
//           <CardHeader>
//             <div className="flex items-center gap-4">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
//                 <Input
//                   placeholder={
//                     isMobile ? 'Search bookings...' : 'Search by customer, phone, or room...'
//                   }
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="pl-10"
//                 />
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent className="px-0 md:px-6">
//             <div className="w-full overflow-auto" style={{ height: isMobile ? 400 : 600 }}>
//               <DataGrid
//                 rows={filteredBookings}
//                 columns={columns}
//                 getRowId={(row) => row.bookingId}
//                 initialState={{
//                   pagination: {
//                     paginationModel: { page: 0, pageSize: isMobile ? 5 : 10 },
//                   },
//                 }}
//                 pageSizeOptions={isMobile ? [5, 10] : [5, 10, 25]}
//                 disableRowSelectionOnClick
//               />
//             </div>
//           </CardContent>
//         </Card>

//         {selectedBookingId && (
//           <InvoiceModal bookingId={selectedBookingId} onClose={() => setSelectedBookingId(null)} />
//         )}
//       </div>
//     </Layout>
//   );
// };

// export default Bookings;


import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from '@/components/Layout';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, FileText, X, Loader2 } from 'lucide-react';
import InvoiceModal from '@/components/InvoiceModal';
import { useToast } from '@/hooks/use-toast';
import { useIsMobile } from '@/hooks/use-mobile';

const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxj5RuhBKDMWAW0VeIf04ecW4pCaZomhHUtbDf4GZq5bIPaGBkggn1rn6nf8myo2QtZ/exec';

interface Booking {
  bookingId: string;
  roomId: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  roomNumber: string | number;
  fromDate: string;
  toDate: string;
  status: string;
  amount: number;
  service: number;
  gst: number;
  total: number;
  createdAt: string;
  fromTime?: string;
  toTime?: string;
}

const Bookings = () => {
  const { toast } = useToast();
  const isMobile = useIsMobile();

  const [currentUser] = useState<any>(() => {
    try {
      return JSON.parse(localStorage.getItem('currentUser') || '{}');
    } catch {
      return {};
    }
  });

  const spreadsheetId = currentUser?.spreadsheetId;
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // JSONP loader
  const loadScript = (src: string) =>
    new Promise<any>((resolve, reject) => {
      const callbackName = 'cb_' + Date.now();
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
        if (script && script.parentNode) script.parentNode.removeChild(script);
      };
      document.body.appendChild(script);
    });

  const formatDate = (value: any) => {
    if (!value) return '';
    try {
      const date = new Date(value);
      return !isNaN(date.getTime())
        ? date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
        : value;
    } catch {
      return value;
    }
  };

  const formatTime = (value: any) => {
    if (!value) return '';
    try {
      const date = new Date(value);
      if (!isNaN(date.getTime())) {
        return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
      }
      return value;
    } catch {
      return value;
    }
  };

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

  useEffect(() => {
    if (!spreadsheetId) {
      toast({
        title: 'Error',
        description: 'No spreadsheet ID found. Please log in again.',
        variant: 'destructive',
      });
      return;
    }

    (async () => {
      setLoading(true);
      try {
        const url = `${APPS_SCRIPT_URL}?action=getBookings&spreadsheetid=${encodeURIComponent(
          spreadsheetId
        )}`;
        const data = await loadScript(url);
        console.log('✅ Raw bookings data from backend:', data);

        if (Array.isArray(data.bookings)) {
          const formatted = data.bookings.map((b: any) => {
            const record = Object.keys(b).reduce((acc: any, key: string) => {
              acc[key.trim().toLowerCase()] = b[key];
              return acc;
            }, {});

            const amount = parseAmount(record.amount);
            const service = parseAmount(record.service);
            const gst = parseAmount(record.gst);
            const total =
              parseAmount(record.total) || Math.round((amount + service + gst) * 100) / 100;

            return {
              id: record.bookingid,
              bookingId: record.bookingid,
              roomId: record.roomid,
              customerId: record.customerid,
              customerName: record.customername,
              customerPhone: record.customerphone?.toString(),
              roomNumber: record.roomnumber,
              fromDate: formatDate(record.fromdate),
              toDate: formatDate(record.todate),
              fromTime: formatTime(record.fromtime),
              toTime: formatTime(record.totime),
              status: record.status,
              amount,
              service,
              gst,
              total,
              createdAt: formatDate(record.createdat || record.created_at),
            } as Booking;
          });

          console.log('✅ Parsed bookings after normalization:', formatted);
          setBookings(formatted);
        } else {
          toast({
            title: 'Error',
            description: 'Invalid data received from backend.',
            variant: 'destructive',
          });
        }
      } catch (error) {
        console.error('❌ Error loading bookings:', error);
        toast({
          title: 'Error',
          description: 'Failed to load bookings data.',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    })();
  }, [spreadsheetId, toast]);

  // Search filter
  const filteredBookings = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return bookings.filter(
      (b) =>
        b.customerName?.toLowerCase().includes(term) ||
        (b.customerPhone || '').includes(term) ||
        (b.roomNumber || '').toString().includes(term)
    );
  }, [bookings, searchTerm]);

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: any; label: string }> = {
      booked: { variant: 'default', label: 'Booked' },
      blocked: { variant: 'destructive', label: 'Blocked' },
      maintenance: { variant: 'outline', label: 'Maintenance' },
      available: { variant: 'secondary', label: 'Available' },
      completed: { variant: 'secondary', label: 'Completed' },
      cancelled: { variant: 'destructive', label: 'Cancelled' },
    };
    const config = variants[status?.toLowerCase()] || { variant: 'outline', label: status || 'Unknown' };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const handleCancelBooking = async (bookingId: string) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    setBookings((prev) =>
      prev.map((b) => (b.bookingId === bookingId ? { ...b, status: 'cancelled' } : b))
    );
    toast({
      title: 'Booking Cancelled',
      description: 'The booking has been cancelled successfully.',
    });
  };

  const columns: GridColDef<Booking>[] = [
    { field: 'bookingId', headerName: 'Booking ID', width: 120 },
    { field: 'roomNumber', headerName: 'Room', width: 100 },
    { field: 'customerName', headerName: 'Customer', width: 150 },
    { field: 'customerPhone', headerName: 'Phone', width: 130 },
    { field: 'fromDate', headerName: 'Check-In', width: 120 },
    { field: 'toDate', headerName: 'Check-Out', width: 120 },
    { field: 'fromTime', headerName: 'From Time', width: 100 },
    { field: 'toTime', headerName: 'To Time', width: 100 },
    {
      field: 'status',
      headerName: 'Status',
      width: 110,
      renderCell: (params) => getStatusBadge(params.value as string),
    },
    {
      field: 'amount',
      headerName: 'Amount',
      width: 100,
      renderCell: (p) => `₹${parseAmount(p.row.amount).toLocaleString('en-IN')}`,
    },
    {
      field: 'service',
      headerName: 'Service',
      width: 100,
      renderCell: (p) => `₹${parseAmount(p.row.service).toLocaleString('en-IN')}`,
    },
    {
      field: 'gst',
      headerName: 'GST',
      width: 90,
      renderCell: (p) => `₹${parseAmount(p.row.gst).toLocaleString('en-IN')}`,
    },
    {
      field: 'total',
      headerName: 'Total',
      width: 110,
      renderCell: (p) => `₹${parseAmount(p.row.total).toLocaleString('en-IN')}`,
    },
    { field: 'createdAt', headerName: 'Created At', width: 160 },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 180,
      sortable: false,
      renderCell: (params) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setSelectedBookingId(params.row.bookingId)}
          >
            <FileText className="w-3 h-3 mr-1" />
            Invoice
          </Button>
          {params.row.status?.toLowerCase() === 'booked' && (
            <Button
              size="sm"
              variant="destructive"
              onClick={() => handleCancelBooking(params.row.bookingId)}
            >
              <X className="w-3 h-3" />
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <Layout>
      <div className="space-y-4 md:space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Bookings Management</h1>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">
            View and manage all room bookings (live from Google Sheets)
          </p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder={
                    isMobile ? 'Search bookings...' : 'Search by customer, phone, or room...'
                  }
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="relative px-0 md:px-6 min-h-[400px] flex items-center justify-center">
            {/* Loading overlay */}
            {loading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/70 backdrop-blur-sm z-10">
                <Loader2 className="w-10 h-10 animate-spin text-primary mb-3" />
                <p className="text-muted-foreground font-medium text-base">
                  Loading bookings data...
                </p>
              </div>
            )}

            <AnimatePresence>
              {!loading && (
                <motion.div
                  key="data-grid"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="w-full"
                  style={{ height: isMobile ? 400 : 600 }}
                >
                  <DataGrid
                    rows={filteredBookings}
                    columns={columns}
                    getRowId={(row) => row.bookingId}
                    initialState={{
                      pagination: {
                        paginationModel: { page: 0, pageSize: isMobile ? 5 : 10 },
                      },
                    }}
                    pageSizeOptions={isMobile ? [5, 10] : [5, 10, 25]}
                    disableRowSelectionOnClick
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        {selectedBookingId && (
          <InvoiceModal bookingId={selectedBookingId} onClose={() => setSelectedBookingId(null)} />
        )}
      </div>
    </Layout>
  );
};

export default Bookings;
