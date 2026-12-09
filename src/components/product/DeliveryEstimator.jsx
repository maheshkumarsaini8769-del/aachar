import React, { useState, useEffect } from'react';
import { MapPin, Truck, CheckCircle2, Calendar, AlertCircle } from'lucide-react';
import { useLocation } from'../../context/LocationContext';

export const DeliveryEstimator = () => {
  const { currentLocation, checkPincode, lookupPincodeLive, updateLocation } = useLocation();
  const [pin, setPin] = useState(currentLocation.pincode ||'332001');
  const [result, setResult] = useState(() => checkPincode(currentLocation.pincode ||'332001'));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (currentLocation?.pincode) {
      setPin(currentLocation.pincode);
      setResult(checkPincode(currentLocation.pincode));
    }
  }, [currentLocation?.pincode]);

  const runCheck = async (targetPin) => {
    const clean = (targetPin ||'').trim();
    const syncRes = checkPincode(clean);
    setResult(syncRes);

    if (syncRes.valid) {
      setLoading(true);
      const liveRes = await lookupPincodeLive(clean);
      setLoading(false);
      setResult(liveRes);
      updateLocation({
        pincode: liveRes.pincode,
        area: liveRes.area,
        city: liveRes.city,
        state: liveRes.state,
        estimate: liveRes.days,
        expectedDate: liveRes.expectedDate
      });
    }
  };

  const handleCheck = (e) => {
    e.preventDefault();
    runCheck(pin);
  };

  const handlePinChange = (e) => {
    const val = e.target.value.replace(/\D/g,'').slice(0, 6);
    setPin(val);
    if (val.length === 6) {
      runCheck(val);
    }
  };

  return (
    <div className="bg-white p-3.5 rounded-xl border border-gray-200 space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold text-[#1F110B] flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-gray-500 shrink-0" />
          <span>Delivery</span>
        </span>
        <span className="text-[11px] font-medium text-gray-500">
          Free delivery above ₹499
        </span>
      </div>

      <form onSubmit={handleCheck} className="flex gap-2">
        <input
          type="text"
          maxLength={6}
          value={pin}
          onChange={handlePinChange}
          placeholder="Enter pincode"
          className="flex-1 bg-gray-50 border border-gray-200 focus:border-[#B45309] focus:bg-white rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold text-[#1F110B] focus:outline-none"
        />
        <button
          type="submit"
          className="bg-[#1F110B] hover:bg-black text-white px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0"
        >
          {loading ? 'Checking...' : 'Check'}
        </button>
      </form>

      {/* Delivery Result */}
      {result && (
        result.valid ? (
          <div className="pt-1 space-y-1 text-xs">
            <div className="flex items-center justify-between gap-2 text-[#1F110B]">
              <span className="flex items-center gap-1.5 font-semibold">
                <Truck className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                <span>Delivery by {result.expectedDate}</span>
              </span>
              <span className="text-[11px] font-medium text-[#15803D]">
                {result.days}
              </span>
            </div>
            <p className="text-[11px] text-gray-500 pl-5">
              {result.area && result.area !== result.city ? `${result.area}, ` : ''}
              {result.city}, {result.state} - {result.pincode}
            </p>
          </div>
        ) : (
          <div className="text-red-600 text-xs font-medium flex items-center gap-1.5 pt-0.5">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{result.message}</span>
          </div>
        )
      )}
    </div>
  );
};
