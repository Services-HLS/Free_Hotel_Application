// import { useState, useMemo } from 'react';
// import { getCurrentUser, getRooms, getBookings, getRoomDateStatus } from '@/lib/storage';
// import Layout from '@/components/Layout';
// import { DataGrid, GridColDef } from '@mui/x-data-grid';
// import { Card, CardContent, CardHeader } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Badge } from '@/components/ui/badge';
// import { Calendar } from '@/components/ui/calendar';
// import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
// import { Plus, Search, Calendar as CalendarIcon, Wifi, Tv, Wind, Coffee, Bath, Utensils, Home, Droplets, Users, X } from 'lucide-react';
// import RoomDetailsModal from '@/components/RoomDetailsModal';
// import AddRoomModal from '@/components/AddRoomModal';
// import { format } from 'date-fns';
// import { cn } from '@/lib/utils';
// import { useIsMobile } from '@/hooks/use-mobile';

// const Rooms = () => {
//   const currentUser = getCurrentUser();
//   const isMobile = useIsMobile();
//   const allRooms = getRooms(currentUser?.id);
//   const bookings = getBookings(currentUser?.id);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
//   const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
//   const [showAddRoom, setShowAddRoom] = useState(false);

//   const amenityIcons: Record<string, any> = {
//     'WiFi': Wifi,
//     'TV': Tv,
//     'AC': Wind,
//     'Mini Bar': Coffee,
//     'Room Service': Utensils,
//     'Jacuzzi': Bath,
//     'Balcony': Home,
//     'Pool': Droplets,
//     'Meeting Room': Users,
//   };

//   const getRoomStatusForDate = (roomId: string, date: Date) => {
//     const dateStr = format(date, 'yyyy-MM-dd');
    
//     // Check if room has a specific date status (blocked/maintenance)
//     const dateStatus = getRoomDateStatus(roomId, dateStr);
//     if (dateStatus) return dateStatus;

//     // Check if room is booked on this date
//     const isBooked = bookings.some(booking => {
//       if (booking.roomId !== roomId || booking.status === 'cancelled') return false;
//       const checkIn = new Date(booking.checkInDate);
//       const checkOut = new Date(booking.checkOutDate);
//       const targetDate = new Date(dateStr);
//       return targetDate >= checkIn && targetDate < checkOut;
//     });

//     return isBooked ? 'booked' : 'available';
//   };

//   const filteredRooms = useMemo(() => {
//     let filtered = allRooms.filter(room =>
//       room.roomNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       room.roomType.toLowerCase().includes(searchTerm.toLowerCase())
//     );

//     // If date is selected, update status based on that date
//     if (selectedDate) {
//       filtered = filtered.map(room => ({
//         ...room,
//         status: getRoomStatusForDate(room.id, selectedDate) as any
//       }));
//     }

//     return filtered;
//   }, [allRooms, searchTerm, selectedDate, bookings]);

//   const getStatusBadge = (status: string) => {
//     const variants: Record<string, { variant: 'default' | 'secondary' | 'destructive' | 'outline', label: string }> = {
//       available: { variant: 'default', label: 'Available' },
//       booked: { variant: 'secondary', label: 'Booked' },
//       blocked: { variant: 'destructive', label: 'Blocked' },
//       maintenance: { variant: 'outline', label: 'Maintenance' },
//     };
//     const config = variants[status] || variants.available;
//     return <Badge variant={config.variant}>{config.label}</Badge>;
//   };

//   const calculateTotalPrice = (basePrice: number) => {
//     const serviceCharge = (basePrice * (currentUser?.serviceChargePercentage || 10)) / 100;
//     const gst = ((basePrice + serviceCharge) * (currentUser?.gstPercentage || 12)) / 100;
//     return basePrice + serviceCharge + gst;
//   };

//   const mobileColumns: GridColDef[] = [
//     { field: 'roomNumber', headerName: 'Room No.', width: 100 },
//     { field: 'roomType', headerName: 'Type', width: 120 },
//     {
//       field: 'basePrice',
//       headerName: 'Price',
//       width: 100,
//       renderCell: (params) => `₹${params.value.toLocaleString()}`,
//     },
//     {
//       field: 'status',
//       headerName: 'Status',
//       width: 110,
//       renderCell: (params) => getStatusBadge(params.value),
//     },
//     {
//       field: 'actions',
//       headerName: 'Actions',
//       width: 90,
//       sortable: false,
//       renderCell: (params) => (
//         <Button
//           size="sm"
//           variant="outline"
//           onClick={() => setSelectedRoomId(params.row.id)}
//         >
//           View
//         </Button>
//       ),
//     },
//   ];

