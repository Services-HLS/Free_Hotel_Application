// import { useState, useMemo } from 'react';
// import { getCurrentUser, getCustomers, getBookings } from '@/lib/storage';
// import Layout from '@/components/Layout';
// import { DataGrid, GridColDef } from '@mui/x-data-grid';
// import { Card, CardContent, CardHeader } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import { Search } from 'lucide-react';

// const Customers = () => {
//   const currentUser = getCurrentUser();
//   const customers = getCustomers(currentUser?.id);
//   const bookings = getBookings(currentUser?.id);
//   const [searchTerm, setSearchTerm] = useState('');

//   const customersWithBookings = useMemo(() => {
//     return customers.map(customer => ({
//       ...customer,
//       totalBookings: bookings.filter(b => b.customerId === customer.id).length,
//       totalSpent: bookings
//         .filter(b => b.customerId === customer.id && (b.status === 'confirmed' || b.status === 'completed'))
//         .reduce((sum, b) => sum + b.totalAmount, 0),
//     }));
//   }, [customers, bookings]);

//   const filteredCustomers = useMemo(() => {
//     return customersWithBookings.filter(customer =>
//       customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       customer.phone.includes(searchTerm) ||
//       customer.email.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//   }, [customersWithBookings, searchTerm]);

//   const columns: GridColDef[] = [
//     { field: 'name', headerName: 'Name', width: 200 },
//     { field: 'phone', headerName: 'Phone', width: 150 },
//     { field: 'email', headerName: 'Email', width: 250 },
//     {
//       field: 'idType',
//       headerName: 'ID Type',
//       width: 100,
//       renderCell: (params) => params.value.toUpperCase(),
//     },
//     { field: 'idNumber', headerName: 'ID Number', width: 180 },
//     { field: 'totalBookings', headerName: 'Bookings', width: 120 },
//     {
//       field: 'totalSpent',
//       headerName: 'Total Spent',
//       width: 150,
//       renderCell: (params) => `₹${params.value.toLocaleString()}`,
//     },
//   ];

//   return (
//     <Layout>
//       <div className="space-y-6">
//         <div>
//           <h1 className="text-3xl font-bold">Customer Management</h1>
//           <p className="text-muted-foreground mt-1">
//             View and manage customer information
//           </p>
//         </div>

//         <Card>
//           <CardHeader>
//             <div className="flex items-center gap-4">
//               <div className="relative flex-1 max-w-md">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
//                 <Input
//                   placeholder="Search by name, phone, or email..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="pl-10"
//                 />
//               </div>
//             </div>
//           </CardHeader>
//           <CardContent>
//             <div style={{ height: 600, width: '100%' }}>
//               <DataGrid
//                 rows={filteredCustomers}
//                 columns={columns}
//                 initialState={{
//                   pagination: {
//                     paginationModel: { page: 0, pageSize: 10 },
//                   },
//                 }}
//                 pageSizeOptions={[5, 10, 25]}
//                 disableRowSelectionOnClick
//               />
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </Layout>
//   );
// };

// export default Customers;


// import { useState, useEffect, useMemo } from 'react';
// import Layout from '@/components/Layout';
// import { DataGrid, GridColDef } from '@mui/x-data-grid';
// import { Card, CardContent, CardHeader } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import { Search } from 'lucide-react';
// import { useToast } from '@/hooks/use-toast';

// const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwCJDMGVSeWHeMWGSRZ9rLWdp0oNXMxqH5kKuNQS2QS67modyFh9sowm6naNhywdIY/exec';

// interface Customer {
//   id: string;
//   name: string;
//   phone: string;
//   email: string;
//   idType: string;
//   idNumber: string;
// }

// interface Booking {
//   customerId: string;
//   totalAmount: number;
//   status: string;
// }

// const Customers = () => {
//   const { toast } = useToast();
//   const [currentUser, setCurrentUser] = useState<any>(null);
//   const [customers, setCustomers] = useState<Customer[]>([]);
//   const [bookings, setBookings] = useState<Booking[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');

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
//           const custData = await loadScript(`${APPS_SCRIPT_URL}?action=getCustomers&userId=${userData.user.id}`);
//           setCustomers(custData.customers || []);

//           const bookingData = await loadScript(`${APPS_SCRIPT_URL}?action=getBookings&userId=${userData.user.id}`);
//           setBookings(bookingData.bookings || []);
//         }
//       } catch {
//         toast({ title: 'Error', description: 'Failed to load data', variant: 'destructive' });
//       }
//     })();
//   }, [toast]);

