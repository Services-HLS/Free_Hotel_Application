// import { useState, useEffect } from 'react';
// import { getCurrentUser, updateHotel } from '@/lib/storage';
// import Layout from '@/components/Layout';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { useToast } from '@/hooks/use-toast';

// const Settings = () => {
//   const { toast } = useToast();
//   const currentUser = getCurrentUser();
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     address: '',
//     gstPercentage: 12,
//     serviceChargePercentage: 10,
//   });

//   useEffect(() => {
//     if (currentUser) {
//       setFormData({
//         name: currentUser.name,
//         email: currentUser.email,
//         phone: currentUser.phone,
//         address: currentUser.address,
//         gstPercentage: currentUser.gstPercentage,
//         serviceChargePercentage: currentUser.serviceChargePercentage,
//       });
//     }
//   }, [currentUser]);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!currentUser) return;

//     const updatedHotel = {
//       ...currentUser,
//       ...formData,
//     };

//     updateHotel(updatedHotel);

//     toast({
//       title: 'Settings Updated',
//       description: 'Your hotel settings have been saved successfully.',
//     });
//   };

//   const handleChange = (field: string, value: string | number) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//   };

//   return (
//     <Layout>
//       <div className="space-y-6 max-w-3xl">
//         <div>
//           <h1 className="text-3xl font-bold">Settings</h1>
//           <p className="text-muted-foreground mt-1">
//             Manage your hotel configuration and preferences
//           </p>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-6">
//           <Card>
//             <CardHeader>
//               <CardTitle>Hotel Information</CardTitle>
//               <CardDescription>
//                 Update your hotel's basic information
//               </CardDescription>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               <div className="space-y-2">
//                 <Label htmlFor="name">Hotel Name</Label>
//                 <Input
//                   id="name"
//                   value={formData.name}
//                   onChange={(e) => handleChange('name', e.target.value)}
//                   required
//                 />
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="email">Email</Label>
//                   <Input
//                     id="email"
//                     type="email"
//                     value={formData.email}
//                     onChange={(e) => handleChange('email', e.target.value)}
//                     required
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="phone">Phone</Label>
//                   <Input
//                     id="phone"
//                     type="tel"
//                     value={formData.phone}
//                     onChange={(e) => handleChange('phone', e.target.value)}
//                     required
//                   />
//                 </div>
//               </div>

//               <div className="space-y-2">
//                 <Label htmlFor="address">Address</Label>
//                 <Input
//                   id="address"
//                   value={formData.address}
//                   onChange={(e) => handleChange('address', e.target.value)}
//                   required
//                 />
//               </div>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader>
//               <CardTitle>Pricing Configuration</CardTitle>
//               <CardDescription>
//                 Set your default service charge and GST percentages
//               </CardDescription>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="serviceChargePercentage">Service Charge (%)</Label>
//                   <Input
//                     id="serviceChargePercentage"
//                     type="number"
//                     min="0"
//                     max="100"
//                     step="0.1"
//                     value={formData.serviceChargePercentage}
//                     onChange={(e) => handleChange('serviceChargePercentage', Number(e.target.value))}
//                     required
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="gstPercentage">GST (%)</Label>
//                   <Input
//                     id="gstPercentage"
//                     type="number"
//                     min="0"
//                     max="100"
//                     step="0.1"
//                     value={formData.gstPercentage}
//                     onChange={(e) => handleChange('gstPercentage', Number(e.target.value))}
//                     required
//                   />
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           <div className="flex justify-end">
//             <Button type="submit" size="lg">
//               Save Changes
//             </Button>
//           </div>
//         </form>
//       </div>
//     </Layout>
//   );
// };

// export default Settings;


import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { getCurrentUser, updateHotel } from "@/lib/storage";

const Settings = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    gstPercentage: 12,
    serviceChargePercentage: 10,
  });

  // ✅ Fetch current user details safely
  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        gstPercentage: user.gstPercentage || 12,
        serviceChargePercentage: user.serviceChargePercentage || 10,
      });
    }
  }, []);

  // ✅ Handle input change
  const handleChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // ✅ Save updated settings
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = getCurrentUser();
    if (!user) return;

    const updatedHotel = { ...user, ...formData };
    updateHotel(updatedHotel);

    toast({
      title: "Settings Updated",
      description: "Your hotel settings have been saved successfully.",
    });
  };

  return (
    <Layout>
      <div className="space-y-6 max-w-3xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Manage your hotel configuration and preferences
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Hotel Information</CardTitle>
              <CardDescription>
                Update your hotel's basic information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Hotel Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                  required
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pricing Configuration</CardTitle>
              <CardDescription>
                Set your default service charge and GST percentages
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="serviceChargePercentage">
                    Service Charge (%)
                  </Label>
                  <Input
                    id="serviceChargePercentage"
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={formData.serviceChargePercentage}
                    onChange={(e) =>
                      handleChange("serviceChargePercentage", Number(e.target.value))
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gstPercentage">GST (%)</Label>
                  <Input
                    id="gstPercentage"
                    type="number"
                    min="0"
                    max="100"
                    step="0.1"
                    value={formData.gstPercentage}
                    onChange={(e) =>
                      handleChange("gstPercentage", Number(e.target.value))
                    }
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button type="submit" size="lg">
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default Settings;
