// import { useState } from 'react';
// import { getCurrentUser, addRoom } from '@/lib/storage';
// import { Room } from '@/types/hotel';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';
// import { Checkbox } from '@/components/ui/checkbox';

// interface AddRoomModalProps {
//   open: boolean;
//   onClose: () => void;
// }

// const AddRoomModal = ({ open, onClose }: AddRoomModalProps) => {
//   const { toast } = useToast();
//   const currentUser = getCurrentUser();
//   const [formData, setFormData] = useState({
//     roomNumber: '',
//     roomType: '',
//     floor: 1,
//     basePrice: 0,
//   });

//   const availableAmenities = ['AC', 'WiFi', 'TV', 'Mini Bar', 'Room Service', 'Jacuzzi', 'Balcony', 'Sea View'];
//   const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!currentUser) return;

//     const newRoom: Room = {
//       id: Date.now().toString(),
//       hotelId: currentUser.id,
//       roomNumber: formData.roomNumber,
//       roomType: formData.roomType,
//       floor: formData.floor,
//       basePrice: formData.basePrice,
//       amenities: selectedAmenities,
//       status: 'available',
//     };

//     addRoom(newRoom);

//     toast({
//       title: 'Room Added',
//       description: `Room ${formData.roomNumber} has been added successfully!`,
//     });

//     onClose();
//     setFormData({
//       roomNumber: '',
//       roomType: '',
//       floor: 1,
//       basePrice: 0,
//     });
//     setSelectedAmenities([]);
//   };

//   const handleChange = (field: string, value: string | number) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//   };

//   const toggleAmenity = (amenity: string) => {
//     setSelectedAmenities(prev =>
//       prev.includes(amenity)
//         ? prev.filter(a => a !== amenity)
//         : [...prev, amenity]
//     );
//   };

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Add New Room</DialogTitle>
//           <DialogDescription>Fill in the details to add a new room</DialogDescription>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="roomNumber">Room Number *</Label>
//               <Input
//                 id="roomNumber"
//                 value={formData.roomNumber}
//                 onChange={(e) => handleChange('roomNumber', e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="roomType">Room Type *</Label>
//               <Input
//                 id="roomType"
//                 value={formData.roomType}
//                 onChange={(e) => handleChange('roomType', e.target.value)}
//                 placeholder="e.g., Deluxe, Suite, Standard"
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="floor">Floor *</Label>
//               <Input
//                 id="floor"
//                 type="number"
//                 min="0"
//                 value={formData.floor}
//                 onChange={(e) => handleChange('floor', Number(e.target.value))}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="basePrice">Base Price (₹) *</Label>
//               <Input
//                 id="basePrice"
//                 type="number"
//                 min="0"
//                 value={formData.basePrice}
//                 onChange={(e) => handleChange('basePrice', Number(e.target.value))}
//                 required
//               />
//             </div>
//           </div>

//           <div className="space-y-3">
//             <Label>Amenities</Label>
//             <div className="grid grid-cols-2 gap-3">
//               {availableAmenities.map((amenity) => (
//                 <div key={amenity} className="flex items-center space-x-2">
//                   <Checkbox
//                     id={amenity}
//                     checked={selectedAmenities.includes(amenity)}
//                     onCheckedChange={() => toggleAmenity(amenity)}
//                   />
//                   <label
//                     htmlFor={amenity}
//                     className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
//                   >
//                     {amenity}
//                   </label>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="flex gap-3 justify-end pt-4">
//             <Button type="button" variant="outline" onClick={onClose}>
//               Cancel
//             </Button>
//             <Button type="submit">Add Room</Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default AddRoomModal;



// import { useState } from 'react';
// import { getCurrentUser } from '@/lib/storage';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';
// import { Checkbox } from '@/components/ui/checkbox';

// interface AddRoomModalProps {
//   open: boolean;
//   onClose: () => void;
// }

// const GOOGLE_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbw20hMrOa5-I0vlvaW6opv6jLjj2eiR5lpIGqq8veXV34WaBKkE_wCc1GJJxJQ02M9B/exec'; // ✅ your deployed Apps Script URL

