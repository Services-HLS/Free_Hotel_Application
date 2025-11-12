// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { getHotels, setCurrentUser } from '@/lib/storage';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { Label } from '@/components/ui/label';
// import { Hotel } from 'lucide-react';
// import { useToast } from '@/hooks/use-toast';
// import RegisterModal from '@/components/RegisterModal';

// const Login = () => {
//   const navigate = useNavigate();
//   const { toast } = useToast();
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [showRegister, setShowRegister] = useState(false);

//   const hotels = getHotels();

//   const handleLogin = (e: React.FormEvent) => {
//     e.preventDefault();

//     const hotel = hotels.find(
//       h => h.username === username && h.password === password
//     );

//     if (hotel) {
//       setCurrentUser(hotel);
//       toast({
//         title: 'Login Successful',
//         description: `Welcome back to ${hotel.name}!`,
//       });
//       navigate('/dashboard');
//     } else {
//       toast({
//         title: 'Login Failed',
//         description: 'Invalid credentials. Please try again.',
//         variant: 'destructive',
//       });
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-hero p-4">
//       <Card className="w-full max-w-md shadow-lg">
//         <CardHeader className="text-center space-y-4">
//           <div className="mx-auto w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center">
//             <Hotel className="w-8 h-8 text-primary-foreground" />
//           </div>
//           <div>
//             <CardTitle className="text-2xl">Hotel Management</CardTitle>
//             <CardDescription>Sign in to access your dashboard</CardDescription>
//           </div>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleLogin} className="space-y-4">
//             <div className="space-y-2">
//               <Label htmlFor="username">Username</Label>
//               <Input
//                 id="username"
//                 type="text"
//                 placeholder="Enter username"
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="password">Password</Label>
//               <Input
//                 id="password"
//                 type="password"
//                 placeholder="Enter password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//             </div>

//             <Button type="submit" className="w-full">
//               Sign In
//             </Button>

//             <div className="relative my-6">
//               <div className="absolute inset-0 flex items-center">
//                 <span className="w-full border-t border-border" />
//               </div>
//               <div className="relative flex justify-center text-xs uppercase">
//                 <span className="bg-card px-2 text-muted-foreground">Or</span>
//               </div>
//             </div>

//             <Button
//               type="button"
//               variant="outline"
//               className="w-full"
//               onClick={() => setShowRegister(true)}
//             >
//               Register New Hotel
//             </Button>
//           </form>

//           <div className="mt-6 p-3 bg-muted rounded-lg">
//             <p className="text-xs text-muted-foreground text-center">
//               Demo Credentials: Username: admin | Password: admin123
//             </p>
//           </div>
//         </CardContent>
//       </Card>

//       <RegisterModal open={showRegister} onClose={() => setShowRegister(false)} />
//     </div>
//   );
// };

// export default Login;


// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Label } from "@/components/ui/label";
// import { Hotel } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import RegisterModal from "@/components/RegisterModal";

// const APPS_SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbx42sbAM8QfN_9dkCWFXJ_GNcSjMj_2PqyS8uY0hhu0DdkmU0jr_qm4Jg1bEzB2Hgkz/exec";

// const Login = () => {
//   const navigate = useNavigate();
//   const { toast } = useToast();

//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [showRegister, setShowRegister] = useState(false);
//   const [hotels, setHotels] = useState<any[]>([]);

//   // ✅ Fetch list of hotels from Google Sheets on mount
//   useEffect(() => {
//     const fetchHotels = async () => {
//       try {
//         const res = await fetch(APPS_SCRIPT_URL, {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ action: "getHotels" }),
//         });
//         const data = await res.json();
//         setHotels(data.hotels || []);
//       } catch (err) {
//         console.error("Failed to load hotels:", err);
//       }
//     };
//     fetchHotels();
//   }, []);

//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();