//   const desktopColumns: GridColDef[] = [
//     { field: 'roomNumber', headerName: 'Room No.', flex: 0.8, minWidth: 100 },
//     { field: 'roomType', headerName: 'Type', flex: 1, minWidth: 120 },
//     { field: 'floor', headerName: 'Floor', flex: 0.6, minWidth: 80 },
//     {
//       field: 'basePrice',
//       headerName: 'Base Price',
//       flex: 1,
//       minWidth: 110,
//       renderCell: (params) => `₹${params.value.toLocaleString()}`,
//     },
//     {
//       field: 'totalPrice',
//       headerName: 'Total Price',
//       flex: 1,
//       minWidth: 120,
//       renderCell: (params) => `₹${calculateTotalPrice(params.row.basePrice).toLocaleString()}`,
//     },
//     {
//       field: 'amenities',
//       headerName: 'Amenities',
//       flex: 1.5,
//       minWidth: 150,
//       sortable: false,
//       renderCell: (params) => (
//         <div className="flex gap-1 flex-wrap py-2">
//           {params.value.slice(0, 4).map((amenity: string, idx: number) => {
//             const Icon = amenityIcons[amenity] || Home;
//             return (
//               <div
//                 key={idx}
//                 className="flex items-center gap-1 px-2 py-1 bg-muted rounded text-xs"
//                 title={amenity}
//               >
//                 <Icon className="w-3 h-3" />
//                 <span className="hidden lg:inline">{amenity}</span>
//               </div>
//             );
//           })}
//           {params.value.length > 4 && (
//             <span className="text-xs text-muted-foreground">+{params.value.length - 4}</span>
//           )}
//         </div>
//       ),
//     },
//     {
//       field: 'status',
//       headerName: 'Status',
//       flex: 1,
//       minWidth: 110,
//       renderCell: (params) => getStatusBadge(params.value),
//     },
//     {
//       field: 'actions',
//       headerName: 'Actions',
//       flex: 1,
//       minWidth: 120,
//       sortable: false,
//       renderCell: (params) => (
//         <Button
//           size="sm"
//           variant="outline"
//           onClick={() => setSelectedRoomId(params.row.id)}
//         >
//           View Details
//         </Button>
//       ),
//     },
//   ];

//   const columns = isMobile ? mobileColumns : desktopColumns;

//   return (
//     <Layout>
//       <div className="space-y-4 md:space-y-6">
//         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//           <div>
//             <h1 className="text-2xl md:text-3xl font-bold">Rooms Management</h1>
//             <p className="text-muted-foreground mt-1 text-sm md:text-base">
//               Manage your hotel rooms and availability
//             </p>
//           </div>
//           <Button onClick={() => setShowAddRoom(true)} className="w-full md:w-auto">
//             <Plus className="mr-2 w-4 h-4" />
//             Add Room
//           </Button>
//         </div>

//         <Card>
//           <CardHeader>
//             <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
//               <div className="relative flex-1">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
//                 <Input
//                   placeholder="Search by room number or type..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="pl-10"
//                 />
//               </div>
//               <Popover>
//                 <PopoverTrigger asChild>
//                   <Button
//                     variant="outline"
//                     className={cn(
//                       "w-full md:w-[240px] justify-start text-left font-normal",
//                       !selectedDate && "text-muted-foreground"
//                     )}
//                   >
//                     <CalendarIcon className="mr-2 h-4 w-4" />
//                     {selectedDate ? format(selectedDate, "PPP") : <span>Filter by date</span>}
//                   </Button>
//                 </PopoverTrigger>
//                 <PopoverContent className="w-auto p-0" align="start">
//                   <Calendar
//                     mode="single"
//                     selected={selectedDate}
//                     onSelect={setSelectedDate}
//                     initialFocus
//                     className="pointer-events-auto"
//                   />
//                 </PopoverContent>
//               </Popover>
//               {selectedDate && (
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   onClick={() => setSelectedDate(undefined)}
//                   className="shrink-0"
//                 >
//                   <X className="h-4 w-4" />
//                 </Button>
//               )}
//             </div>
//           </CardHeader>
//           <CardContent className="px-0 md:px-6">
//             <div className="w-full overflow-auto" style={{ height: isMobile ? 400 : 600 }}>
//               <DataGrid
//                 rows={filteredRooms}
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

//       {selectedRoomId && (
//         <RoomDetailsModal
//           roomId={selectedRoomId}
//           onClose={() => setSelectedRoomId(null)}
//         />
//       )}

//       <AddRoomModal
//         open={showAddRoom}
//         onClose={() => setShowAddRoom(false)}
//       />
//     </Layout>
//   );
// };

// export default Rooms;


// import { useState, useEffect, useMemo } from "react";
// import Layout from "@/components/Layout";
// import { DataGrid, GridColDef } from "@mui/x-data-grid";
// import { Card, CardHeader, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import { Search, Plus, Wifi, Tv, Wind, Coffee, Bath, Utensils, Home, Droplets, Users } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import AddRoomModal from "@/components/AddRoomModal";
// import RoomDetailsModal from "@/components/RoomDetailsModal";
// import { useIsMobile } from "@/hooks/use-mobile";

// const APPS_SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbwxjqFqIwnnt8n6f9mhlTIFwaWi0bW2VMQE2vGcn19Frf5D6XQ-J1naegCcwCKvwcEJ/exec";