// const spreadsheetIdCandidates = [
//   'spreadsheetId',
//   'hotelSpreadsheetId',
//   'sheetId',
//   'hotelSheetId',
//   'id',
//   'hotelId',
// ];

// function getSpreadsheetIdFromUser(user: any): string | null {
//   for (const key of spreadsheetIdCandidates) {
//     if (user && typeof user[key] === 'string' && user[key].length > 8) {
//       return user[key];
//     }
//   }
//   return null;
// }

// // ---------- JSONP helper ----------
// function jsonpRequest(url: string): Promise<any> {
//   return new Promise((resolve, reject) => {
//     const callbackName = 'jsonp_callback_' + Math.round(100000 * Math.random());
//     (window as any)[callbackName] = function (data: any) {
//       delete (window as any)[callbackName];
//       document.body.removeChild(script);
//       resolve(data);
//     };

//     const script = document.createElement('script');
//     script.src = `${url}&callback=${callbackName}`;
//     script.onerror = reject;
//     document.body.appendChild(script);
//   });
// }

// const AddRoomModal = ({ open, onClose }: AddRoomModalProps) => {
//   const { toast } = useToast();
//   const currentUser = getCurrentUser();

//   const [formData, setFormData] = useState({
//     roomNumber: '',
//     roomType: '',
//     floor: 1,
//     basePrice: 0,
//   });

//   const availableAmenities = [
//     'AC',
//     'WiFi',
//     'TV',
//     'Mini Bar',
//     'Room Service',
//     'Jacuzzi',
//     'Balcony',
//     'Sea View',
//   ];

//   const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     const spreadsheetId = getSpreadsheetIdFromUser(currentUser);
//     if (!spreadsheetId) {
//       toast({
//         title: 'User Error',
//         description:
//           'Could not find spreadsheet ID in user profile. Please check login user object and storage logic.',
//         variant: 'destructive',
//       });
//       return;
//     }
//     setLoading(true);

//     const params = new URLSearchParams({
//       action: 'addroom',
//       spreadsheetid: spreadsheetId,
//       number: formData.roomNumber,
//       type: formData.roomType,
//       floor: String(formData.floor),
//       price: String(formData.basePrice),
//       amenities: selectedAmenities.join(','),
//     });

//     try {
//       const result = await jsonpRequest(`${GOOGLE_SCRIPT_URL}?${params.toString()}`);
//       if (result.success) {
//         toast({
//           title: 'Room Added',
//           description: `Room ${formData.roomNumber} has been added successfully!`,
//         });
//         onClose();
//         setFormData({ roomNumber: '', roomType: '', floor: 1, basePrice: 0 });
//         setSelectedAmenities([]);
//       } else {
//         toast({
//           title: 'Error adding room',
//           description: result.message || result.error,
//           variant: 'destructive',
//         });
//       }
//     } catch (err: any) {
//       toast({
//         title: 'Server Error',
//         description: err.message || 'Failed to add room.',
//         variant: 'destructive',
//       });
//     }
//     setLoading(false);
//   };

//   const handleChange = (field: string, value: string | number) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//   };

//   const toggleAmenity = (amenity: string) => {
//     setSelectedAmenities((prev) =>
//       prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
//     );
//   };

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Add New Room</DialogTitle>
//           <DialogDescription>Fill in the details to add a new room</DialogDescription>
//         </DialogHeader>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="roomNumber">Room Number *</Label>
//               <Input
//                 id="roomNumber"
//                 value={formData.roomNumber}
//                 onChange={(e) => handleChange('roomNumber', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="roomType">Room Type *</Label>
//               <Input
//                 id="roomType"
//                 value={formData.roomType}
//                 onChange={(e) => handleChange('roomType', e.target.value)}
//                 placeholder="e.g., Deluxe, Suite, Standard"
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="floor">Floor *</Label>
//               <Input
//                 id="floor"
//                 type="number"
//                 min="0"
//                 value={formData.floor}
//                 onChange={(e) => handleChange('floor', Number(e.target.value))}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="basePrice">Base Price (₹) *</Label>
//               <Input
//                 id="basePrice"
//                 type="number"
//                 min="0"
//                 value={formData.basePrice}
//                 onChange={(e) => handleChange('basePrice', Number(e.target.value))}
//                 required
//               />
//             </div>
//           </div>
//           <div className="space-y-3">
//             <Label>Amenities</Label>
//             <div className="grid grid-cols-2 gap-3">
//               {availableAmenities.map((amenity) => (
//                 <div key={amenity} className="flex items-center space-x-2">
//                   <Checkbox
//                     id={amenity}
//                     checked={selectedAmenities.includes(amenity)}
//                     onCheckedChange={() => toggleAmenity(amenity)}
//                   />
//                   <label
//                     htmlFor={amenity}
//                     className="text-sm font-medium leading-none cursor-pointer"
//                   >
//                     {amenity}
//                   </label>
//                 </div>
//               ))}
//             </div>
//           </div>
//           <div className="flex gap-3 justify-end pt-4">
//             <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
//               Cancel
//             </Button>
//             <Button type="submit" disabled={loading}>
//               {loading ? 'Adding...' : 'Add Room'}
//             </Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default AddRoomModal;