//     try {
//       // Find selected hotel spreadsheetId
//       const matchedHotel = hotels[0]; // If only one hotel per login
//       if (!matchedHotel) {
//         toast({
//           title: "No Hotels Found",
//           description: "Please register a hotel first.",
//           variant: "destructive",
//         });
//         return;
//       }

//       // ✅ Fetch loginDetails for this hotel
//       const res = await fetch(APPS_SCRIPT_URL, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           action: "getLoginDetails",
//           spreadsheetId: matchedHotel.spreadsheetId,
//         }),
//       });
//       const data = await res.json();
//       const users = data.loginDetails || [];

//       // ✅ Match credentials
//       const user = users.find(
//         (u: any) => u.username === username && u.password === password
//       );

//       if (user) {
//         localStorage.setItem(
//           "currentHotel",
//           JSON.stringify({
//             hotelName: matchedHotel.name,
//             spreadsheetId: matchedHotel.spreadsheetId,
//             username: user.username,
//             role: user.role,
//           })
//         );
//         toast({
//           title: "Login Successful",
//           description: `Welcome back to ${matchedHotel.name}!`,
//         });
//         navigate("/dashboard");
//       } else {
//         toast({
//           title: "Login Failed",
//           description: "Invalid username or password.",
//           variant: "destructive",
//         });
//       }
//     } catch (err) {
//       console.error("Login error:", err);
//       toast({
//         title: "Login Failed",
//         description: "Something went wrong. Try again later.",
//         variant: "destructive",
//       });
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-hero p-4">
//       <Card className="w-full max-w-md shadow-lg">
//         <CardHeader className="text-center space-y-4">
//           <div className="mx-auto w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center">
//             <Hotel className="w-8 h-8 text-primary-foreground" />
//           </div>
//           <div>
//             <CardTitle className="text-2xl">Hotel Management</CardTitle>
//             <CardDescription>Sign in to access your dashboard</CardDescription>
//           </div>
//         </CardHeader>

//         <CardContent>
//           <form onSubmit={handleLogin} className="space-y-4">
//             <div className="space-y-2">
//               <Label htmlFor="username">Username</Label>
//               <Input
//                 id="username"
//                 type="text"
//                 placeholder="Enter username"
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="password">Password</Label>
//               <Input
//                 id="password"
//                 type="password"
//                 placeholder="Enter password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//             </div>

//             <Button type="submit" className="w-full">
//               Sign In
//             </Button>

//             <div className="relative my-6">
//               <div className="absolute inset-0 flex items-center">
//                 <span className="w-full border-t border-border" />
//               </div>
//               <div className="relative flex justify-center text-xs uppercase">
//                 <span className="bg-card px-2 text-muted-foreground">Or</span>
//               </div>
//             </div>

//             <Button
//               type="button"
//               variant="outline"
//               className="w-full"
//               onClick={() => setShowRegister(true)}
//             >
//               Register New Hotel
//             </Button>
//           </form>
//         </CardContent>
//       </Card>

//       <RegisterModal
//         open={showRegister}
//         onClose={() => setShowRegister(false)}
//       />
//     </div>
//   );
// };

// export default Login;


// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Label } from "@/components/ui/label";
// import { Hotel } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import RegisterModal from "@/components/RegisterModal";

// const APPS_SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbyBBHX2xWfgP9i8fkFPPQt5uv8JBBamfJBeBTwFWBEDEJN8_N2qmCtAlOFB7cGumZ2p/exec";

// const Login = () => {
//   const navigate = useNavigate();
//   const { toast } = useToast();

//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [showRegister, setShowRegister] = useState(false);
//   const [hotels, setHotels] = useState<any[]>([]);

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
//       script.src = src + (src.indexOf("?") === -1 ? "?" : "&") + "callback=" + callbackName;
//       script.onerror = () => {
//         reject(new Error("Failed to load script"));
//         delete (window as any)[callbackName];
//         script.remove();
//       };
//       document.body.appendChild(script);
//     });

