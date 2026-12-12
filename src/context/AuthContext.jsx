import React, { createContext, useContext, useState, useEffect } from'react';

const AuthContext = createContext();

const DEFAULT_ORDERS = [
  {
    id:'ORD-910452',
    orderId:'ORD-910452',
    date:'13 Oct 2026',
    time:'08:30 AM',
    subtotal: 538,
    shipping: 0,
    discount: 40,
    total: 498,
    status:'Out for Delivery',
    currentStep: 4,
    currentLocation:'Sikar Local Delivery Hub (Near Kalyan Circle) — Delivery Partner Out on Route',
    statusText:'Out for Delivery Today (Arriving by 02:00 PM)',
    trackingNumber:'BD910452881IN',
    awb:'BD910452881IN',
    courier:'BlueDart Express Air',
    estimatedDelivery:'Expected Today, 13 Oct 2026 by 02:00 PM',
    deliveryAddress:'Mahesh Saini • H. No. 125, Ward No. 5, Near Old Bus Stand, Sikar, Rajasthan - 332001',
    trackingSteps: [
      { title:'Order Confirmed at Sikar Kitchen', location:'Marusthali Barni Kitchen, Sikar', desc:'Fresh batch verified & allocated for packing', time:'11 Oct, 04:15 PM', done: true, current: false },
      { title:'Triple-Sealed & Bubble-Packed', location:'Sikar Packaging Unit', desc:'5-layer shockproof glass jar box sealed', time:'11 Oct, 07:30 PM', done: true, current: false },
      { title:'In Transit via BlueDart Express', location:'Jaipur–Sikar Highway Hub', desc:'Parcel arrived at destination city sorting facility', time:'12 Oct, 09:20 PM', done: true, current: false },
      { title:'Out for Delivery (Abhi Aapke Shehar Me Hai)', location:'Near Kalyan Circle, Sikar (3.2 km away)', desc:'Delivery partner Vikram Singh (+91 94140-88210) is on the way to your address', time:'13 Oct, 08:30 AM', done: true, current: true },
      { title:'Delivered at Doorstep', location:'Ward No. 5, Sikar', desc:'Will be handed over safely with OTP verification', time:'Expected by 2:00 PM', done: false, current: false }
    ],
    items: [
      {
        id:'ker-sangri-achar',
        productId:'ker-sangri-achar',
        name:'Royal Marwari Ker Sangri Pickle',
        size:'500 g',
        weight:'500 g',
        price: 349,
        quantity: 1,
        qty: 1,
        image:'/images/products/marusthali-mixed-jar.jpg'
      },
      {
        id:'aam-classic',
        productId:'aam-classic',
        name:'Classic Mango Pickle',
        size:'250 g',
        weight:'250 g',
        price: 149,
        quantity: 1,
        qty: 1,
        image:'/images/products/marusthali-mango-jar.jpg'
      }
    ],
    address: {
      fullName:'Mahesh Saini',
      phone:'+91 9876543210',
      pincode:'332001',
      addressLine:'H. No. 125, Ward No. 5, Near Old Bus Stand',
      city:'Sikar',
      state:'Rajasthan',
      addressType:'Home'
    },
    paymentMethod:'UPI (PhonePe)'
  },
  {
    id:'ORD-882914',
    orderId:'ORD-882914',
    date:'12 Oct 2026',
    time:'11:15 AM',
    subtotal: 498,
    shipping: 0,
    discount: 0,
    total: 498,
    status:'In Transit',
    currentStep: 3,
    currentLocation:'Jaipur Regional Sorting Hub (NH-52) — Dispatched towards your city',
    statusText:'Shipped via BlueDart Express (Expected Tomorrow)',
    trackingNumber:'BD882914725IN',
    awb:'BD882914725IN',
    courier:'BlueDart Express Air',
    estimatedDelivery:'Expected Delivery: 14 Oct 2026, by 04:00 PM',
    deliveryAddress:'Mahesh Saini • H. No. 125, Ward No. 5, Near Old Bus Stand, Sikar, Rajasthan - 332001',
    trackingSteps: [
      { title:'Order Confirmed at Sikar Kitchen', location:'Marusthali Barni Kitchen, Sikar', desc:'Fresh batch verified & allocated for packing', time:'12 Oct, 11:15 AM', done: true, current: false },
      { title:'Triple-Sealed & Bubble-Packed', location:'Sikar Packaging Unit', desc:'5-layer shockproof glass jar box sealed', time:'12 Oct, 03:40 PM', done: true, current: false },
      { title:'In Transit (Jaipur Sorting Hub Par Pahunch Gaya Hai)', location:'Jaipur Express Hub, Rajasthan', desc:'Scanned at regional sorting hub & loaded for next-day delivery vehicle', time:'13 Oct, 06:20 AM', done: true, current: true },
      { title:'Out for Delivery', location:'Destination City Hub', desc:'Courier partner will call before reaching gate', time:'Expected 14 Oct Morning', done: false, current: false },
      { title:'Delivered', location:'Customer Doorstep', desc:'Handed over safely at doorstep', time:'Expected 14 Oct', done: false, current: false }
    ],
    items: [
      {
        id:'aam-classic',
        productId:'aam-classic',
        name:'Classic Mango Pickle',
        size:'500 g',
        weight:'500 g',
        price: 249,
        quantity: 1,
        qty: 1,
        image:'/images/products/marusthali-mango-jar.jpg'
      },
      {
        id:'nimbu-khatta-meetha',
        productId:'nimbu-khatta-meetha',
        name:'Sweet & Tangy Lemon Pickle',
        size:'500 g',
        weight:'500 g',
        price: 249,
        quantity: 1,
        qty: 1,
        image:'/images/products/marusthali-lemon-jar.jpg'
      }
    ],
    address: {
      fullName:'Mahesh Saini',
      phone:'+91 9876543210',
      pincode:'332001',
      addressLine:'H. No. 125, Ward No. 5, Near Old Bus Stand',
      city:'Sikar',
      state:'Rajasthan',
      addressType:'Home'
    },
    paymentMethod:'UPI (PhonePe / GPay)'
  },
  {
    id:'ORD-774120',
    orderId:'ORD-774120',
    date:'28 Sep 2026',
    time:'05:30 PM',
    subtotal: 749,
    shipping: 0,
    discount: 100,
    total: 649,
    status:'Delivered',
    currentStep: 5,
    currentLocation:'Delivered at H. No. 125, Ward No. 5, Sikar (Received by Mahesh Saini)',
    statusText:'Delivered on 01 Oct 2026',
    trackingNumber:'DLV77412099IN',
    awb:'DLV77412099IN',
    courier:'Delhivery Surface Express',
    estimatedDelivery:'Delivered on 01 Oct 2026 at 01:45 PM',
    deliveryAddress:'Mahesh Saini • H. No. 125, Ward No. 5, Near Old Bus Stand, Sikar, Rajasthan - 332001',
    trackingSteps: [
      { title:'Order Confirmed at Sikar Kitchen', location:'Marusthali Barni Kitchen, Sikar', desc:'3-Jar Family Combo Box allocated', time:'28 Sep, 05:30 PM', done: true, current: false },
      { title:'Packed in Heritage Box', location:'Sikar Packaging Unit', desc:'Checked for zero-leakage seal', time:'29 Sep, 10:00 AM', done: true, current: false },
      { title:'Shipped via Delhivery', location:'Rajasthan Transit Hub', desc:'In transit across Rajasthan', time:'30 Sep, 08:15 AM', done: true, current: false },
      { title:'Out for Delivery', location:'Sikar Delivery Center', desc:'Assigned to local Sikar delivery executive', time:'01 Oct, 09:30 AM', done: true, current: false },
      { title:'Delivered Successfully', location:'Ward No. 5, Near Old Bus Stand, Sikar', desc:'Received by Mahesh Saini at doorstep', time:'01 Oct, 01:45 PM', done: true, current: true }
    ],
    items: [
      {
        id:'lal-mirch-bharwa',
        productId:'lal-mirch-bharwa',
        name:'Stuffed Red Chilli Pickle',
        size:'500 g',
        weight:'500 g',
        price: 249,
        quantity: 1,
        qty: 1,
        image:'/images/products/marusthali-chilli-jar.jpg'
      },
      {
        id:'garlic-lahsun',
        productId:'garlic-lahsun',
        name:'Traditional Garlic Pickle',
        size:'500 g',
        weight:'500 g',
        price: 249,
        quantity: 1,
        qty: 1,
        image:'/images/products/marusthali-garlic-jar.jpg'
      },
      {
        id:'mix-pachranga',
        productId:'mix-pachranga',
        name:'Pachranga Mixed Pickle',
        size:'500 g',
        weight:'500 g',
        price: 251,
        quantity: 1,
        qty: 1,
        image:'/images/products/marusthali-mixed-jar.jpg'
      }
    ],
    address: {
      fullName:'Mahesh Saini',
      phone:'+91 9876543210',
      pincode:'332001',
      addressLine:'H. No. 125, Ward No. 5, Near Old Bus Stand',
      city:'Sikar',
      state:'Rajasthan',
      addressType:'Home'
    },
    paymentMethod:'Cash on Delivery'
  }
];