//   const customersWithBookings = useMemo(() => {
//     return customers.map(c => ({
//       ...c,
//       totalBookings: bookings.filter(b => b.customerId === c.id).length,
//       totalSpent: bookings
//         .filter(b => b.customerId === c.id && (b.status === 'confirmed' || b.status === 'completed'))
//         .reduce((sum, b) => sum + b.totalAmount, 0),
//     }));
//   }, [customers, bookings]);

//   const filteredCustomers = useMemo(() => {
//     return customersWithBookings.filter(c =>
//       c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       c.phone.includes(searchTerm) ||
//       c.email.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//   }, [customersWithBookings, searchTerm]);

//   const columns: GridColDef[] = [
//     { field: 'name', headerName: 'Name', width: 200 },
//     { field: 'phone', headerName: 'Phone', width: 150 },
//     { field: 'email', headerName: 'Email', width: 250 },
//     { field: 'idType', headerName: 'ID Type', width: 100, renderCell: params => params.value.toUpperCase() },
//     { field: 'idNumber', headerName: 'ID Number', width: 180 },
//     { field: 'totalBookings', headerName: 'Bookings', width: 120 },
//     { field: 'totalSpent', headerName: 'Total Spent', width: 150, renderCell: params => `₹${params.value.toLocaleString()}` },
//   ];

//   return (
//     <Layout>
//       <div className="space-y-6">
//         <div>
//           <h1 className="text-3xl font-bold">Customer Management</h1>
//           <p className="text-muted-foreground mt-1">View and manage customer information</p>
//         </div>

//         <Card>
//           <CardHeader>
//             <div className="relative flex-1 max-w-md">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
//               <Input
//                 placeholder="Search by name, phone, or email..."
//                 value={searchTerm}
//                 onChange={e => setSearchTerm(e.target.value)}
//                 className="pl-10"
//               />
//             </div>
//           </CardHeader>
//           <CardContent>
//             <div style={{ height: 600, width: '100%' }}>
//               <DataGrid
//                 rows={filteredCustomers}
//                 columns={columns}
//                 getRowId={row => row.id}
//                 initialState={{ pagination: { paginationModel: { page: 0, pageSize: 10 } } }}
//                 pageSizeOptions={[5, 10, 25]}
//                 disableRowSelectionOnClick
//               />
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </Layout>
//   );
// };

// export default Customers;





// import { useState, useEffect, useMemo } from 'react';
// import Layout from '@/components/Layout';
// import { DataGrid, GridColDef, GridCellParams } from '@mui/x-data-grid';
// import { Card, CardContent, CardHeader } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import { Search } from 'lucide-react';
// import { useToast } from '@/hooks/use-toast';

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbw69iuE6XxDqibW7rqg-FyYPiiTWAgP3Y_1LaGdn6IUVo7viME52g6VYgGggy3QJYJI/exec';

// interface Customer {
//   customerId: string;
//   name: string;
//   phone: string;
//   email: string;
//   idNumber: string;
//   createdAt: string;
// }

// function parseDateString(value: string): string {
//   if (!value) return '';
//   value = value.trim();
//   const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}):(\d{2}))?/);
//   if (match) {
//     const [, dd, mm, yyyy, hh = '00', min = '00', ss = '00'] = match;
//     const d = new Date(Number(yyyy), Number(mm) - 1, Number(dd), Number(hh), Number(min), Number(ss));
//     if (!isNaN(d.getTime())) return d.toLocaleDateString();
//   }
//   const d2 = new Date(value);
//   if (!isNaN(d2.getTime())) return d2.toLocaleDateString();
//   return value;
// }

// const Customers = () => {
//   const { toast } = useToast();
//   const [currentUser] = useState<any>(() => {
//     try {
//       return JSON.parse(localStorage.getItem('currentUser') || '{}');
//     } catch {
//       return {};
//     }
//   });
//   const spreadsheetId = currentUser?.spreadsheetId;