//   // Fetch hotels using JSONP
//   useEffect(() => {
//     (async () => {
//       try {
//         const data = await loadScript(`${APPS_SCRIPT_URL}?action=getHotels`);
//         setHotels(data.hotels || []);
//       } catch (err) {
//         toast({
//           title: "Error",
//           description: "Failed to load hotels.",
//           variant: "destructive",
//         });
//       }
//     })();
//   }, [toast]);

//   // Login with JSONP GET calls
//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!username || !password) {
//       toast({
//         title: "Validation Error",
//         description: "Username and password are required.",
//         variant: "destructive",
//       });
//       return;
//     }

//     try {
//       const matchedHotel = hotels[0]; // Support first hotel only for now
//       if (!matchedHotel) {
//         toast({
//           title: "No Hotels Found",
//           description: "Please register a hotel first.",
//           variant: "destructive",
//         });
//         return;
//       }

//       // Fetch login details for hotel via JSONP
//       const loginData = await loadScript(
//         `${APPS_SCRIPT_URL}?action=getLoginDetails&spreadsheetId=${encodeURIComponent(
//           matchedHotel.spreadsheetId
//         )}`
//       );

//       const users = loginData.loginDetails || [];

//       const user = users.find(
//         (u: any) =>
//           u.username?.trim() === username.trim() && u.password === password
//       );

//       if (user) {
//         localStorage.setItem(
//           "currentHotel",
//           JSON.stringify({
//             hotelName: matchedHotel.name,
//             spreadsheetId: matchedHotel.spreadsheetId,
//             username: user.username,
//             role: user.role,
//           })
//         );

//         toast({
//           title: "Login Successful",
//           description: `Welcome back to ${matchedHotel.name}!`,
//         });

//         navigate("/dashboard");
//       } else {
//         toast({
//           title: "Login Failed",
//           description: "Invalid username or password.",
//           variant: "destructive",
//         });
//       }
//     } catch (err) {
//       toast({
//         title: "Login Failed",
//         description: "Something went wrong. Try again later.",
//         variant: "destructive",
//       });
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-hero p-4">
//       <Card className="w-full max-w-md shadow-lg">
//         <CardHeader className="text-center space-y-4">
//           <div className="mx-auto w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center">
//             <Hotel className="w-8 h-8 text-primary-foreground" />
//           </div>
//           <div>
//             <CardTitle className="text-2xl">Hotel Management</CardTitle>
//             <CardDescription>Sign in to access your dashboard</CardDescription>
//           </div>
//         </CardHeader>

//         <CardContent>
//           <form onSubmit={handleLogin} className="space-y-4">
//             <div className="space-y-2">
//               <Label htmlFor="username">Username</Label>
//               <Input
//                 id="username"
//                 type="text"
//                 placeholder="Enter username"
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="password">Password</Label>
//               <Input
//                 id="password"
//                 type="password"
//                 placeholder="Enter password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//             </div>

//             <Button type="submit" className="w-full">
//               Sign In
//             </Button>

//             <div className="relative my-6">
//               <div className="absolute inset-0 flex items-center">
//                 <span className="w-full border-t border-border" />
//               </div>
//               <div className="relative flex justify-center text-xs uppercase">
//                 <span className="bg-card px-2 text-muted-foreground">Or</span>
//               </div>
//             </div>

//             <Button
//               type="button"
//               variant="outline"
//               className="w-full"
//               onClick={() => setShowRegister(true)}
//             >
//               Register New Hotel
//             </Button>
//           </form>
//         </CardContent>
//       </Card>

//       <RegisterModal open={showRegister} onClose={() => setShowRegister(false)} />
//     </div>
//   );
// };

// export default Login;



// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Label } from "@/components/ui/label";
// import { Hotel } from "lucide-react";
// import { useToast } from "@/hooks/use-toast";
// import RegisterModal from "@/components/RegisterModal";

// const APPS_SCRIPT_URL =
//   "https://script.google.com/macros/s/AKfycbyiuU9Fh86hlN4WFCXH7nemwEsDNyxd-9PVXSVYpwfeboTyHTlSNkYiaA2o8GF3YpS6/exec";