// export default function Rooms() {
//   const { toast } = useToast();
//   const isMobile = useIsMobile();
//   const [rooms, setRooms] = useState<any[]>([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
//   const [showAddRoom, setShowAddRoom] = useState(false);
//   const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
//   const spreadsheetId = currentUser?.spreadsheetId;

//   // JSONP helper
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

//   // Fetch rooms from backend
//   useEffect(() => {
//     if (!spreadsheetId) return;
//     (async () => {
//       try {
//         const url = `${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${encodeURIComponent(spreadsheetId)}`;
//         const data = await loadScript(url);
//         if (data.rooms) {
//           setRooms(data.rooms);
//         } else {
//           toast({
//             title: "Error",
//             description: data.error || "Failed to load rooms.",
//             variant: "destructive",
//           });
//         }
//       } catch (err) {
//         console.error(err);
//         toast({
//           title: "Error",
//           description: "Failed to fetch rooms.",
//           variant: "destructive",
//         });
//       }
//     })();
//   }, [spreadsheetId, toast]);

//   // Filter rooms safely
//   const filteredRooms = useMemo(() => {
//     return rooms.filter(
//       (room) =>
//         String(room.number || "")
//           .toLowerCase()
//           .includes(searchTerm.toLowerCase()) ||
//         String(room.type || "")
//           .toLowerCase()
//           .includes(searchTerm.toLowerCase())
//     );
//   }, [rooms, searchTerm]);

//   const amenityIcons: Record<string, any> = {
//     WiFi: Wifi,
//     TV: Tv,
//     AC: Wind,
//     "Mini Bar": Coffee,
//     "Room Service": Utensils,
//     Jacuzzi: Bath,
//     Balcony: Home,
//     Pool: Droplets,
//     "Meeting Room": Users,
//   };

//   const getStatusBadge = (status: string) => {
//     const variants: Record<string, { variant: "default" | "secondary" | "destructive" | "outline"; label: string }> = {
//       available: { variant: "default", label: "Available" },
//       booked: { variant: "secondary", label: "Booked" },
//       blocked: { variant: "destructive", label: "Blocked" },
//       maintenance: { variant: "outline", label: "Maintenance" },
//     };
//     const config = variants[status] || variants.available;
//     return <Badge variant={config.variant}>{config.label}</Badge>;
//   };

//   const columns: GridColDef[] = [
//     { field: "roomId", headerName: "Room ID", flex: 1, minWidth: 100 },
//     { field: "number", headerName: "Number", flex: 1, minWidth: 100 },
//     { field: "type", headerName: "Type", flex: 1, minWidth: 120 },
//     { field: "floor", headerName: "Floor", flex: 1, minWidth: 80 },
//     {
//       field: "price",
//       headerName: "Price",
//       flex: 1,
//       minWidth: 110,
//       renderCell: (params) => `₹${Number(params.value || 0).toLocaleString()}`,
//     },
//     {
//       field: "amenities",
//       headerName: "Amenities",
//       flex: 2,
//       minWidth: 150,
//       renderCell: (params) => {
//         const amenities = String(params.value || "").split(",");
//         return (
//           <div className="flex gap-1 flex-wrap py-2">
//             {amenities.slice(0, 4).map((a: string, i: number) => {
//               const Icon = amenityIcons[a.trim()] || Home;
//               return (
//                 <div
//                   key={i}
//                   className="flex items-center gap-1 px-2 py-1 bg-muted rounded text-xs"
//                 >
//                   <Icon className="w-3 h-3" />
//                   <span className="hidden lg:inline">{a.trim()}</span>
//                 </div>
//               );
//             })}
//             {amenities.length > 4 && (
//               <span className="text-xs text-muted-foreground">
//                 +{amenities.length - 4}
//               </span>
//             )}
//           </div>
//         );
//       },
//     },
//     {
//       field: "status",
//       headerName: "Status",
//       flex: 1,
//       minWidth: 100,
//       renderCell: (params) => getStatusBadge(params.value),
//     },
//   ];

//   return (
//     <Layout>
//       <div className="space-y-6">
//         <div className="flex justify-between items-center">
//           <div>
//             <h1 className="text-2xl font-bold">Rooms Management</h1>
//             <p className="text-muted-foreground">Manage your room availability</p>
//           </div>
//           <Button onClick={() => setShowAddRoom(true)}>
//             <Plus className="mr-2 h-4 w-4" /> Add Room
//           </Button>
//         </div>

//         <Card>
//           <CardHeader>
//             <div className="flex items-center gap-2">
//               <Search className="w-4 h-4 text-muted-foreground" />
//               <Input
//                 placeholder="Search by number or type..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
//           </CardHeader>

//           <CardContent>
//             <div style={{ height: 500, width: "100%" }}>
//               <DataGrid
//                 rows={filteredRooms.map((r, i) => ({ id: i, ...r }))}
//                 columns={columns}
//                 pageSizeOptions={[5, 10, 20]}
//                 initialState={{
//                   pagination: { paginationModel: { pageSize: 10 } },
//                 }}
//               />
//             </div>
//           </CardContent>
//         </Card>