//   const [customers, setCustomers] = useState<Customer[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');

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
//         const custRes = await loadScript(`${APPS_SCRIPT_URL}?action=getCustomers&spreadsheetid=${encodeURIComponent(spreadsheetId)}`);
//         console.log("Loaded customers:", custRes.customers);
//         if (Array.isArray(custRes.customers)) {
//           custRes.customers.forEach((c, i) =>
//             console.log(`[${i}] name: ${c.name}, createdAt raw:`, c.createdAt));
//         }
//         setCustomers(custRes.customers ?? []);
//       } catch {
//         toast({ title: 'Error', description: 'Failed to load data', variant: 'destructive' });
//       }
//     })();
//   }, [spreadsheetId, toast]);

//   const filteredCustomers = useMemo(() => {
//     const term = searchTerm.toLowerCase();
//     return customers.filter((c) =>
//       (c.name || '').toLowerCase().includes(term) ||
//       (c.phone || '').includes(term) ||
//       (c.email || '').toLowerCase().includes(term) ||
//       (c.idNumber || '').toLowerCase().includes(term)
//     );
//   }, [customers, searchTerm]);

//   const columns: GridColDef<Customer>[] = [
//     { field: 'customerId', headerName: 'Customer ID', width: 180 },
//     { field: 'name', headerName: 'Name', width: 200 },
//     { field: 'phone', headerName: 'Phone', width: 150 },
//     { field: 'email', headerName: 'Email', width: 220 },
//     { field: 'idNumber', headerName: 'ID Number', width: 160 },
//     {
//       field: 'createdAt',
//       headerName: 'Joined On',
//       width: 160,
//       valueFormatter: (params: GridCellParams) => parseDateString(String(params.value || '')),
//     },
//   ];

//   return (
//     <Layout>
//       <div className="space-y-6">
//         <div>
//           <h1 className="text-3xl font-bold">Customer Management</h1>
//           <p className="text-muted-foreground mt-1">View and manage customer information</p>
//         </div>
//         <Card>
//           <CardHeader>
//             <div className="relative flex-1 max-w-md">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
//               <Input
//                 placeholder="Search..."
//                 value={searchTerm}
//                 onChange={e => setSearchTerm(e.target.value)}
//                 className="pl-10"
//               />
//             </div>
//           </CardHeader>
//           <CardContent>
//             <div style={{ height: 600, width: '100%' }}>
//               <DataGrid
//                 rows={filteredCustomers}
//                 columns={columns}
//                 getRowId={row => row.customerId}
//                 initialState={{ pagination: { paginationModel: { page: 0, pageSize: 10 } } }}
//                 pageSizeOptions={[5, 10, 25]}
//                 disableRowSelectionOnClick
//               />
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </Layout>
//   );
// };

// export default Customers;

// import { useState, useEffect, useMemo } from 'react';
// import Layout from '@/components/Layout';
// import { DataGrid, GridColDef, GridValueFormatter  } from '@mui/x-data-grid';
// import { Card, CardContent, CardHeader } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import { Search } from 'lucide-react';
// import { useToast } from '@/hooks/use-toast';

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbxj5RuhBKDMWAW0VeIf04ecW4pCaZomhHUtbDf4GZq5bIPaGBkggn1rn6nf8myo2QtZ/exec';

// interface Customer {
//   customerId: string;
//   name: string;
//   phone: string;
//   email: string;
//   idNumber: string;
//   createdAt: string;
// }

// /** ✅ Handles dd/mm/yyyy, yyyy-mm-dd, and ISO date formats */
// function parseDateString(value: string): string {
//   if (!value) return '';

//   // Try ISO or direct date parsing first
//   const isoParsed = new Date(value);
//   if (!isNaN(isoParsed.getTime())) {
//     return isoParsed.toLocaleDateString('en-GB'); // Use en-GB for dd/mm/yyyy format
//   }

//   // Fallback: handle dd/mm/yyyy or dd/mm/yyyy hh:mm:ss
//   const match = value.match(
//     /^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}):(\d{2}))?/
//   );
//   if (match) {
//     const [, dd, mm, yyyy, hh = '00', min = '00', ss = '00'] = match;
//     const d = new Date(
//       Number(yyyy),
//       Number(mm) - 1,
//       Number(dd),
//       Number(hh),
//       Number(min),
//       Number(ss)
//     );
//     if (!isNaN(d.getTime())) return d.toLocaleDateString('en-GB');
//   }

//   // Fallback: yyyy-mm-dd
//   const iso = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
//   if (iso) {
//     const [, yyyy, mm, dd] = iso;
//     const d = new Date(Number(yyyy), Number(mm) - 1, Number(dd));
//     if (!isNaN(d.getTime())) return d.toLocaleDateString('en-GB');
//   }