// const Login = () => {
//   const navigate = useNavigate();
//   const { toast } = useToast();

//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [showRegister, setShowRegister] = useState(false);
//   const [hotels, setHotels] = useState<any[]>([]);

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
//         src + (src.indexOf("?") === -1 ? "?" : "&") + "callback=" + callbackName;
//       script.onerror = () => {
//         reject(new Error("Failed to load script"));
//         delete (window as any)[callbackName];
//         script.remove();
//       };
//       document.body.appendChild(script);
//     });

//   // Fetch hotel list on mount
//   useEffect(() => {
//     (async () => {
//       try {
//         const data = await loadScript(`${APPS_SCRIPT_URL}?action=getHotels`);
//         setHotels(data.hotels || []);
//       } catch (err) {
//         console.error("Error fetching hotels:", err);
//         toast({
//           title: "Error",
//           description: "Failed to load hotels.",
//           variant: "destructive",
//         });
//       }
//     })();
//   }, [toast]);

//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!username || !password) {
//       toast({
//         title: "Missing Details",
//         description: "Please enter username and password.",
//         variant: "destructive",
//       });
//       return;
//     }

//     try {
//       let loggedIn = false;

//       for (const hotel of hotels) {
//         const loginData = await loadScript(
//           `${APPS_SCRIPT_URL}?action=getLoginDetails&spreadsheetid=${encodeURIComponent(
//             hotel.spreadsheetId
//           )}`
//         );

//         const users = loginData.loginDetails || [];
//         const user = users.find(
//           (u: any) =>
//             String(u.username).trim().toLowerCase() ===
//               String(username).trim().toLowerCase() &&
//             String(u.password).trim() === String(password).trim()
//         );

//         if (user) {
//           localStorage.setItem(
//             "currentHotel",
//             JSON.stringify({
//               hotelName: hotel.name,
//               spreadsheetId: hotel.spreadsheetId,
//               username: user.username,
//               role: user.role,
//             })
//           );

//           toast({
//             title: "Login Successful",
//             description: `Welcome back to ${hotel.name}!`,
//           });

//           navigate("/dashboard");
//           loggedIn = true;
//           break;
//         }
//       }

//       if (!loggedIn) {
//         toast({
//           title: "Login Failed",
//           description: "Invalid username or password.",
//           variant: "destructive",
//         });
//       }
//     } catch (err) {
//       console.error("Login error:", err);
//       toast({
//         title: "Login Failed",
//         description: "Something went wrong. Try again later.",
//         variant: "destructive",
//       });
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-hero p-4">
//       <Card className="w-full max-w-md shadow-lg">
//         <CardHeader className="text-center space-y-4">
//           <div className="mx-auto w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center">
//             <Hotel className="w-8 h-8 text-primary-foreground" />
//           </div>
//           <div>
//             <CardTitle className="text-2xl">Hotel Management</CardTitle>
//             <CardDescription>Sign in to your hotel dashboard</CardDescription>
//           </div>
//         </CardHeader>

//         <CardContent>
//           <form onSubmit={handleLogin} className="space-y-4">
//             <div className="space-y-2">
//               <Label htmlFor="username">Username</Label>
//               <Input
//                 id="username"
//                 type="text"
//                 placeholder="Enter username"
//                 value={username}
//                 onChange={(e) => setUsername(e.target.value)}
//                 required
//               />
//             </div>

//             <div className="space-y-2">
//               <Label htmlFor="password">Password</Label>
//               <Input
//                 id="password"
//                 type="password"
//                 placeholder="Enter password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//             </div>

//             <Button type="submit" className="w-full">
//               Sign In
//             </Button>

//             <div className="relative my-6">
//               <div className="absolute inset-0 flex items-center">
//                 <span className="w-full border-t border-border" />
//               </div>
//               <div className="relative flex justify-center text-xs uppercase">
//                 <span className="bg-card px-2 text-muted-foreground">Or</span>
//               </div>
//             </div>