//         {showAddRoom && (
//           <AddRoomModal
//             open={showAddRoom}
//             onClose={() => setShowAddRoom(false)}
//             onRoomAdded={async () => {
//               const url = `${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${spreadsheetId}`;
//               const data = await loadScript(url);
//               setRooms(data.rooms || []);
//             }}
//           />
//         )}

//         {selectedRoomId && (
//           <RoomDetailsModal
//             open={!!selectedRoomId}
//             roomId={selectedRoomId} // ✅ pass only roomId
//             onClose={() => setSelectedRoomId(null)}
//           />
//         )}
//       </div>
//     </Layout>
//   );
// }



// import { useState, useEffect, useMemo } from "react";
// import Layout from "@/components/Layout";
// import { DataGrid, GridColDef, GridRenderCellParams, GridPaginationModel } from "@mui/x-data-grid";
// import { Card, CardHeader, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Plus } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import AddRoomModal, { AddRoomModalProps } from "@/components/AddRoomModal";
// import RoomDetailsModal from "@/components/RoomDetailsModal";

// const APPS_SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbwxjqFqIwnnt8n6f9mhlTIFwaWi0bW2VMQE2vGcn19Frf5D6XQ-J1naegCcwCKvwcEJ/exec";

// export default function Rooms() {
//   const { toast } = useToast();
//   const [rooms, setRooms] = useState<any[]>([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
//   const [showAddRoom, setShowAddRoom] = useState(false);
//   const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
//     page: 0,
//     pageSize: 10,
//   });

//   const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
//   const spreadsheetId = currentUser?.spreadsheetId;
//   const hotelId = currentUser?.hotelId;
//   const customerId = currentUser?.customerId;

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

//   const fetchRooms = async () => {
//     if (!spreadsheetId) return;
//     try {
//       const url = `${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${encodeURIComponent(
//         spreadsheetId
//       )}`;
//       const data = await loadScript(url);
//       if (data.rooms) setRooms(data.rooms);
//       else
//         toast({
//           title: "Error",
//           description: data.error || "Failed to load rooms.",
//           variant: "destructive",
//         });
//     } catch (err) {
//       toast({
//         title: "Error",
//         description: "Failed to fetch rooms.",
//         variant: "destructive",
//       });
//     }
//   };

//   useEffect(() => {
//     fetchRooms();
//   }, [spreadsheetId]);

//   const filteredRooms = useMemo(() => {
//     return rooms.filter(
//       (room) =>
//         String(room.number || "")
//           .toLowerCase()
//           .includes(searchTerm.toLowerCase()) ||
//         String(room.type || "")
//           .toLowerCase()
//           .includes(searchTerm.toLowerCase())
//     );
//   }, [rooms, searchTerm]);

//   const getStatusBadge = (status: string) => {
//     const variants: Record<
//       string,
//       { variant: "default" | "secondary" | "destructive" | "outline"; label: string }
//     > = {
//       available: { variant: "default", label: "Available" },
//       booked: { variant: "secondary", label: "Booked" },
//       blocked: { variant: "destructive", label: "Blocked" },
//       maintenance: { variant: "outline", label: "Maintenance" },
//     };
//     const config = variants[status] || variants.available;
//     return <span className={`badge badge-${config.variant}`}>{config.label}</span>;
//   };

//   const columns: GridColDef[] = [
//     { field: "roomId", headerName: "Room ID", flex: 1, minWidth: 100 },
//     { field: "number", headerName: "Number", flex: 1, minWidth: 100 },
//     { field: "type", headerName: "Type", flex: 1, minWidth: 120 },
//     { field: "floor", headerName: "Floor", flex: 1, minWidth: 80 },
//     {
//       field: "price",
//       headerName: "Price",
//       flex: 1,
//       minWidth: 110,
//       renderCell: (params) => `₹${Number(params.value || 0).toFixed(2)}`,
//     },
//     {
//       field: "status",
//       headerName: "Status",
//       flex: 1,
//       minWidth: 120,
//       renderCell: (params: GridRenderCellParams) => getStatusBadge(params.value),
//     },
//     {
//       field: "actions",
//       headerName: "Actions",
//       flex: 1,
//       minWidth: 150,
//       renderCell: (params: GridRenderCellParams) => (
//         <Button size="sm" onClick={() => setSelectedRoomId(params.row.roomId)}>
//           Details
//         </Button>
//       ),
//     },
//   ];

//   return (
//     <Layout>
//       <div className="flex justify-between mb-4">
//         <Input
//           placeholder="Search rooms..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />
//         <Button onClick={() => setShowAddRoom(true)}>
//           <Plus className="mr-2" /> Add Room
//         </Button>
//       </div>

//       <Card>
//         <CardHeader>
//           <h3>Rooms</h3>
//         </CardHeader>
//         <CardContent className="h-[600px]">
//           <DataGrid
//             rows={filteredRooms}
//             columns={columns}
//             getRowId={(row) => row.roomId}
//             pagination
//             paginationModel={paginationModel}
//             onPaginationModelChange={setPaginationModel}
//             pageSizeOptions={[10, 20, 50]}
//           />
//         </CardContent>
//       </Card>