// import { useState } from 'react';
// import { getCurrentUser } from '@/lib/storage';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';
// import { Checkbox } from '@/components/ui/checkbox';

// interface AddRoomModalProps {
//   open: boolean;
//   onClose: () => void;
//   onRoomAdded?: () => Promise<void>; // ✅ optional callback after room added
// }

// const GOOGLE_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbwxjqFqIwnnt8n6f9mhlTIFwaWi0bW2VMQE2vGcn19Frf5D6XQ-J1naegCcwCKvwcEJ/exec';

// const spreadsheetIdCandidates = [
//   'spreadsheetId',
//   'hotelSpreadsheetId',
//   'sheetId',
//   'hotelSheetId',
//   'id',
//   'hotelId',
// ];

// function getSpreadsheetIdFromUser(user: any): string | null {
//   for (const key of spreadsheetIdCandidates) {
//     if (user && typeof user[key] === 'string' && user[key].length > 8) {
//       return user[key];
//     }
//   }
//   return null;
// }

// function jsonpRequest(url: string): Promise<any> {
//   return new Promise((resolve, reject) => {
//     const callbackName = 'jsonp_callback_' + Math.round(100000 * Math.random());
//     (window as any)[callbackName] = function (data: any) {
//       delete (window as any)[callbackName];
//       document.body.removeChild(script);
//       resolve(data);
//     };

//     const script = document.createElement('script');
//     script.src = `${url}&callback=${callbackName}`;
//     script.onerror = reject;
//     document.body.appendChild(script);
//   });
// }

// const AddRoomModal = ({ open, onClose, onRoomAdded }: AddRoomModalProps) => {
//   const { toast } = useToast();
//   const currentUser = getCurrentUser();

//   const [formData, setFormData] = useState({
//     roomNumber: '',
//     roomType: '',
//     floor: 1,
//     basePrice: 0,
//   });

//   const availableAmenities = [
//     'AC',
//     'WiFi',
//     'TV',
//     'Mini Bar',
//     'Room Service',
//     'Jacuzzi',
//     'Balcony',
//     'Sea View',
//   ];

//   const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     const spreadsheetId = getSpreadsheetIdFromUser(currentUser);
//     if (!spreadsheetId) {
//       toast({
//         title: 'User Error',
//         description:
//           'Could not find spreadsheet ID in user profile. Please check login user object and storage logic.',
//         variant: 'destructive',
//       });
//       return;
//     }
//     setLoading(true);

//     const params = new URLSearchParams({
//       action: 'addroom',
//       spreadsheetid: spreadsheetId,
//       number: formData.roomNumber,
//       type: formData.roomType,
//       floor: String(formData.floor),
//       price: String(formData.basePrice),
//       amenities: selectedAmenities.join(','),
//     });