//   return value;
// }

// const Customers = () => {
//   const { toast } = useToast();
//   const [currentUser] = useState<any>(() => {
//     try {
//       return JSON.parse(localStorage.getItem('currentUser') || '{}');
//     } catch {
//       return {};
//     }
//   });
//   const spreadsheetId = currentUser?.spreadsheetId;

//   const [customers, setCustomers] = useState<Customer[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');

//   const loadScript = (src: string) =>
//     new Promise<any>((resolve, reject) => {
//       const callbackName = 'cb_' + Date.now();
//       (window as any)[callbackName] = (data: any) => {
//         resolve(data);
//         delete (window as any)[callbackName];
//         const script = document.getElementById(callbackName);
//         if (script && script.parentNode) script.parentNode.removeChild(script);
//       };
//       const script = document.createElement('script');
//       script.src =
//         src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
//       script.id = callbackName;
//       script.onerror = () => {
//         reject(new Error('Failed to load script'));
//         delete (window as any)[callbackName];
//         if (script && script.parentNode) script.parentNode.removeChild(script);
//       };
//       document.body.appendChild(script);
//     });

//   useEffect(() => {
//     if (!spreadsheetId) {
//       console.log('No spreadsheetId found');
//       return;
//     }
    
//     console.log('Loading customers for spreadsheet:', spreadsheetId);
    
//     (async () => {
//       try {
//         const custRes = await loadScript(
//           `${APPS_SCRIPT_URL}?action=getCustomers&spreadsheetid=${encodeURIComponent(
//             spreadsheetId
//           )}`
//         );

//         console.log('Raw API response:', custRes);
//         console.log('Loaded raw customers:', custRes.customers);

//         if (Array.isArray(custRes.customers)) {
//           const normalized = custRes.customers.map((c: any, i: number) => {
//             const createdAt =
//               c.createdAt ||
//               c.CreatedAt ||
//               c.created_at ||
//               c['Created At'] ||
//               '';

//             console.log(`Customer ${i}:`, {
//               raw: c,
//               createdAtRaw: createdAt,
//               parsed: parseDateString(createdAt)
//             });

//             return {
//               customerId: c.customerId || c.id || `CUST-${i + 1}`,
//               name: c.name || '',
//               phone: c.phone ? String(c.phone) : '',
//               email: c.email || '',
//               idNumber: c.idNumber || '',
//               createdAt: parseDateString(createdAt),
//             } as Customer;
//           });

//           console.log('Normalized customers:', normalized);
//           setCustomers(normalized);
//         } else {
//           console.warn('Customers data is not an array:', custRes.customers);
//           setCustomers([]);
//         }
//       } catch (err) {
//         console.error('Error loading customers:', err);
//         toast({
//           title: 'Error',
//           description: 'Failed to load customer data',
//           variant: 'destructive',
//         });
//       }
//     })();
//   }, [spreadsheetId, toast]);

//   const filteredCustomers = useMemo(() => {
//     const term = searchTerm.toLowerCase();
//     return customers.filter(
//       (c) =>
//         (c.name || '').toLowerCase().includes(term) ||
//         (c.phone || '').includes(term) ||
//         (c.email || '').toLowerCase().includes(term) ||
//         (c.idNumber || '').toLowerCase().includes(term)
//     );
//   }, [customers, searchTerm]);

//   const columns: GridColDef<Customer>[] = [
//   { 
//     field: 'customerId', 
//     headerName: 'Customer ID', 
//     width: 180 
//   },
//   { 
//     field: 'name', 
//     headerName: 'Name', 
//     width: 200 
//   },
//   { 
//     field: 'phone', 
//     headerName: 'Phone', 
//     width: 150 
//   },
//   { 
//     field: 'email', 
//     headerName: 'Email', 
//     width: 220 
//   },
//   { 
//     field: 'idNumber', 
//     headerName: 'ID Number', 
//     width: 160 
//   },
//   {
//     field: 'createdAt',
//     headerName: 'Joined On',
//     width: 180,
//     // Use renderCell for maximum control
//     renderCell: (params) => {
//       // Direct access to the row data
//       const dateValue = params.row.createdAt;
//       console.log('📅 RenderCell - Date value:', dateValue);
      
//       return (
//         <div className="w-full h-full flex items-center justify-start">
//           {dateValue || 'No date'}
//         </div>
//       );
//     },
//   },
// ];