//       {showAddRoom && spreadsheetId && (
//         <AddRoomModal
//           open={showAddRoom}
//           onClose={() => setShowAddRoom(false)}
//           spreadsheetId={spreadsheetId} // ✅ fixed prop
//           onRoomAdded={fetchRooms}
//         />
//       )}

//       {selectedRoomId && (
//         <RoomDetailsModal
//           open={!!selectedRoomId}
//           roomId={selectedRoomId}
//           spreadsheetId={spreadsheetId}
//           hotelId={hotelId}
//           customerId={customerId}
//           onClose={() => setSelectedRoomId(null)}
//         />
//       )}
//     </Layout>
//   );
// }


// import { useState, useEffect, useMemo } from "react";
// import Layout from "@/components/Layout";
// import { DataGrid, GridColDef, GridRenderCellParams, GridPaginationModel } from "@mui/x-data-grid";
// import { Card, CardHeader, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Plus } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import AddRoomModal from "@/components/AddRoomModal";
// import RoomDetailsModal from "@/components/RoomDetailsModal";

// const APPS_SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbwCJDMGVSeWHeMWGSRZ9rLWdp0oNXMxqH5kKuNQS2QS67modyFh9sowm6naNhywdIY/exec";

// export default function Rooms() {
//   const { toast } = useToast();
//   const [rooms, setRooms] = useState<any[]>([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
//   const [showAddRoom, setShowAddRoom] = useState(false);
//   const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
//     page: 0,
//     pageSize: 10,
//   });

//   const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
//   const spreadsheetId = currentUser?.spreadsheetId;
//   const hotelId = currentUser?.hotelId;
//   const customerId = currentUser?.customerId;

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

//   const fetchRooms = async () => {
//     if (!spreadsheetId) return;
//     try {
//       const url = `${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${encodeURIComponent(spreadsheetId)}`;
//       const data = await loadScript(url);
//       if (data.rooms) setRooms(data.rooms);
//       else
//         toast({
//           title: "Error",
//           description: data.error || "Failed to load rooms.",
//           variant: "destructive",
//         });
//     } catch {
//       toast({
//         title: "Error",
//         description: "Failed to fetch rooms.",
//         variant: "destructive",
//       });
//     }
//   };

//   useEffect(() => {
//     fetchRooms();
//   }, [spreadsheetId]);

//   const filteredRooms = useMemo(() => {
//     return rooms.filter(
//       (room) =>
//         String(room.number || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
//         String(room.type || "").toLowerCase().includes(searchTerm.toLowerCase())
//     );
//   }, [rooms, searchTerm]);

//   const getStatusBadge = (status: string) => {
//     const variants: Record<string, { variant: string; label: string }> = {
//       available: { variant: "default", label: "Available" },
//       booked: { variant: "secondary", label: "Booked" },
//       blocked: { variant: "destructive", label: "Blocked" },
//       maintenance: { variant: "outline", label: "Maintenance" },
//     };
//     const config = variants[status] || variants.available;
//     return <span className={`badge badge-${config.variant}`}>{config.label}</span>;
//   };

//   const columns: GridColDef[] = [
//     { field: "roomId", headerName: "Room ID", flex: 1, minWidth: 100 },
//     { field: "number", headerName: "Number", flex: 1, minWidth: 100 },
//     { field: "type", headerName: "Type", flex: 1, minWidth: 120 },
//     { field: "floor", headerName: "Floor", flex: 1, minWidth: 80 },
//     {
//       field: "price",
//       headerName: "Price",
//       flex: 1,
//       minWidth: 110,
//       renderCell: (params) => `₹${Number(params.value || 0).toFixed(2)}`,
//     },
//     {
//       field: "status",
//       headerName: "Status",
//       flex: 1,
//       minWidth: 120,
//       renderCell: (params: GridRenderCellParams) => getStatusBadge(params.value),
//     },
//     {
//       field: "actions",
//       headerName: "Actions",
//       flex: 1,
//       minWidth: 150,
//       renderCell: (params: GridRenderCellParams) => (
//         <Button size="sm" onClick={() => setSelectedRoomId(params.row.roomId)}>
//           Details
//         </Button>
//       ),
//     },
//   ];

//   return (
//     <Layout>
//       <div className="flex justify-between mb-4">
//         <Input
//           placeholder="Search rooms..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />
//         <Button onClick={() => setShowAddRoom(true)}>
//           <Plus className="mr-2" /> Add Room
//         </Button>
//       </div>

//       <Card>
//         <CardHeader>
//           <h3>Rooms</h3>
//         </CardHeader>
//         <CardContent className="h-[600px]">
//           <DataGrid
//             rows={filteredRooms}
//             columns={columns}
//             getRowId={(row) => row.roomId}
//             pagination
//             paginationModel={paginationModel}
//             onPaginationModelChange={setPaginationModel}
//             pageSizeOptions={[10, 20, 50]}
//           />
//         </CardContent>
//       </Card>