//     try {
//       const result = await jsonpRequest(`${GOOGLE_SCRIPT_URL}?${params.toString()}`);
//       if (result.success) {
//         toast({
//           title: 'Room Added',
//           description: `Room ${formData.roomNumber} has been added successfully!`,
//         });
//         onClose();
//         setFormData({ roomNumber: '', roomType: '', floor: 1, basePrice: 0 });
//         setSelectedAmenities([]);
//         if (onRoomAdded) await onRoomAdded(); // ✅ call the callback
//       } else {
//         toast({
//           title: 'Error adding room',
//           description: result.message || result.error,
//           variant: 'destructive',
//         });
//       }
//     } catch (err: any) {
//       toast({
//         title: 'Server Error',
//         description: err.message || 'Failed to add room.',
//         variant: 'destructive',
//       });
//     }
//     setLoading(false);
//   };

//   const handleChange = (field: string, value: string | number) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//   };

//   const toggleAmenity = (amenity: string) => {
//     setSelectedAmenities((prev) =>
//       prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
//     );
//   };

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Add New Room</DialogTitle>
//           <DialogDescription>Fill in the details to add a new room</DialogDescription>
//         </DialogHeader>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="roomNumber">Room Number *</Label>
//               <Input
//                 id="roomNumber"
//                 value={formData.roomNumber}
//                 onChange={(e) => handleChange('roomNumber', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="roomType">Room Type *</Label>
//               <Input
//                 id="roomType"
//                 value={formData.roomType}
//                 onChange={(e) => handleChange('roomType', e.target.value)}
//                 placeholder="e.g., Deluxe, Suite, Standard"
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="floor">Floor *</Label>
//               <Input
//                 id="floor"
//                 type="number"
//                 min="0"
//                 value={formData.floor}
//                 onChange={(e) => handleChange('floor', Number(e.target.value))}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="basePrice">Base Price (₹) *</Label>
//               <Input
//                 id="basePrice"
//                 type="number"
//                 min="0"
//                 value={formData.basePrice}
//                 onChange={(e) => handleChange('basePrice', Number(e.target.value))}
//                 required
//               />
//             </div>
//           </div>
//           <div className="space-y-3">
//             <Label>Amenities</Label>
//             <div className="grid grid-cols-2 gap-3">
//               {availableAmenities.map((amenity) => (
//                 <div key={amenity} className="flex items-center space-x-2">
//                   <Checkbox
//                     id={amenity}
//                     checked={selectedAmenities.includes(amenity)}
//                     onCheckedChange={() => toggleAmenity(amenity)}
//                   />
//                   <label
//                     htmlFor={amenity}
//                     className="text-sm font-medium leading-none cursor-pointer"
//                   >
//                     {amenity}
//                   </label>
//                 </div>
//               ))}
//             </div>
//           </div>
//           <div className="flex gap-3 justify-end pt-4">
//             <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
//               Cancel
//             </Button>
//             <Button type="submit" disabled={loading}>
//               {loading ? 'Adding...' : 'Add Room'}
//             </Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default AddRoomModal;

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Checkbox } from '@/components/ui/checkbox';

export interface AddRoomModalProps {
  open: boolean;
  onClose: () => void;
  spreadsheetId: string;
  onRoomAdded?: () => Promise<void>;
}

const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbxj5RuhBKDMWAW0VeIf04ecW4pCaZomhHUtbDf4GZq5bIPaGBkggn1rn6nf8myo2QtZ/exec';

function jsonpRequest(url: string): Promise<any> {
  return new Promise((resolve, reject) => {
    const callbackName = 'jsonp_callback_' + Math.round(100000 * Math.random());
    (window as any)[callbackName] = function (data: any) {
      delete (window as any)[callbackName];
      document.body.removeChild(script);
      resolve(data);
    };

    const script = document.createElement('script');
    script.src = `${url}&callback=${callbackName}`;
    script.onerror = () => {
      delete (window as any)[callbackName];
      document.body.removeChild(script);
      reject(new Error('Network request failed'));
    };
    document.body.appendChild(script);
  });
}