//             <Button
//               type="button"
//               variant="outline"
//               className="w-full"
//               onClick={() => setShowRegister(true)}
//             >
//               Register New Hotel
//             </Button>
//           </form>
//         </CardContent>
//       </Card>

//       <RegisterModal open={showRegister} onClose={() => setShowRegister(false)} />
//     </div>
//   );
// };

// export default Login;



import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Hotel } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import RegisterModal from "@/components/RegisterModal";

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxj5RuhBKDMWAW0VeIf04ecW4pCaZomhHUtbDf4GZq5bIPaGBkggn1rn6nf8myo2QtZ/exec";

const Login = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showRegister, setShowRegister] = useState(false);
  const [hotels, setHotels] = useState<any[]>([]);

  // ✅ JSONP helper
  const loadScript = (src: string) =>
    new Promise<any>((resolve, reject) => {
      const callbackName = "cb_" + Date.now();
      (window as any)[callbackName] = (data: any) => {
        resolve(data);
        delete (window as any)[callbackName];
        script.remove();
      };
      const script = document.createElement("script");
      script.src =
        src + (src.indexOf("?") === -1 ? "?" : "&") + "callback=" + callbackName;
      script.onerror = () => {
        reject(new Error("Failed to load script"));
        delete (window as any)[callbackName];
        script.remove();
      };
      document.body.appendChild(script);
    });

  // ✅ Fetch hotel list on mount
  useEffect(() => {
    (async () => {
      try {
        const data = await loadScript(`${APPS_SCRIPT_URL}?action=getHotels`);
        setHotels(data.hotels || []);
      } catch (err) {
        console.error("Error fetching hotels:", err);
        toast({
          title: "Error",
          description: "Failed to load hotels.",
          variant: "destructive",
        });
      }
    })();
  }, [toast]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !password) {
      toast({
        title: "Missing Details",
        description: "Please enter username and password.",
        variant: "destructive",
      });
      return;
    }

    try {
      let loggedIn = false;

      for (const hotel of hotels) {
        const loginData = await loadScript(
          `${APPS_SCRIPT_URL}?action=getLoginDetails&spreadsheetid=${encodeURIComponent(
            hotel.spreadsheetId
          )}`
        );

        const users = loginData.loginDetails || [];
        const user = users.find(
          (u: any) =>
            String(u.username).trim().toLowerCase() ===
              String(username).trim().toLowerCase() &&
            String(u.password).trim() === String(password).trim()
        );

        if (user) {
          const userData = {
            hotelName: hotel.name,
            spreadsheetId: hotel.spreadsheetId,
            username: user.username,
            role: user.role,
          };

          // ✅ Save both keys for compatibility
          localStorage.setItem("currentHotel", JSON.stringify(userData));
          localStorage.setItem("currentUser", JSON.stringify(userData));

          toast({
            title: "Login Successful",
            description: `Welcome back to ${hotel.name}!`,
          });

          loggedIn = true;
          navigate("/dashboard", { replace: true }); // ✅ Use replace to ensure redirect
          break;
        }
      }

      if (!loggedIn) {
        toast({
          title: "Login Failed",
          description: "Invalid username or password.",
          variant: "destructive",
        });
      }
    } catch (err) {
      console.error("Login error:", err);
      toast({
        title: "Login Failed",
        description: "Something went wrong. Try again later.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center">
            <Hotel className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <CardTitle className="text-2xl">Hotel Management</CardTitle>
            <CardDescription>Sign in to your hotel dashboard</CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full">
              Sign In
            </Button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or</span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => setShowRegister(true)}
            >
              Register New Hotel
            </Button>
          </form>
        </CardContent>
      </Card>

      <RegisterModal open={showRegister} onClose={() => setShowRegister(false)} />
    </div>
  );
};

export default Login;
