// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { addHotel } from '@/lib/storage';
// import { Hotel } from '@/types/hotel';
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

// interface RegisterModalProps {
//   open: boolean;
//   onClose: () => void;
// }

// const RegisterModal = ({ open, onClose }: RegisterModalProps) => {
//   const navigate = useNavigate();
//   const { toast } = useToast();
//   const [formData, setFormData] = useState({
//     adminName: '',
//     username: '',
//     password: '',
//     hotelName: '',
//     email: '',
//     phone: '',
//     address: '',
//   });

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     const newHotel: Hotel = {
//       id: Date.now().toString(),
//       name: formData.hotelName,
//       email: formData.email,
//       phone: formData.phone,
//       address: formData.address,
//       gstPercentage: 12,
//       serviceChargePercentage: 10,
//       adminName: formData.adminName,
//       username: formData.username,
//       password: formData.password,
//       createdAt: new Date().toISOString(),
//     };

//     addHotel(newHotel);

//     toast({
//       title: 'Registration Successful',
//       description: `${formData.hotelName} has been registered successfully!`,
//     });

//     onClose();
//     setFormData({
//       adminName: '',
//       username: '',
//       password: '',
//       hotelName: '',
//       email: '',
//       phone: '',
//       address: '',
//     });
//   };

//   const handleChange = (field: string, value: string) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//   };

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Register New Hotel</DialogTitle>
//           <DialogDescription>
//             Fill in the details to create a new hotel account
//           </DialogDescription>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="adminName">Admin Name *</Label>
//               <Input
//                 id="adminName"
//                 value={formData.adminName}
//                 onChange={(e) => handleChange('adminName', e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="username">Username *</Label>
//               <Input
//                 id="username"
//                 value={formData.username}
//                 onChange={(e) => handleChange('username', e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="password">Password *</Label>
//               <Input
//                 id="password"
//                 type="password"
//                 value={formData.password}
//                 onChange={(e) => handleChange('password', e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="hotelName">Hotel Name *</Label>
//               <Input
//                 id="hotelName"
//                 value={formData.hotelName}
//                 onChange={(e) => handleChange('hotelName', e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="email">Email *</Label>
//               <Input
//                 id="email"
//                 type="email"
//                 value={formData.email}
//                 onChange={(e) => handleChange('email', e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="phone">Phone *</Label>
//               <Input
//                 id="phone"
//                 type="tel"
//                 value={formData.phone}
//                 onChange={(e) => handleChange('phone', e.target.value)}
//                 required
//               />
//             </div>
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="address">Address *</Label>
//             <Input
//               id="address"
//               value={formData.address}
//               onChange={(e) => handleChange('address', e.target.value)}
//               required
//             />
//           </div>

//           <div className="flex gap-3 justify-end pt-4">
//             <Button type="button" variant="outline" onClick={onClose}>
//               Cancel
//             </Button>
//             <Button type="submit">Register Hotel</Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default RegisterModal;


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { useToast } from "@/hooks/use-toast";

// interface RegisterModalProps {
//   open: boolean;
//   onClose: () => void;
// }

// const APPS_SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbx42sbAM8QfN_9dkCWFXJ_GNcSjMj_2PqyS8uY0hhu0DdkmU0jr_qm4Jg1bEzB2Hgkz/exec";

// const RegisterModal = ({ open, onClose }: RegisterModalProps) => {
//   const navigate = useNavigate();
//   const { toast } = useToast();

//   const [formData, setFormData] = useState({
//     adminName: "",
//     username: "",
//     password: "",
//     hotelName: "",
//     email: "",
//     phone: "",
//     address: "",
//   });

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     try {
//       const payload = {
//         action: "createHotel",
//         hotelName: formData.hotelName,
//         admin: {
//           username: formData.username,
//           password: formData.password,
//           role: "admin",
//           name: formData.adminName,
//           email: formData.email,
//           phone: formData.phone,
//         },
//       };

//       const res = await fetch(APPS_SCRIPT_URL, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const data = await res.json();

//       if (data.spreadsheetId) {
//         toast({
//           title: "Registration Successful",
//           description: `${formData.hotelName} has been created successfully!`,
//         });

//         onClose();
//         setFormData({
//           adminName: "",
//           username: "",
//           password: "",
//           hotelName: "",
//           email: "",
//           phone: "",
//           address: "",
//         });

//         // Redirect to login page
//         navigate("/");
//       } else {
//         throw new Error("Failed to create hotel");
//       }
//     } catch (err) {
//       console.error("Registration error:", err);
//       toast({
//         title: "Registration Failed",
//         description: "Something went wrong. Please try again.",
//         variant: "destructive",
//       });
//     }
//   };

//   const handleChange = (field: string, value: string) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//   };

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Register New Hotel</DialogTitle>
//           <DialogDescription>
//             Fill in the details to create a new hotel account
//           </DialogDescription>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <Label htmlFor="adminName">Admin Name *</Label>
//               <Input
//                 id="adminName"
//                 value={formData.adminName}
//                 onChange={(e) => handleChange("adminName", e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="username">Username *</Label>
//               <Input
//                 id="username"
//                 value={formData.username}
//                 onChange={(e) => handleChange("username", e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="password">Password *</Label>
//               <Input
//                 id="password"
//                 type="password"
//                 value={formData.password}
//                 onChange={(e) => handleChange("password", e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="hotelName">Hotel Name *</Label>
//               <Input
//                 id="hotelName"
//                 value={formData.hotelName}
//                 onChange={(e) => handleChange("hotelName", e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="email">Email *</Label>
//               <Input
//                 id="email"
//                 type="email"
//                 value={formData.email}
//                 onChange={(e) => handleChange("email", e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="phone">Phone *</Label>
//               <Input
//                 id="phone"
//                 type="tel"
//                 value={formData.phone}
//                 onChange={(e) => handleChange("phone", e.target.value)}
//                 required
//               />
//             </div>
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="address">Address *</Label>
//             <Input
//               id="address"
//               value={formData.address}
//               onChange={(e) => handleChange("address", e.target.value)}
//               required
//             />
//           </div>

//           <div className="flex gap-3 justify-end pt-4">
//             <Button type="button" variant="outline" onClick={onClose}>
//               Cancel
//             </Button>
//             <Button type="submit">Register Hotel</Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default RegisterModal;



// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { useToast } from "@/hooks/use-toast";

// interface RegisterModalProps {
//   open: boolean;
//   onClose: () => void;
// }

// const APPS_SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbw0wGsNmFVA80SNfBimlzXUvY_-TGvLd4xvFb-45etu20ZdezCX7rDXuQTkKERX2fQU/exec";

// // Helper for JSONP requests
// function jsonpRequest(url: string): Promise<any> {
//   return new Promise((resolve, reject) => {
//     const callbackName = "cb_" + Date.now();
//     (window as any)[callbackName] = (data: any) => {
//       resolve(data);
//       delete (window as any)[callbackName];
//       script.remove();
//     };
//     const script = document.createElement("script");
//     script.src = url + (url.includes("?") ? "&" : "?") + "callback=" + callbackName;
//     script.onerror = () => {
//       reject(new Error("Failed to load script"));
//       delete (window as any)[callbackName];
//       script.remove();
//     };
//     document.body.appendChild(script);
//   });
// }

// // Safely encode values for query strings
// const encodeValue = (val: unknown) => {
//   if (
//     typeof val === "string" ||
//     typeof val === "number" ||
//     typeof val === "boolean"
//   ) {
//     return encodeURIComponent(val.toString());
//   }
//   return "";
// };

// // Build query string from params with correct key casing
// const buildQueryString = (params: Record<string, unknown>): string => {
//   return Object.entries(params)
//     .map(([key, val]) => {
//       if (typeof val === "object" && val !== null) {
//         return Object.entries(val as Record<string, unknown>)
//           .map(([subKey, subVal]) => {
//             if (
//               typeof subVal === "string" ||
//               typeof subVal === "number" ||
//               typeof subVal === "boolean"
//             ) {
//               // Use bracket notation for nested keys, keep case as is
//               return (
//                 encodeURIComponent(`${key}[${subKey}]`) + "=" + encodeValue(subVal)
//               );
//             }
//             return "";
//           })
//           .filter(Boolean)
//           .join("&");
//       }
//       return encodeURIComponent(key) + "=" + encodeValue(val);
//     })
//     .filter(Boolean)
//     .join("&");
// };

// const RegisterModal = ({ open, onClose }: RegisterModalProps) => {
//   const navigate = useNavigate();
//   const { toast } = useToast();

//   const [formData, setFormData] = useState({
//     adminName: "",
//     username: "",
//     password: "",
//     hotelName: "",
//     email: "",
//     phone: "",
//     address: "",
//   });

//   const handleChange = (field: string, value: string) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     try {
//       const paramObj: Record<string, unknown> = {
//         action: "createHotel", // exact casing required by backend
//         hotelName: formData.hotelName.trim(),
//         admin: {
//           username: formData.username.trim(),
//           password: formData.password,
//           role: "admin",
//           name: formData.adminName,
//           email: formData.email,
//           phone: formData.phone,
//         },
//       };

//       const queryString = buildQueryString(paramObj);
//       const url = APPS_SCRIPT_URL + "?" + queryString;

//       // Debug URL to verify action casing and parameters
//       console.log("Register request URL:", url);

//       const data = await jsonpRequest(url);

//       if (data.success && data.spreadsheetId) {
//         toast({
//           title: "Hotel Registered Successfully 🎉",
//           description: `${formData.hotelName} has been created!`,
//         });

//         setFormData({
//           adminName: "",
//           username: "",
//           password: "",
//           hotelName: "",
//           email: "",
//           phone: "",
//           address: "",
//         });

//         onClose();
//         navigate("/");
//       } else {
//         throw new Error(data.error || "Failed to create hotel");
//       }
//     } catch (err: any) {
//       console.error("Registration error:", err);
//       toast({
//         title: "Registration Failed",
//         description: err.message || "Something went wrong.",
//         variant: "destructive",
//       });
//     }
//   };

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Register New Hotel</DialogTitle>
//           <DialogDescription>
//             Fill in the details to create a new hotel account
//           </DialogDescription>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             {[
//               { id: "adminName", label: "Admin Name *" },
//               { id: "username", label: "Username *" },
//               { id: "password", label: "Password *", type: "password" },
//               { id: "hotelName", label: "Hotel Name *" },
//               { id: "email", label: "Email *", type: "email" },
//               { id: "phone", label: "Phone *", type: "tel" },
//             ].map((f) => (
//               <div key={f.id} className="space-y-2">
//                 <Label htmlFor={f.id}>{f.label}</Label>
//                 <Input
//                   id={f.id}
//                   type={f.type || "text"}
//                   value={(formData as any)[f.id]}
//                   onChange={(e) => handleChange(f.id, e.target.value)}
//                   required
//                 />
//               </div>
//             ))}
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="address">Address *</Label>
//             <Input
//               id="address"
//               value={formData.address}
//               onChange={(e) => handleChange("address", e.target.value)}
//               required
//             />
//           </div>

//           <div className="flex gap-3 justify-end pt-4">
//             <Button type="button" variant="outline" onClick={onClose}>
//               Cancel
//             </Button>
//             <Button type="submit">Register Hotel</Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default RegisterModal;


// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { useToast } from "@/hooks/use-toast";

// interface RegisterModalProps {
//   open: boolean;
//   onClose: () => void;
// }

// const APPS_SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbxBDz1-r6LpXxWjzoz6DKFaabNTSZLw15NvG9KH8TL2A6By7VgPifFqvuWf6zjjAwXY/exec";

// function jsonpRequest(url: string): Promise<any> {
//   return new Promise((resolve, reject) => {
//     const callbackName = "cb_" + Date.now();
//     (window as any)[callbackName] = (data: any) => {
//       resolve(data);
//       delete (window as any)[callbackName];
//       script.remove();
//     };
//     const script = document.createElement("script");
//     script.src = url + (url.includes("?") ? "&" : "?") + "callback=" + callbackName;
//     script.onerror = () => {
//       reject(new Error("Failed to load script"));
//       delete (window as any)[callbackName];
//       script.remove();
//     };
//     document.body.appendChild(script);
//   });
// }

// const encodeValue = (val: unknown) =>
//   typeof val === "string" || typeof val === "number" || typeof val === "boolean"
//     ? encodeURIComponent(val.toString())
//     : "";

// const buildQueryString = (params: Record<string, unknown>): string =>
//   Object.entries(params)
//     .map(([key, val]) => {
//       if (typeof val === "object" && val !== null) {
//         return Object.entries(val as Record<string, unknown>)
//           .map(
//             ([subKey, subVal]) =>
//               encodeURIComponent(`${key}[${subKey}]`) + "=" + encodeValue(subVal)
//           )
//           .join("&");
//       }
//       return encodeURIComponent(key) + "=" + encodeValue(val);
//     })
//     .join("&");

// const RegisterModal = ({ open, onClose }: RegisterModalProps) => {
//   const navigate = useNavigate();
//   const { toast } = useToast();

//   const [formData, setFormData] = useState({
//     adminName: "",
//     username: "",
//     password: "",
//     hotelName: "",
//     email: "",
//     phone: "",
//     address: "",
//   });

//   const handleChange = (field: string, value: string) => {
//     setFormData((prev) => ({ ...prev, [field]: value }));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       const paramObj: Record<string, unknown> = {
//         action: "createHotel",
//         hotelName: formData.hotelName.trim(),
//         address: formData.address.trim(),
//         admin: {
//           username: formData.username.trim(),
//           password: formData.password,
//           role: "admin",
//           name: formData.adminName,
//           email: formData.email,
//           phone: formData.phone,
//         },
//       };

//       const queryString = buildQueryString(paramObj);
//       const url = APPS_SCRIPT_URL + "?" + queryString;
//       console.log("Register request URL:", url);

//       const data = await jsonpRequest(url);

//       if (data.success) {
//         toast({
//           title: "Hotel Registered 🎉",
//           description: `${formData.hotelName} has been created!`,
//         });

//         setFormData({
//           adminName: "",
//           username: "",
//           password: "",
//           hotelName: "",
//           email: "",
//           phone: "",
//           address: "",
//         });

//         onClose();
//         navigate("/");
//       } else {
//         throw new Error(data.error || "Failed to create hotel");
//       }
//     } catch (err: any) {
//       console.error("Registration error:", err);
//       toast({
//         title: "Registration Failed",
//         description: err.message || "Something went wrong.",
//         variant: "destructive",
//       });
//     }
//   };

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Register New Hotel</DialogTitle>
//           <DialogDescription>
//             Fill in the details to create a new hotel account
//           </DialogDescription>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             {[
//               { id: "adminName", label: "Admin Name *" },
//               { id: "username", label: "Username *" },
//               { id: "password", label: "Password *", type: "password" },
//               { id: "hotelName", label: "Hotel Name *" },
//               { id: "email", label: "Email *", type: "email" },
//               { id: "phone", label: "Phone *", type: "tel" },
//             ].map((f) => (
//               <div key={f.id} className="space-y-2">
//                 <Label htmlFor={f.id}>{f.label}</Label>
//                 <Input
//                   id={f.id}
//                   type={f.type || "text"}
//                   value={(formData as any)[f.id]}
//                   onChange={(e) => handleChange(f.id, e.target.value)}
//                   required
//                 />
//               </div>
//             ))}
//           </div>

//           <div className="space-y-2">
//             <Label htmlFor="address">Address *</Label>
//             <Input
//               id="address"
//               value={formData.address}
//               onChange={(e) => handleChange("address", e.target.value)}
//               required
//             />
//           </div>

//           <div className="flex gap-3 justify-end pt-4">
//             <Button type="button" variant="outline" onClick={onClose}>
//               Cancel
//             </Button>
//             <Button type="submit">Register Hotel</Button>
//           </div>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default RegisterModal;


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface RegisterModalProps {
  open: boolean;
  onClose: () => void;
}

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxj5RuhBKDMWAW0VeIf04ecW4pCaZomhHUtbDf4GZq5bIPaGBkggn1rn6nf8myo2QtZ/exec";

function jsonpRequest(url: string): Promise<any> {
  return new Promise((resolve, reject) => {
    const callbackName = "cb_" + Date.now();
    (window as any)[callbackName] = (data: any) => {
      resolve(data);
      delete (window as any)[callbackName];
      script.remove();
    };
    const script = document.createElement("script");
    script.src = url + (url.includes("?") ? "&" : "?") + "callback=" + callbackName;
    script.onerror = () => {
      reject(new Error("Failed to load script"));
      delete (window as any)[callbackName];
      script.remove();
    };
    document.body.appendChild(script);
  });
}

const encodeValue = (val: unknown) =>
  typeof val === "string" || typeof val === "number" || typeof val === "boolean"
    ? encodeURIComponent(val.toString())
    : "";

const buildQueryString = (params: Record<string, unknown>): string =>
  Object.entries(params)
    .map(([key, val]) => {
      if (typeof val === "object" && val !== null) {
        return Object.entries(val as Record<string, unknown>)
          .map(
            ([subKey, subVal]) =>
              encodeURIComponent(`${key}[${subKey}]`) + "=" + encodeValue(subVal)
          )
          .join("&");
      }
      return encodeURIComponent(key) + "=" + encodeValue(val);
    })
    .join("&");

const RegisterModal = ({ open, onClose }: RegisterModalProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    adminName: "",
    username: "",
    password: "",
    hotelName: "",
    email: "",
    phone: "",
    address: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const paramObj: Record<string, unknown> = {
        action: "createHotel",
        hotelName: formData.hotelName.trim(),
        address: formData.address.trim(),
        admin: {
          username: formData.username.trim(),
          password: formData.password,
          role: "admin",
          name: formData.adminName,
          email: formData.email,
          phone: formData.phone,
        },
      };

      const queryString = buildQueryString(paramObj);
      const url = APPS_SCRIPT_URL + "?" + queryString;

      console.log("Register request URL:", url);

      const data = await jsonpRequest(url);

      if (data.success) {
        toast({
          title: "Hotel Registered 🎉",
          description: `${formData.hotelName} has been created!`,
        });

        setFormData({
          adminName: "",
          username: "",
          password: "",
          hotelName: "",
          email: "",
          phone: "",
          address: "",
        });

        onClose();
        navigate("/");
      } else {
        if (data.error === "HOTEL_EXISTS") {
          toast({
            title: "Registration Failed",
            description: "Hotel already registered. Try a different name.",
            variant: "destructive",
          });
        } else if (data.error === "USERNAME_EXISTS") {
          toast({
            title: "Username Taken",
            description: "This username is already in use. Choose another one.",
            variant: "destructive",
          });
        } else {
          throw new Error(data.message || data.error || "Failed to create hotel");
        }
      }
    } catch (err: any) {
      console.error("Registration error:", err);
      toast({
        title: "Registration Failed",
        description: err.message || "Something went wrong.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Register New Hotel</DialogTitle>
          <DialogDescription>
            Fill in the details to create a new hotel account
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: "adminName", label: "Admin Name *" },
              { id: "username", label: "Username *" },
              { id: "password", label: "Password *", type: "password" },
              { id: "hotelName", label: "Hotel Name *" },
              { id: "email", label: "Email *", type: "email" },
              { id: "phone", label: "Phone *", type: "tel" },
            ].map((f) => (
              <div key={f.id} className="space-y-2">
                <Label htmlFor={f.id}>{f.label}</Label>
                <Input
                  id={f.id}
                  type={f.type || "text"}
                  value={(formData as any)[f.id]}
                  onChange={(e) => handleChange(f.id, e.target.value)}
                  required
                />
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Address *</Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => handleChange("address", e.target.value)}
              required
            />
          </div>

          <div className="flex gap-3 justify-end pt-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">Register Hotel</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default RegisterModal;