//   return (
//     <Layout>
//       <div className="space-y-6">
//         <div>
//           <h1 className="text-3xl font-bold">Customer Management</h1>
//           <p className="text-muted-foreground mt-1">
//             View and manage customer information
//           </p>
//         </div>
//         <Card>
//           <CardHeader>
//             <div className="relative flex-1 max-w-md">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
//               <Input
//                 placeholder="Search customers..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="pl-10"
//               />
//             </div>
//           </CardHeader>
//           <CardContent>
//             <div style={{ height: 600, width: '100%' }}>
//               <DataGrid
//                 rows={filteredCustomers}
//                 columns={columns}
//                 getRowId={(row) => row.customerId}
//                 initialState={{
//                   pagination: { paginationModel: { page: 0, pageSize: 10 } },
//                 }}
//                 pageSizeOptions={[5, 10, 25]}
//                 disableRowSelectionOnClick
//                 // ✅ Add debugging to see actual data in grid
//                 onStateChange={(state) => {
//                   // console.log('DataGrid state:', state);
//                 }}
//               />
//             </div>
//           </CardContent>
//         </Card>
        
//         {/* ✅ Debug section to see raw data */}
//         {/* <Card className="mt-4">
//           <CardHeader>
//             <h3 className="text-lg font-semibold">Debug Info</h3>
//           </CardHeader>
//           <CardContent>
//             <div className="text-sm">
//               <p><strong>Total Customers:</strong> {customers.length}</p>
//               <p><strong>Filtered Customers:</strong> {filteredCustomers.length}</p>
//               <p><strong>Sample Customer:</strong></p>
//               <pre className="bg-gray-100 p-2 rounded mt-2">
//                 {JSON.stringify(customers[0] || 'No data', null, 2)}
//               </pre>
//             </div>
//           </CardContent>
//         </Card> */}
//       </div>
//     </Layout>
//   );
// };

// export default Customers;




import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from '@/components/Layout';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxj5RuhBKDMWAW0VeIf04ecW4pCaZomhHUtbDf4GZq5bIPaGBkggn1rn6nf8myo2QtZ/exec';

interface Customer {
  customerId: string;
  name: string;
  phone: string;
  email: string;
  idNumber: string;
  createdAt: string;
}

/** ✅ Handles dd/mm/yyyy, yyyy-mm-dd, and ISO date formats */
function parseDateString(value: string): string {
  if (!value) return '';

  const isoParsed = new Date(value);
  if (!isNaN(isoParsed.getTime())) {
    return isoParsed.toLocaleDateString('en-GB');
  }

  const match = value.match(
    /^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}):(\d{2}))?/
  );
  if (match) {
    const [, dd, mm, yyyy, hh = '00', min = '00', ss = '00'] = match;
    const d = new Date(
      Number(yyyy),
      Number(mm) - 1,
      Number(dd),
      Number(hh),
      Number(min),
      Number(ss)
    );
    if (!isNaN(d.getTime())) return d.toLocaleDateString('en-GB');
  }

  const iso = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) {
    const [, yyyy, mm, dd] = iso;
    const d = new Date(Number(yyyy), Number(mm) - 1, Number(dd));
    if (!isNaN(d.getTime())) return d.toLocaleDateString('en-GB');
  }

  return value;
}