//       {showAddRoom && spreadsheetId && (
//         <AddRoomModal
//           open={showAddRoom}
//           onClose={() => setShowAddRoom(false)}
//           spreadsheetId={spreadsheetId}
//           onRoomAdded={fetchRooms}
//         />
//       )}

//       {selectedRoomId && (
//         <RoomDetailsModal
//           open={!!selectedRoomId}
//           roomId={selectedRoomId}
//           spreadsheetId={spreadsheetId}
//           hotelId={hotelId}
//           customerId={customerId}
//           onClose={() => setSelectedRoomId(null)}
//         />
//       )}
//     </Layout>
//   );
// }




// import { useState, useEffect, useMemo } from 'react';
// import Layout from '@/components/Layout';
// import { DataGrid, GridColDef, GridRenderCellParams, GridPaginationModel } from '@mui/x-data-grid';
// import { Card, CardHeader, CardContent } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Plus } from 'lucide-react';
// import { useToast } from '@/hooks/use-toast';
// import AddRoomModal from '@/components/AddRoomModal';
// import RoomDetailsModal from '@/components/RoomDetailsModal';

// export default function Rooms() {
//   const { toast } = useToast();
//   const [rooms, setRooms] = useState<any[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
//   const [showAddRoom, setShowAddRoom] = useState(false);
//   const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({ page: 0, pageSize: 10 });

//   const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
//   const spreadsheetId = currentUser?.spreadsheetId;
//   const hotelId = currentUser?.hotelId;
//   const customerId = currentUser?.customerId;

//   const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzBFVi8SjyQeQk0bwwh5a_i4ClANbCsCAIG4oml8A8wDcpYqGiz3bhY-AyZmNKI2n4_/exec';

//   const loadScript = (src: string) =>
//     new Promise<any>((resolve, reject) => {
//       const callbackName = 'cb_' + Date.now();
//       (window as any)[callbackName] = (data: any) => { resolve(data); delete (window as any)[callbackName]; script.remove(); };
//       const script = document.createElement('script');
//       script.src = src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
//       script.onerror = () => { reject(new Error('Failed to load script')); delete (window as any)[callbackName]; script.remove(); };
//       document.body.appendChild(script);
//     });

//   const fetchRooms = async () => {
//     if (!spreadsheetId) return;
//     try {
//       const data = await loadScript(`${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${encodeURIComponent(spreadsheetId)}`);
//       if (data.rooms) setRooms(data.rooms);
//       else toast({ title: 'Error', description: data.error || 'Failed to load rooms.', variant: 'destructive' });
//     } catch { toast({ title: 'Error', description: 'Failed to fetch rooms.', variant: 'destructive' }); }
//   };

//   useEffect(() => { fetchRooms(); }, [spreadsheetId]);

//   const filteredRooms = useMemo(() => rooms.filter(r => String(r.number).toLowerCase().includes(searchTerm.toLowerCase()) || String(r.type).toLowerCase().includes(searchTerm.toLowerCase())), [rooms, searchTerm]);

//   const columns: GridColDef[] = [
//     { field: 'roomId', headerName: 'Room ID', flex: 1, minWidth: 100 },
//     { field: 'number', headerName: 'Number', flex: 1, minWidth: 100 },
//     { field: 'type', headerName: 'Type', flex: 1, minWidth: 120 },
//     { field: 'floor', headerName: 'Floor', flex: 1, minWidth: 80 },
//     { field: 'price', headerName: 'Price', flex: 1, minWidth: 110, renderCell: (params) => `₹${Number(params.value || 0).toFixed(2)}` },
//     { field: 'status', headerName: 'Status', flex: 1, minWidth: 120, renderCell: (params: GridRenderCellParams) => <span className={`badge badge-${params.value === 'booked' ? 'secondary' : params.value === 'blocked' ? 'destructive' : params.value === 'maintenance' ? 'outline' : 'default'}`}>{params.value}</span> },
//     { field: 'actions', headerName: 'Actions', flex: 1, minWidth: 150, renderCell: (params: GridRenderCellParams) => <Button size="sm" onClick={() => setSelectedRoomId(params.row.roomId)}>Details</Button> },
//   ];

//   return (
//     <Layout>
//       <div className="flex justify-between mb-4">
//         <Input placeholder="Search rooms..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
//         <Button onClick={() => setShowAddRoom(true)}><Plus className="mr-2" /> Add Room</Button>
//       </div>

//       <Card>
//         <CardHeader><h3>Rooms</h3></CardHeader>
//         <CardContent className="h-[600px]">
//           <DataGrid rows={filteredRooms} columns={columns} getRowId={(row) => row.roomId} pagination paginationModel={paginationModel} onPaginationModelChange={setPaginationModel} pageSizeOptions={[10, 20, 50]} />
//         </CardContent>
//       </Card>

//       {showAddRoom && spreadsheetId && <AddRoomModal open={showAddRoom} onClose={() => setShowAddRoom(false)} spreadsheetId={spreadsheetId} onRoomAdded={fetchRooms} />}
//       {selectedRoomId && <RoomDetailsModal open={!!selectedRoomId} roomId={selectedRoomId} spreadsheetId={spreadsheetId} hotelId={hotelId} customerId={customerId} onClose={() => setSelectedRoomId(null)} />}
//     </Layout>
//   );
// }