const AddRoomModal = ({ open, onClose, spreadsheetId, onRoomAdded }: AddRoomModalProps) => {
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    roomNumber: '',
    roomType: '',
    floor: 1,
    basePrice: 0,
  });

  const availableAmenities = [
    'AC',
    'WiFi',
    'TV',
    'Mini Bar',
    'Room Service',
    'Jacuzzi',
    'Balcony',
    'Sea View',
  ];

  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setFormData({ roomNumber: '', roomType: '', floor: 1, basePrice: 0 });
    setSelectedAmenities([]);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.roomNumber.trim()) {
      toast({
        title: 'Validation Error',
        description: 'Room number is required',
        variant: 'destructive',
      });
      return;
    }

    if (formData.basePrice < 0) {
      toast({
        title: 'Validation Error',
        description: 'Price cannot be negative',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);

    const params = new URLSearchParams({
      action: 'addroom',
      spreadsheetid: spreadsheetId,
      number: formData.roomNumber.trim(),
      type: formData.roomType.trim(),
      floor: String(formData.floor),
      price: String(formData.basePrice),
      amenities: selectedAmenities.join(','),
    });

    try {
      const result = await jsonpRequest(`${GOOGLE_SCRIPT_URL}?${params.toString()}`);
      
      if (result.success) {
        toast({
          title: 'Room Added',
          description: `Room ${formData.roomNumber} has been added successfully!`,
        });
        resetForm();
        onClose();
        if (onRoomAdded) await onRoomAdded();
      } else {
        const errorMessage = result.message || result.error || 'Unknown error occurred';
        toast({
          title: 'Error adding room',
          description: errorMessage,
          variant: 'destructive',
        });
      }
    } catch (err: any) {
      console.error('Add room error:', err);
      toast({
        title: 'Network Error',
        description: 'Failed to connect to server. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Room</DialogTitle>
          <DialogDescription>Fill in the details to add a new room</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="roomNumber">Room Number *</Label>
              <Input
                id="roomNumber"
                value={formData.roomNumber}
                onChange={(e) => handleChange('roomNumber', e.target.value)}
                placeholder="e.g., 101, 201"
                required
                disabled={loading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="roomType">Room Type *</Label>
              <Input
                id="roomType"
                value={formData.roomType}
                onChange={(e) => handleChange('roomType', e.target.value)}
                placeholder="e.g., Deluxe, Suite, Standard"
                required
                disabled={loading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="floor">Floor *</Label>
              <Input
                id="floor"
                type="number"
                min="0"
                value={formData.floor}
                onChange={(e) => handleChange('floor', Number(e.target.value))}
                required
                disabled={loading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="basePrice">Base Price (₹) *</Label>
              <Input
                id="basePrice"
                type="number"
                min="0"
                step="0.01"
                value={formData.basePrice}
                onChange={(e) => handleChange('basePrice', Number(e.target.value))}
                required
                disabled={loading}
              />
            </div>
          </div>
          <div className="space-y-3">
            <Label>Amenities</Label>
            <div className="grid grid-cols-2 gap-3">
              {availableAmenities.map((amenity) => (
                <div key={amenity} className="flex items-center space-x-2">
                  <Checkbox
                    id={amenity}
                    checked={selectedAmenities.includes(amenity)}
                    onCheckedChange={() => toggleAmenity(amenity)}
                    disabled={loading}
                  />
                  <label
                    htmlFor={amenity}
                    className="text-sm font-medium leading-none cursor-pointer"
                  >
                    {amenity}
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-3 justify-end pt-4">
            <Button type="button" variant="outline" onClick={handleClose} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Adding...' : 'Add Room'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddRoomModal;


// import { useState } from 'react';
// import { getCurrentUser } from '@/lib/storage';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from '@/components/ui/dialog';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';
// import { Checkbox } from '@/components/ui/checkbox';

// // ✅ Updated interface with spreadsheetId
// export interface AddRoomModalProps {
//   open: boolean;
//   onClose: () => void;
//   spreadsheetId: string; // required now
//   onRoomAdded?: () => Promise<void>; // optional callback after room added
// }

// const GOOGLE_SCRIPT_URL =
//   'https://script.google.com/macros/s/AKfycbzMQpfzvHOwLtXmvuKbcU4es2_zhDEKpvgSaBx0x8eqAIomcnQiYdOlUxSF3OoI9Omk/exec';

// function jsonpRequest(url: string): Promise<any> {
//   return new Promise((resolve, reject) => {
//     const callbackName = 'jsonp_callback_' + Math.round(100000 * Math.random());
//     (window as any)[callbackName] = function (data: any) {
//       delete (window as any)[callbackName];
//       document.body.removeChild(script);
//       resolve(data);
//     };

//     const script = document.createElement('script');
//     script.src = `${url}&callback=${callbackName}`;
//     script.onerror = reject;
//     document.body.appendChild(script);
//   });
// }

// const AddRoomModal = ({ open, onClose, spreadsheetId, onRoomAdded }: AddRoomModalProps) => {
//   const { toast } = useToast();

//   const [formData, setFormData] = useState({
//     roomNumber: '',
//     roomType: '',
//     floor: 1,
//     basePrice: 0,
//   });

//   const availableAmenities = [
//     'AC',
//     'WiFi',
//     'TV',
//     'Mini Bar',
//     'Room Service',
//     'Jacuzzi',
//     'Balcony',
//     'Sea View',
//   ];

//   const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);

//     const params = new URLSearchParams({
//       action: 'addroom',
//       spreadsheetid: spreadsheetId,
//       number: formData.roomNumber,
//       type: formData.roomType,
//       floor: String(formData.floor),
//       price: String(formData.basePrice),
//       amenities: selectedAmenities.join(','),
//     });

//     try {
//       const result = await jsonpRequest(`${GOOGLE_SCRIPT_URL}?${params.toString()}`);
//       if (result.success) {
//         toast({
//           title: 'Room Added',
//           description: `Room ${formData.roomNumber} has been added successfully!`,
//         });
//         onClose();
//         setFormData({ roomNumber: '', roomType: '', floor: 1, basePrice: 0 });
//         setSelectedAmenities([]);
//         if (onRoomAdded) await onRoomAdded();
//       } else {
//         toast({
//           title: 'Error adding room',
//           description: result.message || result.error,
//           variant: 'destructive',
//         });
//       }
//     } catch (err: any) {
//       toast({
//         title: 'Server Error',
//         description: err.message || 'Failed to add room.',
//         variant: 'destructive',
//       });
//     }
//     setLoading(false);
//   };

//   const handleChange = (field: string, value: string | number) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//   };

//   const toggleAmenity = (amenity: string) => {
//     setSelectedAmenities((prev) =>
//       prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
//     );
//   };

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Add New Room</DialogTitle>
//           <DialogDescription>Fill in the details to add a new room</DialogDescription>
//         </DialogHeader>
//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="roomNumber">Room Number *</Label>
//               <Input
//                 id="roomNumber"
//                 value={formData.roomNumber}
//                 onChange={(e) => handleChange('roomNumber', e.target.value)}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="roomType">Room Type *</Label>
//               <Input
//                 id="roomType"
//                 value={formData.roomType}
//                 onChange={(e) => handleChange('roomType', e.target.value)}
//                 placeholder="e.g., Deluxe, Suite, Standard"
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="floor">Floor *</Label>
//               <Input
//                 id="floor"
//                 type="number"
//                 min="0"
//                 value={formData.floor}
//                 onChange={(e) => handleChange('floor', Number(e.target.value))}
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <Label htmlFor="basePrice">Base Price (₹) *</Label>
//               <Input
//                 id="basePrice"
//                 type="number"
//                 min="0"
//                 value={formData.basePrice}
//                 onChange={(e) => handleChange('basePrice', Number(e.target.value))}
//                 required
//               />
//             </div>
//           </div>
//           <div className="space-y-3">
//             <Label>Amenities</Label>
//             <div className="grid grid-cols-2 gap-3">
//               {availableAmenities.map((amenity) => (
//                 <div key={amenity} className="flex items-center space-x-2">
//                   <Checkbox
//                     id={amenity}
//                     checked={selectedAmenities.includes(amenity)}
//                     onCheckedChange={() => toggleAmenity(amenity)}
//                   />
//                   <label
//                     htmlFor={amenity}
//                     className="text-sm font-medium leading-none cursor-pointer"
//                   >
//                     {amenity}
//                   </label>
//                 </div>
//               ))}
//             </div>
//           </div>
//           <div className="flex gap-3 justify-end pt-4">
//             <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
//               Cancel
//             </Button>
//             <Button type="submit" disabled={loading}>
//               {loading ? 'Adding...' : 'Add Room'}
//             </Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default AddRoomModal;
