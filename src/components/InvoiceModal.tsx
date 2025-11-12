import { getCurrentUser, getBookings, getRooms } from '@/lib/storage';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';

interface InvoiceModalProps {
  bookingId: string;
  onClose: () => void;
}

const InvoiceModal = ({ bookingId, onClose }: InvoiceModalProps) => {
  const currentUser = getCurrentUser();
  const bookings = getBookings(currentUser?.id);
  const rooms = getRooms(currentUser?.id);
  const booking = bookings.find(b => b.id === bookingId);
  const room = booking ? rooms.find(r => r.id === booking.roomId) : null;

  if (!booking || !currentUser) return null;

  const handlePrint = () => {
    window.print();
  };

  const nights = Math.ceil(
    (new Date(booking.checkOutDate).getTime() - new Date(booking.checkInDate).getTime()) /
    (1000 * 60 * 60 * 24)
  );

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Invoice - Booking #{booking.id}</span>
            <Button size="sm" variant="outline" onClick={handlePrint}>
              <Printer className="w-4 h-4 mr-2" />
              Print
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 p-6 bg-white text-black" id="invoice-content">
          {/* Hotel Header */}
          <div className="text-center border-b pb-4">
            <h1 className="text-2xl font-bold text-primary">{currentUser.name}</h1>
            <p className="text-sm text-muted-foreground mt-1">{currentUser.address}</p>
            <p className="text-sm text-muted-foreground">
              {currentUser.phone} | {currentUser.email}
            </p>
          </div>

          {/* Invoice Details */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">Customer Details</h3>
              <div className="space-y-1 text-sm">
                <p><span className="font-medium">Name:</span> {booking.customerName}</p>
                <p><span className="font-medium">Phone:</span> {booking.customerPhone}</p>
                <p><span className="font-medium">Email:</span> {booking.customerEmail}</p>
                <p>
                  <span className="font-medium">{booking.idType.toUpperCase()}:</span>{' '}
                  {booking.idNumber}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Booking Details</h3>
              <div className="space-y-1 text-sm">
                <p><span className="font-medium">Booking ID:</span> {booking.id}</p>
                <p><span className="font-medium">Room:</span> {room?.roomNumber} ({room?.roomType})</p>
                <p><span className="font-medium">Check-In:</span> {new Date(booking.checkInDate).toLocaleDateString()}</p>
                <p><span className="font-medium">Check-Out:</span> {new Date(booking.checkOutDate).toLocaleDateString()}</p>
                <p><span className="font-medium">Nights:</span> {nights}</p>
                <p><span className="font-medium">Status:</span> {booking.status}</p>
              </div>
            </div>
          </div>

          {/* Payment Breakdown */}
          <div className="border-t pt-4">
            <h3 className="font-semibold mb-3">Payment Breakdown</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Base Amount ({nights} night{nights > 1 ? 's' : ''})</span>
                <span>₹{booking.baseAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Service Charge ({currentUser.serviceChargePercentage}%)</span>
                <span>₹{booking.serviceCharge.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>GST ({currentUser.gstPercentage}%)</span>
                <span>₹{booking.gst.toLocaleString()}</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
                <span>Total Amount</span>
                <span>₹{booking.totalAmount.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t pt-4 text-center text-sm text-muted-foreground">
            <p>Thank you for choosing {currentUser.name}!</p>
            <p className="mt-1">This is a computer-generated invoice.</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default InvoiceModal;