// import { useState, useEffect, useMemo } from 'react';
// import Layout from '@/components/Layout';
// import { DataGrid, GridColDef, GridRenderCellParams, GridPaginationModel } from '@mui/x-data-grid';
// import { Card, CardHeader, CardContent } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Plus } from 'lucide-react';
// import { useToast } from '@/hooks/use-toast';
// import AddRoomModal from '@/components/AddRoomModal';
// import RoomDetailsModal from '@/components/RoomDetailsModal';

// export default function Rooms() {
//   const { toast } = useToast();
//   const [rooms, setRooms] = useState<any[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
//   const [showAddRoom, setShowAddRoom] = useState(false);
//   const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({ page: 0, pageSize: 10 });

//   const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
//   const spreadsheetId = currentUser?.spreadsheetId;
//   const hotelId = currentUser?.hotelId;
//   const customerId = currentUser?.customerId;

//   const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxj5RuhBKDMWAW0VeIf04ecW4pCaZomhHUtbDf4GZq5bIPaGBkggn1rn6nf8myo2QtZ/exec';

//   const loadScript = (src: string) =>
//     new Promise<any>((resolve, reject) => {
//       const callbackName = 'cb_' + Date.now();
//       (window as any)[callbackName] = (data: any) => { resolve(data); delete (window as any)[callbackName]; script.remove(); };
//       const script = document.createElement('script');
//       script.src = src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
//       script.onerror = () => { reject(new Error('Failed to load script')); delete (window as any)[callbackName]; script.remove(); };
//       document.body.appendChild(script);
//     });

//   const fetchRooms = async () => {
//     if (!spreadsheetId) return;
//     try {
//       const data = await loadScript(`${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${encodeURIComponent(spreadsheetId)}`);
//       if (data.rooms) setRooms(data.rooms);
//       else toast({ title: 'Error', description: data.error || 'Failed to load rooms.', variant: 'destructive' });
//     } catch { toast({ title: 'Error', description: 'Failed to fetch rooms.', variant: 'destructive' }); }
//   };

//   useEffect(() => { fetchRooms(); }, [spreadsheetId]);

//   const filteredRooms = useMemo(() => rooms.filter(r => String(r.number).toLowerCase().includes(searchTerm.toLowerCase()) || String(r.type).toLowerCase().includes(searchTerm.toLowerCase())), [rooms, searchTerm]);

//   const columns: GridColDef[] = [
//     { field: 'roomId', headerName: 'Room ID', flex: 1, minWidth: 100 },
//     { field: 'number', headerName: 'Number', flex: 1, minWidth: 100 },
//     { field: 'type', headerName: 'Type', flex: 1, minWidth: 120 },
//     { field: 'floor', headerName: 'Floor', flex: 1, minWidth: 80 },
//     { field: 'price', headerName: 'Price', flex: 1, minWidth: 110, renderCell: (params) => `₹${Number(params.value || 0).toFixed(2)}` },
//     { field: 'status', headerName: 'Status', flex: 1, minWidth: 120, renderCell: (params: GridRenderCellParams) => <span className={`badge badge-${params.value === 'booked' ? 'secondary' : params.value === 'blocked' ? 'destructive' : params.value === 'maintenance' ? 'outline' : 'default'}`}>{params.value}</span> },
//     { field: 'actions', headerName: 'Actions', flex: 1, minWidth: 150, renderCell: (params: GridRenderCellParams) => <Button size="sm" onClick={() => setSelectedRoomId(params.row.roomId)}>Details</Button> },
//   ];

//   return (
//     <Layout>
//       <div className="flex justify-between mb-4">
//         <Input placeholder="Search rooms..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
//         <Button onClick={() => setShowAddRoom(true)}><Plus className="mr-2" /> Add Room</Button>
//       </div>
//       <Card>
//         <CardHeader><h3>Rooms</h3></CardHeader>
//         <CardContent className="h-[600px]">
//           <DataGrid rows={filteredRooms} columns={columns} getRowId={(row) => row.roomId} pagination paginationModel={paginationModel} onPaginationModelChange={setPaginationModel} pageSizeOptions={[10, 20, 50]} />
//         </CardContent>
//       </Card>
//       {showAddRoom && spreadsheetId && <AddRoomModal open={showAddRoom} onClose={() => setShowAddRoom(false)} spreadsheetId={spreadsheetId} onRoomAdded={fetchRooms} />}
//       {selectedRoomId && <RoomDetailsModal open={!!selectedRoomId} roomId={selectedRoomId} spreadsheetId={spreadsheetId} hotelId={hotelId} customerId={customerId} onClose={() => { setSelectedRoomId(null); fetchRooms(); }} />}
//     </Layout>
//   );
// }




import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from '@/components/Layout';
import { DataGrid, GridColDef, GridRenderCellParams, GridPaginationModel } from '@mui/x-data-grid';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import AddRoomModal from '@/components/AddRoomModal';
import RoomDetailsModal from '@/components/RoomDetailsModal';