const Customers = () => {
  const { toast } = useToast();
  const [currentUser] = useState<any>(() => {
    try {
      return JSON.parse(localStorage.getItem('currentUser') || '{}');
    } catch {
      return {};
    }
  });
  const spreadsheetId = currentUser?.spreadsheetId;

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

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
      script.src =
        src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
      script.id = callbackName;
      script.onerror = () => {
        reject(new Error('Failed to load script'));
        delete (window as any)[callbackName];
        if (script && script.parentNode) script.parentNode.removeChild(script);
      };
      document.body.appendChild(script);
    });

  useEffect(() => {
    if (!spreadsheetId) {
      console.log('No spreadsheetId found');
      return;
    }

    (async () => {
      setLoading(true);
      try {
        const custRes = await loadScript(
          `${APPS_SCRIPT_URL}?action=getCustomers&spreadsheetid=${encodeURIComponent(
            spreadsheetId
          )}`
        );

        if (Array.isArray(custRes.customers)) {
          const normalized = custRes.customers.map((c: any, i: number) => {
            const createdAt =
              c.createdAt ||
              c.CreatedAt ||
              c.created_at ||
              c['Created At'] ||
              '';

            return {
              customerId: c.customerId || c.id || `CUST-${i + 1}`,
              name: c.name || '',
              phone: c.phone ? String(c.phone) : '',
              email: c.email || '',
              idNumber: c.idNumber || '',
              createdAt: parseDateString(createdAt),
            } as Customer;
          });

          setCustomers(normalized);
        } else {
          setCustomers([]);
        }
      } catch (err) {
        console.error('Error loading customers:', err);
        toast({
          title: 'Error',
          description: 'Failed to load customer data',
          variant: 'destructive',
        });
      } finally {
        setLoading(false);
      }
    })();
  }, [spreadsheetId, toast]);

  const filteredCustomers = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return customers.filter(
      (c) =>
        (c.name || '').toLowerCase().includes(term) ||
        (c.phone || '').includes(term) ||
        (c.email || '').toLowerCase().includes(term) ||
        (c.idNumber || '').toLowerCase().includes(term)
    );
  }, [customers, searchTerm]);

  const columns: GridColDef<Customer>[] = [
    { field: 'customerId', headerName: 'Customer ID', width: 180 },
    { field: 'name', headerName: 'Name', width: 200 },
    { field: 'phone', headerName: 'Phone', width: 150 },
    { field: 'email', headerName: 'Email', width: 220 },
    { field: 'idNumber', headerName: 'ID Number', width: 160 },
    {
      field: 'createdAt',
      headerName: 'Joined On',
      width: 180,
      renderCell: (params) => {
        const dateValue = params.row.createdAt;
        return (
          <div className="w-full h-full flex items-center justify-start">
            {dateValue || '—'}
          </div>
        );
      },
    },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Customer Management</h1>
          <p className="text-muted-foreground mt-1">
            View and manage customer information
          </p>
        </div>

        <Card>
          <CardHeader>
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>

          <CardContent className="relative min-h-[600px] flex items-center justify-center">
            {/* 🌀 Loading Animation */}
            {loading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/70 backdrop-blur-sm z-10">
                <Loader2 className="w-10 h-10 animate-spin text-primary mb-3" />
                <p className="text-muted-foreground font-medium text-base">
                  Loading customer data...
                </p>
              </div>
            )}

            {/* ✨ Fade-in Data Table */}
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
                    rows={filteredCustomers}
                    columns={columns}
                    getRowId={(row) => row.customerId}
                    initialState={{
                      pagination: {
                        paginationModel: { page: 0, pageSize: 10 },
                      },
                    }}
                    pageSizeOptions={[5, 10, 25]}
                    disableRowSelectionOnClick
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Customers;


// import { useState, useEffect, useMemo } from 'react';
// import Layout from '@/components/Layout';
// import { DataGrid, GridColDef, GridCellParams } from '@mui/x-data-grid';
// import { Card, CardContent, CardHeader } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import { Search } from 'lucide-react';
// import { useToast } from '@/hooks/use-toast';

// const APPS_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycby8t4m1JH4kWcYHocS-7bKUOobQTkGakt5kzTdC7rl_TTUJW5Z5AGDavj8WQP65Dcmz/exec';

// interface Customer {
//   customerId: string;
//   name: string;
//   phone: string;
//   email: string;
//   idNumber: string;
//   createdAt: string;
// }

// /** ✅ Handles dd/mm/yyyy, yyyy-mm-dd, and ISO date formats */
// function parseDateString(value: string): string {
//   if (!value) return '';

//   // Try ISO or direct date parsing first
//   const isoParsed = new Date(value);
//   if (!isNaN(isoParsed.getTime())) {
//     return isoParsed.toLocaleDateString();
//   }

//   // Fallback: handle dd/mm/yyyy or dd/mm/yyyy hh:mm:ss
//   const match = value.match(
//     /^(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}):(\d{2}))?/
//   );
//   if (match) {
//     const [, dd, mm, yyyy, hh = '00', min = '00', ss = '00'] = match;
//     const d = new Date(
//       Number(yyyy),
//       Number(mm) - 1,
//       Number(dd),
//       Number(hh),
//       Number(min),
//       Number(ss)
//     );
//     if (!isNaN(d.getTime())) return d.toLocaleDateString();
//   }

