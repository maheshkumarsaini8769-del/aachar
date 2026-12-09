import React, { useState, useEffect } from'react';
import { 
  CheckCircle2, 
  Circle, 
  Truck, 
  Package, 
  MapPin, 
  Search, 
  ChevronRight,
  Clock,
  Phone,
  User,
  Sparkles,
  ArrowRight,
  Calendar,
  ShieldCheck,
  Check
} from'lucide-react';
import { useAuth } from'../context/AuthContext';

export const TrackOrderPage = ({ initialOrderId, onNavigate }) => {
  const { currentUser, isLoggedIn, userOrders, openAuthModal } = useAuth();

  // Selected order state
  const [selectedOrder, setSelectedOrder] = useState(() => {
    if (initialOrderId) {
      const match = userOrders.find(o => o.orderId === initialOrderId);
      if (match) return match;
    }
    return userOrders && userOrders.length > 0 ? userOrders[0] : null;
  });

  // Manual query state (fallback if user wants to look up another ID)
  const [manualQueryId, setManualQueryId] = useState('');
  const [showManualLookup, setShowManualLookup] = useState(!isLoggedIn || userOrders.length === 0);

  // When userOrders updates or initialOrderId changes, update selectedOrder
  useEffect(() => {
    if (initialOrderId) {
      const match = userOrders.find(o => o.orderId === initialOrderId);
      if (match) {
        setSelectedOrder(match);
        return;
      }
    }
    if (userOrders && userOrders.length > 0) {
      setSelectedOrder(userOrders[0]);
    }
  }, [initialOrderId, userOrders]);

  const handleManualSearch = (e) => {
    e.preventDefault();
    if (!manualQueryId.trim()) return;
    const cleanId = manualQueryId.trim().toUpperCase();
    const existing = userOrders.find(o => o.orderId.toUpperCase() === cleanId);
    if (existing) {
      setSelectedOrder(existing);
    } else {
      // Create a virtual order view for the queried ID
      setSelectedOrder({
        orderId: cleanId,
        date:'Recent',
        time:'Today',
        total: 498,
        status:'In Transit',
        currentStep: 3,
        statusText:'In Transit via BlueDart Express Air',
        trackingNumber: `BD${cleanId.replace(/\D/g,'')}IN`,
        courier:'BlueDart Express Air',
        estimatedDelivery:'Expected in 1-2 Days',
        items: [
          {
            id:'aam-classic',
            name:'Aam Ka Achar (Classic)',
            size:'500 g',
            price: 249,
            quantity: 2,
            image:'/images/products/marusthali-mango-jar.jpg'
          }
        ],
        address: {
          fullName: currentUser?.name ||'Customer',
          phone: currentUser?.phone ||'+91 9876543210',
          city:'Sikar',
          state:'Rajasthan',
          pincode:'332001',
          addressLine:'Delivery Address'
        }
      });
    }
  };

  // Build 5 dynamic milestone steps for the selected order
  const getSteps = (order) => {
    const stepNum = order?.currentStep || 3;
    const isPlacedDone = stepNum >= 1;
    const isPackedDone = stepNum >= 2;
    const isShippedDone = stepNum >= 3;
    const isOutDone = stepNum >= 4;
    const isDeliveredDone = stepNum >= 5;

    return [
      {
        title:'Order Placed',
        timestamp: `${order?.date ||''} ${order?.time ||''}`.trim(),
        detail:'Order confirmed',
        status: isPlacedDone ? (stepNum === 1 ?'active':'completed') :'upcoming'
      },
      {
        title:'Packed',
        timestamp: isPackedDone ?'Completed':'Pending',
        detail:'Packed and ready for dispatch',
        status: isPackedDone ? (stepNum === 2 ?'active':'completed') :'upcoming'
      },
      {
        title:'Shipped',
        timestamp: isShippedDone ?'In Transit':'Pending',
        detail: `Courier: ${order?.courier ||'BlueDart'} (${order?.trackingNumber ||'BD98274191IN'})`,
        status: isShippedDone ? (stepNum === 3 ?'active':'completed') :'upcoming'
      },
      {
        title:'Out for Delivery',
        timestamp: isOutDone ?'Today':'Upcoming',
        detail:'With delivery partner',
        status: isOutDone ? (stepNum === 4 ?'active':'completed') :'upcoming'
      },
      {
        title:'Delivered',
        timestamp: isDeliveredDone ?'Delivered': (order?.estimatedDelivery ||'2–3 Days'),
        detail:'Package delivered',
        status: isDeliveredDone ?'completed':'upcoming'
      }
    ];
  };

  const currentTimelineSteps = getSteps(selectedOrder);

  return (
    <div className="bg-white min-h-screen py-6 pb-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-4 font-medium">
          <button onClick={() => onNavigate('home')} className="hover:text-[#B45309] cursor-pointer">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1F110B] font-semibold">Track Order</span>
        </div>

        {/* Page Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 gap-3">
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#1F110B]">
            Track Order
          </h1>

          {!isLoggedIn && (
            <button
              onClick={() => openAuthModal()}
              className="bg-[#F5A623] hover:bg-[#E09415] text-[#1F110B] px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 self-start sm:self-auto cursor-pointer"
            >
              <User className="w-4 h-4" />
              <span>Login to View Orders</span>
            </button>
          )}
        </div>

        {/* USER ORDERS SELECTOR PILLS */}
        {userOrders && userOrders.length > 0 && (
          <div className="mb-5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {userOrders.map((ord) => {
              const isSelected = selectedOrder?.orderId === ord.orderId;
              return (
                <button
                  key={ord.orderId}
                  onClick={() => { setSelectedOrder(ord); setShowManualLookup(false); }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 flex items-center gap-2 border cursor-pointer ${
                    isSelected
                      ?'border-[#15803D] bg-emerald-50/40 text-[#1F110B]'
                      :'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                  }`}
                >
                  <Package className={`w-3.5 h-3.5 ${isSelected ?'text-[#15803D]':'text-gray-400'}`} />
                  <span>#{ord.orderId}</span>
                </button>
              );
            })}

            <button
              onClick={() => setShowManualLookup(!showManualLookup)}
              className="px-3 py-2 rounded-xl text-xs font-medium text-gray-600 border border-dashed border-gray-300 hover:bg-gray-50 shrink-0 cursor-pointer"
            >
              Search ID
            </button>
          </div>
        )}

        {/* MANUAL LOOKUP CARD */}
        {showManualLookup && (
          <div className="bg-white p-4 rounded-2xl border border-gray-200 mb-6">
            <form onSubmit={handleManualSearch} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={manualQueryId}
                  onChange={(e) => setManualQueryId(e.target.value)}
                  placeholder="Enter Order ID (e.g. ORD882914725)"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs font-mono font-semibold text-[#1F110B] focus:outline-none focus:border-[#B45309] uppercase"
                />
              </div>
              <button
                type="submit"
                className="bg-[#15803D] hover:bg-[#166534] text-white px-5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                Track
              </button>
            </form>
          </div>
        )}

        {/* ACTIVE SHIPMENT TIMELINE CARD */}
        {selectedOrder ? (
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-200 shadow-xs space-y-5">
            
            {/* Header of Active Order */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-gray-100 gap-2">
              <div>
                <div className="font-mono text-base sm:text-xl font-bold text-[#1F110B]">
                  Order #{selectedOrder.orderId}
                </div>
                <span className="text-xs text-gray-500">
                  Placed on {selectedOrder.date}
                </span>
              </div>

              <span className="text-xs font-semibold text-[#15803D] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full self-start sm:self-auto">
                {selectedOrder.status ||'In Transit'}
              </span>
            </div>

            {/* Stepper Timeline */}
            <div className="relative pl-6 sm:pl-7 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200">
              {currentTimelineSteps.map((step, idx) => {
                const isCompleted = step.status ==='completed';
                const isActive = step.status ==='active';
                return (
                  <div key={idx} className="relative">
                    
                    {/* Status Indicator Icon */}
                    <div className={`absolute -left-6 sm:-left-7 top-0 w-5 h-5 rounded-full flex items-center justify-center ${
                      isCompleted
                        ?'bg-[#15803D] text-white'
                        : isActive
                        ?'bg-[#F5A623] text-[#1F110B] ring-3 ring-amber-200'
                        :'bg-white border-2 border-gray-300 text-gray-300'
                    }`}>
                      {isCompleted ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : isActive ? (
                        <Truck className="w-3 h-3" />
                      ) : (
                        <Circle className="w-2 h-2" />
                      )}
                    </div>

                    {/* Step Description */}
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h4 className={`text-xs sm:text-sm font-bold ${
                          isActive ?'text-[#15803D]':'text-[#1F110B]'
                        }`}>
                          {step.title}
                        </h4>
                        <span className="text-[11px] text-gray-400 font-mono">
                          {step.timestamp}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {step.detail}
                      </p>
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Ordered Items Preview */}
            {selectedOrder.items && selectedOrder.items.length > 0 && (
              <div className="pt-4 border-t border-gray-100 space-y-2.5">
                <span className="text-xs font-bold text-[#1F110B] block">
                  Items ({selectedOrder.items.length})
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedOrder.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl bg-gray-50 border border-gray-200">
                      <img
                        src={item.image ||'/images/products/marusthali-mango-jar.jpg'}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover border border-gray-200 bg-white shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <h5 className="font-semibold text-xs text-[#1F110B] truncate">{item.name}</h5>
                        <div className="text-[11px] text-gray-500 flex items-center justify-between mt-0.5">
                          <span>{item.size} × {item.quantity}</span>
                          <span className="font-bold text-[#15803D]">₹{item.price * item.quantity}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Delivery Courier Details */}
            <div className="p-4 rounded-2xl bg-brand-cream border border-brand-border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="font-bold text-brand-brown block">
                  Logistics Partner: {selectedOrder.courier ||'BlueDart Express Air'}
                </span>
                <span className="text-[11px] text-brand-brownMuted">
                  AWB Tracking: <strong>{selectedOrder.trackingNumber ||'BD98274191IN'}</strong> • Destination: {selectedOrder.address?.city ||'Sikar'} ({selectedOrder.address?.pincode ||'332001'})
                </span>
              </div>

              <a
                href="tel:+919876543210"
                className="inline-flex items-center gap-1.5 bg-white border border-brand-border text-brand-brown px-4 py-2 rounded-xl font-bold hover:bg-brand-bg transition-colors self-start sm:self-auto"
              >
                <Phone className="w-3.5 h-3.5 text-brand-green" />
                <span>Call Delivery Concierge</span>
              </a>
            </div>

          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-brand-border space-y-4">
            <div className="text-4xl"></div>
            <h3 className="font-serif text-xl font-bold text-brand-brown">
              No Active Orders Found
            </h3>
            <p className="text-xs text-brand-brownMuted max-w-sm mx-auto">
              You haven't placed any orders yet, or you may need to log in to see your previous shipments.
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => onNavigate('all-products')}
                className="bg-brand-green text-white px-6 py-2.5 rounded-full text-xs font-bold"
              >
                Browse Pickles & Products
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