export default function Rooms() {
  const { toast } = useToast();
  const [rooms, setRooms] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({ page: 0, pageSize: 10 });
  const [loading, setLoading] = useState(true);

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const spreadsheetId = currentUser?.spreadsheetId;
  const hotelId = currentUser?.hotelId;
  const customerId = currentUser?.customerId;

  const APPS_SCRIPT_URL =
    'https://script.google.com/macros/s/AKfycbxj5RuhBKDMWAW0VeIf04ecW4pCaZomhHUtbDf4GZq5bIPaGBkggn1rn6nf8myo2QtZ/exec';

  const loadScript = (src: string) =>
    new Promise<any>((resolve, reject) => {
      const callbackName = 'cb_' + Date.now();
      (window as any)[callbackName] = (data: any) => {
        resolve(data);
        delete (window as any)[callbackName];
        if (script && script.parentNode) script.parentNode.removeChild(script);
      };
      const script = document.createElement('script');
      script.src = src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
      script.onerror = () => {
        reject(new Error('Failed to load script'));
        delete (window as any)[callbackName];
        if (script && script.parentNode) script.parentNode.removeChild(script);
      };
      document.body.appendChild(script);
    });

  const fetchRooms = async () => {
    if (!spreadsheetId) return;
    setLoading(true);
    try {
      const data = await loadScript(
        `${APPS_SCRIPT_URL}?action=getRooms&spreadsheetid=${encodeURIComponent(spreadsheetId)}`
      );
      if (data.rooms) setRooms(data.rooms);
      else
        toast({ title: 'Error', description: data.error || 'Failed to load rooms.', variant: 'destructive' });
    } catch {
      toast({ title: 'Error', description: 'Failed to fetch rooms.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, [spreadsheetId]);

  const filteredRooms = useMemo(
    () =>
      rooms.filter(
        (r) =>
          String(r.number).toLowerCase().includes(searchTerm.toLowerCase()) ||
          String(r.type).toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [rooms, searchTerm]
  );

  const columns: GridColDef[] = [
    { field: 'roomId', headerName: 'Room ID', flex: 1, minWidth: 100 },
    { field: 'number', headerName: 'Number', flex: 1, minWidth: 100 },
    { field: 'type', headerName: 'Type', flex: 1, minWidth: 120 },
    { field: 'floor', headerName: 'Floor', flex: 1, minWidth: 80 },
    {
      field: 'price',
      headerName: 'Price',
      flex: 1,
      minWidth: 110,
      renderCell: (params) => `₹${Number(params.value || 0).toFixed(2)}`,
    },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
      minWidth: 120,
      renderCell: (params: GridRenderCellParams) => (
        <span
          className={`badge badge-${
            params.value === 'booked'
              ? 'secondary'
              : params.value === 'blocked'
              ? 'destructive'
              : params.value === 'maintenance'
              ? 'outline'
              : 'default'
          }`}
        >
          {params.value}
        </span>
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      flex: 1,
      minWidth: 150,
      renderCell: (params: GridRenderCellParams) => (
        <Button size="sm" onClick={() => setSelectedRoomId(params.row.roomId)}>
          Details
        </Button>
      ),
    },
  ];

  return (
    <Layout>
      <div className="flex justify-between mb-4">
        <Input placeholder="Search rooms..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        <Button onClick={() => setShowAddRoom(true)}>
          <Plus className="mr-2" /> Add Room
        </Button>
      </div>

      <Card>
        <CardHeader>
          <h3>Rooms</h3>
        </CardHeader>
        <CardContent className="relative min-h-[600px] flex items-center justify-center">
          {/* 🌀 Loading Overlay */}
          {loading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/70 backdrop-blur-sm z-10">
              <Loader2 className="w-10 h-10 animate-spin text-primary mb-3" />
              <p className="text-muted-foreground font-medium text-base">Loading rooms...</p>
            </div>
          )}

          {/* ✨ Animated DataGrid */}
          <AnimatePresence>
            {!loading && (
              <motion.div
                key="data-grid"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                style={{ height: 600, width: '100%' }}
              >
                <DataGrid
                  rows={filteredRooms}
                  columns={columns}
                  getRowId={(row) => row.roomId}
                  pagination
                  paginationModel={paginationModel}
                  onPaginationModelChange={setPaginationModel}
                  pageSizeOptions={[10, 20, 50]}
                  disableRowSelectionOnClick
                />
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>

      {showAddRoom && spreadsheetId && (
        <AddRoomModal
          open={showAddRoom}
          onClose={() => setShowAddRoom(false)}
          spreadsheetId={spreadsheetId}
          onRoomAdded={fetchRooms}
        />
      )}

      {selectedRoomId && (
        <RoomDetailsModal
          open={!!selectedRoomId}
          roomId={selectedRoomId}
          spreadsheetId={spreadsheetId}
          hotelId={hotelId}
          customerId={customerId}
          onClose={() => {
            setSelectedRoomId(null);
            fetchRooms();
          }}
        />
      )}
    </Layout>
  );
}