const DEFAULT_ADDRESSES = [
  {
    id:'addr_1',
    type:'Home',
    label:'Home (Primary)',
    isDefault: true,
    name:'Mahesh Saini',
    fullName:'Mahesh Saini',
    phone:'9876543210',
    street:'H. No. 125, Ward No. 5, Near Old Bus Stand',
    addressLine:'H. No. 125, Ward No. 5, Near Old Bus Stand',
    landmark:'Near Old Bus Stand',
    city:'Sikar',
    state:'Rajasthan',
    pincode:'332001'
  },
  {
    id:'addr_2',
    type:'Office',
    label:'Shop / Workshop',
    isDefault: false,
    name:'Mahesh Saini',
    fullName:'Mahesh Saini',
    phone:'9876543210',
    street:'Shop No. 12, Bajaj Road, Near Kalyan Circle',
    addressLine:'Shop No. 12, Bajaj Road, Near Kalyan Circle',
    landmark:'Near Kalyan Circle',
    city:'Sikar',
    state:'Rajasthan',
    pincode:'332001'
  }
];

function normalizeOrderShape(ord) {
  if (!ord) return DEFAULT_ORDERS[0];
  const id = ord.id || ord.orderId ||'ORD-882914';
  const items = Array.isArray(ord.items) ? ord.items.map(it => ({
    ...it,
    productId: it.productId || it.id ||'aam-classic',
    weight: it.weight || it.size ||'500 g',
    qty: it.qty || it.quantity || 1,
    price: Number(it.price) || 249,
    image: it.image ||'/images/products/marusthali-mango-jar.jpg'
  })) : DEFAULT_ORDERS[0].items;

  const status = ord.status ||'In Transit';
  const defaultCurrentLocation =
    status ==='Delivered'
      ?'Delivered safely at your doorstep'
      : status ==='Out for Delivery'
      ?'Local City Delivery Hub — Delivery Partner Out on Route'
      : status ==='Order Placed'
      ?'Marusthali Barni Kitchen, Sikar — Fresh Jars Being Packed'
      :'Jaipur Regional Sorting Hub (NH-52) — In Transit to Your City';

  return {
    ...ord,
    id,
    orderId: id,
    date: ord.date ||'12 Oct 2026',
    time: ord.time ||'11:15 AM',
    status,
    currentLocation: ord.currentLocation || defaultCurrentLocation,
    paymentMethod: ord.paymentMethod ||'UPI',
    courier: ord.courier ||'BlueDart Express Air',
    awb: ord.awb || ord.trackingNumber ||'BD882914725IN',
    trackingNumber: ord.trackingNumber || ord.awb ||'BD882914725IN',
    estimatedDelivery: ord.estimatedDelivery ||'Expected within 2–3 days',
    deliveryAddress: ord.deliveryAddress || (ord.address ? `${ord.address.fullName ||'Mahesh Saini'} • ${ord.address.addressLine ||''}, ${ord.address.city ||'Sikar'}, ${ord.address.state ||'Rajasthan'} - ${ord.address.pincode ||'332001'}` :'H. No. 125, Ward No. 5, Near Old Bus Stand, Sikar, Rajasthan - 332001'),
    subtotal: ord.subtotal || ord.total || 498,
    shipping: ord.shipping ?? 0,
    discount: ord.discount ?? 0,
    total: ord.total || 498,
    trackingSteps: Array.isArray(ord.trackingSteps) && ord.trackingSteps.length > 0
      ? ord.trackingSteps
      : DEFAULT_ORDERS[1].trackingSteps,
    items
  };
}

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('marusthali_auth_user');
      if (savedUser) {
        return JSON.parse(savedUser);
      }
      return null;
    } catch (e) {
      return null;
    }
  });

  const [userOrders, setUserOrders] = useState(() => {
    try {
      const savedOrders = localStorage.getItem('marusthali_orders');
      if (savedOrders) {
        const parsed = JSON.parse(savedOrders);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const existingIds = new Set(parsed.map(o => o.id || o.orderId));
          const merged = [
            ...parsed.map(normalizeOrderShape),
            ...DEFAULT_ORDERS.filter(d => !existingIds.has(d.id))
          ];
          return merged;
        }
      }
      return DEFAULT_ORDERS;
    } catch (e) {
      return DEFAULT_ORDERS;
    }
  });

  const [addresses, setAddresses] = useState(() => {
    try {
      const saved = localStorage.getItem('marusthali_addresses');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
      return DEFAULT_ADDRESSES;
    } catch (e) {
      return DEFAULT_ADDRESSES;
    }
  });
  const [loyaltyCoins, setLoyaltyCoins] = useState(240);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authSuccessCallback, setAuthSuccessCallback] = useState(null);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('marusthali_auth_user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('marusthali_auth_user');
      }
    } catch (e) {
      console.error('Failed to sync auth user to localStorage', e);
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem('marusthali_orders', JSON.stringify(userOrders));
    } catch (e) {
      console.error('Failed to sync orders to localStorage', e);
    }
  }, [userOrders]);

  useEffect(() => {
    try {
      localStorage.setItem('marusthali_addresses', JSON.stringify(addresses));
    } catch (e) {
      console.error('Failed to sync addresses to localStorage', e);
    }
  }, [addresses]);

  const getRegisteredUsers = () => {
    try {
      const saved = localStorage.getItem('marusthali_registered_users');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  };

  const checkUserByPhone = async (rawPhone) => {
    const cleanPhone = (rawPhone ||'').replace(/\D/g,'').slice(-10);
    // Optional backend check if API is available
    try {
      const res = await fetch(`/api/auth/check-phone?phone=${encodeURIComponent(cleanPhone)}`, {
        method:'GET',
        headers: {'Accept':'application/json'}
      });
      if (res.ok) {
        const data = await res.json();
        if (typeof data?.exists ==='boolean') {
          return { exists: data.exists, user: data.user || null };
        }
      }
    } catch {
      // Fallback to local registered user store when running static/frontend-only
    }
    const users = getRegisteredUsers();
    const found = users[cleanPhone] || null;
    return { exists: !!found, user: found };
  };

  const login = (phoneOrEmail, name) => {
    const cleanPhone = (phoneOrEmail ||'').replace(/\D/g,'').slice(-10);
    const users = getRegisteredUsers();
    const existing = users[cleanPhone];
    const savedDefault = addresses.find(a => a.isDefault) || addresses[0] || null;

    const user = existing ? {
      ...existing,
      pincode: existing.pincode || savedDefault?.pincode || '',
      addressLine: existing.addressLine || savedDefault?.addressLine || savedDefault?.street || '',
      city: existing.city || savedDefault?.city || '',
      state: existing.state || savedDefault?.state || '',
      isLoggedIn: true
    } : {
      id: `usr_${Date.now()}`,
      name: name || savedDefault?.fullName || 'Customer',
      phone: cleanPhone || phoneOrEmail,
      email:'',
      pincode: savedDefault?.pincode || '',
      addressLine: savedDefault?.addressLine || savedDefault?.street || '',
      city: savedDefault?.city || '',
      state: savedDefault?.state || '',
      isLoggedIn: true,
      memberSince: new Date().toLocaleDateString('en-IN', { month:'short', year:'numeric'}),
      tier:'Member',
      pickleCoins: 0
    };

    try {
      if (cleanPhone) {
        users[cleanPhone] = user;
        localStorage.setItem('marusthali_registered_users', JSON.stringify(users));
      }
    } catch {}

    setCurrentUser(user);
    setIsAuthModalOpen(false);

    if (authSuccessCallback && typeof authSuccessCallback ==='function') {
      authSuccessCallback(user);
      setAuthSuccessCallback(null);
    }
    return user;
  };

  const register = (registrationData) => {
    const cleanPhone = (registrationData.phone ||'').replace(/\D/g,'').slice(-10);
    const user = {
      id: `usr_${Date.now()}`,
      name: registrationData.name ||'Customer',
      phone: cleanPhone || registrationData.phone,
      email: registrationData.email ||'',
      pincode: registrationData.pincode ||'',
      addressLine: registrationData.addressLine ||'',
      city: registrationData.city ||'',
      state: registrationData.state ||'',
      isLoggedIn: true,
      memberSince: new Date().toLocaleDateString('en-IN', { month:'short', year:'numeric'}),
      tier:'Member',
      pickleCoins: 0
    };

    try {
      const users = getRegisteredUsers();
      if (cleanPhone) {
        users[cleanPhone] = user;
        localStorage.setItem('marusthali_registered_users', JSON.stringify(users));
      }
    } catch {}

    if (user.addressLine && user.pincode) {
      setAddresses(prev => {
        const alreadyExists = prev.some(
          a =>
            (a.addressLine || a.street || '').trim().toLowerCase() === user.addressLine.trim().toLowerCase() &&
            (a.pincode || '').trim() === user.pincode.trim()
        );
        if (alreadyExists) return prev;
        const created = {
          id: `addr_${Date.now()}`,
          type: 'Home',
          fullName: user.name,
          name: user.name,
          phone: user.phone,
          street: user.addressLine,
          addressLine: user.addressLine,
          city: user.city,
          state: user.state,
          pincode: user.pincode,
          isDefault: true
        };
        return [created, ...prev.map(a => ({ ...a, isDefault: false }))];
      });
    }

    setCurrentUser(user);
    setIsAuthModalOpen(false);

    if (authSuccessCallback && typeof authSuccessCallback ==='function') {
      authSuccessCallback(user);
      setAuthSuccessCallback(null);
    }
    return user;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const deleteAccount = () => {
    try {
      const cleanPhone = (currentUser?.phone || '').replace(/\D/g, '').slice(-10);
      if (cleanPhone) {
        const users = getRegisteredUsers();
        if (users[cleanPhone]) {
          delete users[cleanPhone];
          localStorage.setItem('marusthali_registered_users', JSON.stringify(users));
        }
      }
      localStorage.removeItem('marusthali_auth_user');
      localStorage.removeItem('marusthali_orders');
      localStorage.removeItem('marusthali_addresses');
      localStorage.removeItem('marusthali_wishlist');
      localStorage.removeItem('marusthali_cart');
      localStorage.removeItem('marusthali_location');
    } catch (e) {
      console.error('Failed to clear account storage', e);
    }
    setUserOrders([]);
    setAddresses([]);
    setLoyaltyCoins(0);
    setCurrentUser(null);
  };

  const updateProfile = (updatedFields) => {
    setCurrentUser(prev => {
      const nextUser = prev ? { ...prev, ...updatedFields, phone: prev.phone || updatedFields.phone } : {
        name:'Mahesh Saini',
        phone:'9876543210',
        email:'mahesh.saini@example.com',
        ...updatedFields
      };
      try {
        const cleanPhone = (nextUser.phone || '').replace(/\D/g, '').slice(-10);
        if (cleanPhone) {
          const users = getRegisteredUsers();
          users[cleanPhone] = { ...(users[cleanPhone] || {}), ...nextUser };
          localStorage.setItem('marusthali_registered_users', JSON.stringify(users));
        }
      } catch {}
      return nextUser;
    });
  };

  const changeLoginPhone = (newPhone) => {
    const cleanNew = (newPhone || '').replace(/\D/g, '').slice(-10);
    if (cleanNew.length !== 10) return false;
    setCurrentUser(prev => {
      const oldClean = (prev?.phone || '').replace(/\D/g, '').slice(-10);
      const users = getRegisteredUsers();
      const existingTarget = users[cleanNew];
      const nextUser = existingTarget
        ? { ...existingTarget, isLoggedIn: true, phone: cleanNew }
        : { ...(prev || {}), phone: cleanNew, isLoggedIn: true };
      try {
        users[cleanNew] = nextUser;
        if (oldClean && oldClean !== cleanNew && !existingTarget) {
          delete users[oldClean];
        }
        localStorage.setItem('marusthali_registered_users', JSON.stringify(users));
      } catch {}
      return nextUser;
    });
    return true;
  };

  const addAddress = (newAddr) => {
    const created = {
      ...newAddr,
      id: `addr_${Date.now()}`,
      fullName: newAddr.fullName || newAddr.name || currentUser?.name || 'Mahesh Saini',
      name: newAddr.name || newAddr.fullName || currentUser?.name || 'Mahesh Saini',
      street: newAddr.street || newAddr.addressLine || '',
      addressLine: newAddr.addressLine || newAddr.street || ''
    };
    setAddresses(prev => created.isDefault ? [created, ...prev.map(a => ({ ...a, isDefault: false }))] : [...prev, created]);
  };

  const saveCheckoutAddress = (addrForm) => {
    if (!addrForm?.addressLine || !addrForm?.pincode) return;
    setAddresses(prev => {
      const matchIdx = prev.findIndex(
        a =>
          (a.addressLine || a.street || '').trim().toLowerCase() === addrForm.addressLine.trim().toLowerCase() &&
          (a.pincode || '').trim() === addrForm.pincode.trim()
      );
      if (matchIdx >= 0) {
        return prev.map((a, idx) => ({
          ...a,
          fullName: idx === matchIdx ? (addrForm.fullName || a.fullName) : a.fullName,
          phone: idx === matchIdx ? (addrForm.phone || a.phone) : a.phone,
          city: idx === matchIdx ? (addrForm.city || a.city) : a.city,
          state: idx === matchIdx ? (addrForm.state || a.state) : a.state,
          isDefault: idx === matchIdx
        }));
      }
      const created = {
        id: `addr_${Date.now()}`,
        type: addrForm.addressType || 'Home',
        fullName: addrForm.fullName || currentUser?.name || 'Customer',
        name: addrForm.fullName || currentUser?.name || 'Customer',
        phone: addrForm.phone || currentUser?.phone || '',
        street: addrForm.addressLine,
        addressLine: addrForm.addressLine,
        city: addrForm.city || '',
        state: addrForm.state || '',
        pincode: addrForm.pincode,
        isDefault: true
      };
      return [created, ...prev.map(a => ({ ...a, isDefault: false }))];
    });
    updateProfile({
      pincode: addrForm.pincode,
      addressLine: addrForm.addressLine,
      city: addrForm.city,
      state: addrForm.state
    });
  };

  const deleteAddress = (id) => {
    setAddresses(prev => prev.filter(a => a.id !== id));
  };

  const setDefaultAddress = (id) => {
    setAddresses(prev => prev.map(a => ({ ...a, isDefault: a.id === id })));
  };

  const defaultAddress = addresses.find(a => a.isDefault) || addresses[0] || null;

  const addOrder = (orderData) => {
    const id = orderData.orderId || `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    const fullOrder = normalizeOrderShape({
      ...orderData,
      id,
      orderId: id,
      date: orderData.date || new Date().toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric'}),
      status:'Order Placed',
      currentStep: 1
    });

    setUserOrders(prev => [fullOrder, ...prev]);
    return fullOrder;
  };

  const openAuthModal = (callback = null) => {
    if (callback) setAuthSuccessCallback(() => callback);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
    setAuthSuccessCallback(null);
  };

  const normalizedOrders = (userOrders && userOrders.length > 0 ? userOrders : DEFAULT_ORDERS).map(normalizeOrderShape);
  const activeOrder = normalizedOrders[0];

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        user: currentUser,
        isLoggedIn: !!currentUser?.isLoggedIn,
        login,
        register,
        checkUserByPhone,
        logout,
        deleteAccount,
        updateProfile,
        changeLoginPhone,
        userOrders: normalizedOrders,
        orders: normalizedOrders,
        addresses,
        defaultAddress,
        loyaltyCoins,
        setLoyaltyCoins,
        addAddress,
        saveCheckoutAddress,
        deleteAddress,
        setDefaultAddress,
        activeOrder,
        addOrder,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