//   // Fallback: yyyy-mm-dd
//   const iso = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
//   if (iso) {
//     const [, yyyy, mm, dd] = iso;
//     const d = new Date(Number(yyyy), Number(mm) - 1, Number(dd));
//     if (!isNaN(d.getTime())) return d.toLocaleDateString();
//   }

//   return value;
// }

// const Customers = () => {
//   const { toast } = useToast();
//   const [currentUser] = useState<any>(() => {
//     try {
//       return JSON.parse(localStorage.getItem('currentUser') || '{}');
//     } catch {
//       return {};
//     }
//   });
//   const spreadsheetId = currentUser?.spreadsheetId;

//   const [customers, setCustomers] = useState<Customer[]>([]);
//   const [searchTerm, setSearchTerm] = useState('');

//   const loadScript = (src: string) =>
//     new Promise<any>((resolve, reject) => {
//       const callbackName = 'cb_' + Date.now();
//       (window as any)[callbackName] = (data: any) => {
//         resolve(data);
//         delete (window as any)[callbackName];
//         if (script && script.parentNode) script.parentNode.removeChild(script);
//       };
//       const script = document.createElement('script');
//       script.src =
//         src + (src.includes('?') ? '&' : '?') + 'callback=' + callbackName;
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
//         const custRes = await loadScript(
//           `${APPS_SCRIPT_URL}?action=getCustomers&spreadsheetid=${encodeURIComponent(
//             spreadsheetId
//           )}`
//         );

//         console.log('Loaded raw customers:', custRes.customers);

//         if (Array.isArray(custRes.customers)) {
//           const normalized = custRes.customers.map((c, i) => {
//             const createdAt =
//               c.createdAt ||
//               c.CreatedAt ||
//               c.created_at ||
//               c['Created At'] ||
//               '';

//             return {
//               customerId: c.customerId || c.id || `CUST-${i + 1}`,
//               name: c.name || '',
//               phone: c.phone ? String(c.phone) : '',
//               email: c.email || '',
//               idNumber: c.idNumber || '',
//               createdAt: parseDateString(createdAt),
//             } as Customer;
//           });

//           console.log('Normalized customers:', normalized);
//           setCustomers(normalized);
//         } else {
//           setCustomers([]);
//         }
//       } catch (err) {
//         console.error('Error loading customers:', err);
//         toast({
//           title: 'Error',
//           description: 'Failed to load customer data',
//           variant: 'destructive',
//         });
//       }
//     })();
//   }, [spreadsheetId, toast]);

//   const filteredCustomers = useMemo(() => {
//     const term = searchTerm.toLowerCase();
//     return customers.filter(
//       (c) =>
//         (c.name || '').toLowerCase().includes(term) ||
//         (c.phone || '').includes(term) ||
//         (c.email || '').toLowerCase().includes(term) ||
//         (c.idNumber || '').toLowerCase().includes(term)
//     );
//   }, [customers, searchTerm]);

//   const columns: GridColDef<Customer>[] = [
//     { field: 'customerId', headerName: 'Customer ID', width: 180 },
//     { field: 'name', headerName: 'Name', width: 200 },
//     { field: 'phone', headerName: 'Phone', width: 150 },
//     { field: 'email', headerName: 'Email', width: 220 },
//     { field: 'idNumber', headerName: 'ID Number', width: 160 },
//     {
//       field: 'createdAt',
//       headerName: 'Joined On',
//       width: 180,
//       valueFormatter: (params: GridCellParams) =>
//         parseDateString(String(params.value || '')),
//     },
//   ];

//   return (
//     <Layout>
//       <div className="space-y-6">
//         <div>
//           <h1 className="text-3xl font-bold">Customer Management</h1>
//           <p className="text-muted-foreground mt-1">
//             View and manage customer information
//           </p>
//         </div>
//         <Card>
//           <CardHeader>
//             <div className="relative flex-1 max-w-md">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
//               <Input
//                 placeholder="Search..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="pl-10"
//               />
//             </div>
//           </CardHeader>
//           <CardContent>
//             <div style={{ height: 600, width: '100%' }}>
//               <DataGrid
//                 rows={filteredCustomers}
//                 columns={columns}
//                 getRowId={(row) => row.customerId}
//                 initialState={{
//                   pagination: { paginationModel: { page: 0, pageSize: 10 } },
//                 }}
//                 pageSizeOptions={[5, 10, 25]}
//                 disableRowSelectionOnClick
//               />
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </Layout>
//   );
// };

// export default Customers;
