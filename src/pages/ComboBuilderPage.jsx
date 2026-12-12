import React, { useState, useEffect } from'react';
import { 
  Sparkles, 
  Check, 
  Plus, 
  ShoppingBag, 
  ArrowRight, 
  ChevronRight, 
  Package, 
  Trash2, 
  CheckCircle2,
  Zap,
  RotateCcw
} from'lucide-react';
import { useCart } from'../context/CartContext';
import { useAuth } from'../context/AuthContext';

// 3 Combo Pack Box Options
const COMBO_PACK_OPTIONS = [
  {
    id:'pack-2',
    name:'2-Jar Starter Combo Box',
    subtitle:'Classic Starter Pair',
    requiredCount: 2,
    price: 449,
    mrp: 549,
    discount:'18% OFF',
    savings: 100,
    image:'/images/products/combo-2pack-duo.jpg',
    desc:'Pick any 2 Marusthali Achar jar boxes (400g each).'
  },
  {
    id:'pack-3',
    name:'3-Jar Family Combo Box',
    subtitle:'Most Loved Family Selection',
    requiredCount: 3,
    price: 649,
    mrp: 799,
    discount:'19% OFF',
    savings: 150,
    popular: true,
    image:'/images/products/combo-3pack-heritage.jpg',
    desc:'Our bestselling 3-jar combo box for daily family meals.'
  },
  {
    id:'pack-4',
    name:'4-Jar Royal Combo Box',
    subtitle:'Grand Family Crate',
    requiredCount: 4,
    price: 849,
    mrp: 1099,
    discount:'23% OFF',
    savings: 250,
    bestValue: true,
    image:'/images/products/combo-4pack-royal.jpg',
    desc:'Best value combo box with 4 full 400g Marusthali Achar jars.'
  }
];

// 12 Authentic Marusthali Achar Jar Boxes
const FLAVOUR_CATALOG = [
  { 
    id:'mango-classic', 
    name:'Classic Mango Achar', 
    image:'/images/products/marusthali-mango-jar.jpg', 
    tag:'Bestseller Jar', 
    spice:'Medium Spicy', 
    weight:'400g Glass Jar',
    category:'mango',
    desc:'Tart Ramkela mangoes sun-cured with stone-ground spices in cold-pressed mustard oil.'
  },
  { 
    id:'nimbu-khatta-meetha', 
    name:'Sweet & Tangy Nimbu Achar', 
    image:'/images/products/marusthali-lemon-jar.jpg', 
    tag:'Sun-Cured Jar', 
    spice:'Mild & Sweet', 
    weight:'400g Glass Jar',
    category:'citrus',
    desc:'Thin-skin Kagzi lemons aged in digestive black salt and pure jaggery.'
  },
  { 
    id:'stuffed-red-chilli', 
    name:'Stuffed Red Chilli Achar', 
    image:'/images/products/marusthali-chilli-jar.jpg', 
    tag:'Fiery Heritage', 
    spice:'Hot & Zesty', 
    weight:'400g Glass Jar',
    category:'spicy',
    desc:'Whole sun-dried red chillies generously stuffed with roasted amchur-rai masala.'
  },
  { 
    id:'mix-pachranga', 
    name:'Pachranga Mixed Achar', 
    image:'/images/products/marusthali-mixed-jar.jpg', 
    tag:'Pachranga Blend', 
    spice:'Medium Spicy', 
    weight:'400g Glass Jar',
    category:'all',
    desc:'Wholesome medley of mango, carrot, green chilli, lime, and ginger.'
  },
  { 
    id:'country-garlic', 
    name:'Desi Lasun (Garlic) Achar', 
    image:'/images/products/marusthali-garlic-jar.jpg', 
    tag:'Digestive Jar', 
    spice:'Rich & Pungent', 
    weight:'400g Glass Jar',
    category:'spicy',
    desc:'Golden hand-peeled garlic cloves steeped in mustard paste and aromatic spices.'
  },
  { 
    id:'green-chilli-bharwa', 
    name:'Rajasthani Green Chilli Achar', 
    image:'/images/products/marusthali-green-chilli-jar.jpg', 
    tag:'Fresh Batch', 
    spice:'Chatpata', 
    weight:'400g Glass Jar',
    category:'spicy',
    desc:'Crisp green chillies stuffed with yellow rai, fennel, and tangy amchur masala.'
  },
  { 
    id:'rajasthani-marwari', 
    name:'Royal Marwari Heritage Achar', 
    image:'/images/products/marusthali-heritage-jar.jpg', 
    tag:'Sikar Special', 
    spice:'Medium Spicy', 
    weight:'400g Glass Jar',
    category:'mango',
    desc:'Royal Shekhawati recipe prepared in glazed ceramic barnis with compounded hing.'
  },
  { 
    id:'methi-dana-aam', 
    name:'Methi Dana & Mango Achar', 
    image:'/images/products/marusthali-heritage-jar.jpg', 
    tag:'Ayurvedic Jar', 
    spice:'Mild & Wholesome', 
    weight:'400g Glass Jar',
    category:'all',
    desc:'Plump sprouted methi seeds soaked in tangy raw mango extract.'
  },
  { 
    id:'kachha-kairi', 
    name:'Crisp Green Kairi Achar', 
    image:'/images/products/mango-jar-classic.jpg', 
    tag:'Fresh Harvest', 
    spice:'Tangy Crunch', 
    weight:'400g Glass Jar',
    category:'mango',
    desc:'Early harvest raw baby mango chunks tossed with kalonji and cold-pressed mustard oil.'
  },
  { 
    id:'chatpata-spiced', 
    name:'Tangy Chatpata Mango Achar', 
    image:'/images/products/mango-jar-spiced.jpg', 
    tag:'Extra Tangy', 
    spice:'Zesty & Fiery', 
    weight:'400g Glass Jar',
    category:'spicy',
    desc:'Stone-ground cracked black pepper, roasted jeera, and dry amchur punch.'
  },
  { 
    id:'marwari-masala-mango', 
    name:'Thick Masala Mango Achar', 
    image:'/images/products/marusthali-mango-jar.jpg', 
    tag:'Rich Masala', 
    spice:'Spicy Masala', 
    weight:'400g Glass Jar',
    category:'mango',
    desc:'Generous clinging masala paste prepared with yellow rai and whole fennel.'
  },
  { 
    id:'gunda-lesua', 
    name:'Royal Gunda & Kairi Achar', 
    image:'/images/products/mango-jar-spiced.jpg', 
    tag:'Desert Delicacy', 
    spice:'Traditional', 
    weight:'400g Glass Jar',
    category:'all',
    desc:'Wild green Lasoda berries stuffed with grated mango and sun-cured in clay pots.'
  }
];

export const ComboBuilderPage = ({ onNavigate, viewParams }) => {
  const { addCustomComboToCart } = useCart();
  const { isLoggedIn, openAuthModal } = useAuth();

  const initialPack = (viewParams?.preselectedPack && COMBO_PACK_OPTIONS.find(p => p.id === viewParams.preselectedPack)) || COMBO_PACK_OPTIONS[1];
  const [selectedPack, setSelectedPack] = useState(initialPack);
  
  // Start with empty slots so customer selects their own jars without confusion
  const [selectedFlavours, setSelectedFlavours] = useState([]);

  useEffect(() => {
    if (viewParams?.preselectedPack) {
      const pack = COMBO_PACK_OPTIONS.find(p => p.id === viewParams.preselectedPack);
      if (pack) {
        setSelectedPack(pack);
      }
    }
  }, [viewParams?.preselectedPack]);

  const [filterCategory, setFilterCategory] = useState('all');

  const [includeGiftNote, setIncludeGiftNote] = useState(false);
  const [giftNoteData, setGiftNoteData] = useState({
    to:'',
    from:'',
    message:''
  });

  const [addedSuccess, setAddedSuccess] = useState(false);

  const handlePackChange = (pack) => {
    setSelectedPack(pack);
    if (selectedFlavours.length > pack.requiredCount) {
      setSelectedFlavours(selectedFlavours.slice(0, pack.requiredCount));
    }
  };

  const handleToggleFlavour = (flavourId) => {
    if (selectedFlavours.includes(flavourId)) {
      setSelectedFlavours(selectedFlavours.filter(id => id !== flavourId));
    } else {
      if (selectedFlavours.length < selectedPack.requiredCount) {
        setSelectedFlavours([...selectedFlavours, flavourId]);
      }
    }
  };

  const handleRemoveFromSlot = (index) => {
    const updated = [...selectedFlavours];
    updated.splice(index, 1);
    setSelectedFlavours(updated);
  };

  const handleAutoFill = () => {
    const bestsellers = [
      'mango-classic', 
      'nimbu-khatta-meetha', 
      'stuffed-red-chilli', 
      'mix-pachranga'
    ];
    setSelectedFlavours(bestsellers.slice(0, selectedPack.requiredCount));
  };

  const handleClearAll = () => {
    setSelectedFlavours([]);
  };

  const isBoxComplete = selectedFlavours.length === selectedPack.requiredCount;
  const remainingCount = selectedPack.requiredCount - selectedFlavours.length;

  const performAddToCart = () => {
    const payload = {
      packSize: selectedPack.name,
      price: selectedPack.price,
      mrp: selectedPack.mrp,
      packagingTheme:'Marusthali Achar Combo Box',
      flavours: selectedFlavours.map(id => {
        const item = FLAVOUR_CATALOG.find(f => f.id === id);
        return item ? item.name : id;
      }),
      giftNote: includeGiftNote && (giftNoteData.to || giftNoteData.message) ? giftNoteData : null
    };

    addCustomComboToCart(payload);
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
    }, 2500);
  };

  const handleAddToCart = () => {
    if (!isBoxComplete) return;
    if (!isLoggedIn) {
      openAuthModal(() => {
        performAddToCart();
      });
      return;
    }
    performAddToCart();
  };

  const handleBuyNow = () => {
    if (!isBoxComplete) return;
    if (!isLoggedIn) {
      openAuthModal(() => {
        performAddToCart();
        onNavigate('checkout');
      });
      return;
    }
    performAddToCart();
    onNavigate('checkout');
  };

  const filteredFlavours = FLAVOUR_CATALOG.filter(f => {
    if (filterCategory ==='all') return true;
    if (filterCategory ==='mango') return f.category ==='mango';
    if (filterCategory ==='spicy') return f.category ==='spicy';
    if (filterCategory ==='citrus') return f.category ==='citrus';
    return true;
  });

  return (
    <div className="bg-white min-h-screen pb-32">
      
      {/* Compact Clean Header */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-4 pb-3 border-b border-gray-100">
        <h1 className="font-serif text-xl sm:text-2xl font-bold text-[#1F110B]">
          Build Your Combo
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">
          Pick a box size and select your favorite pickle jars.
        </p>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-4 space-y-5">
        
        {/* ================= STEP 1: CHOOSE COMBO BOX SIZE ================= */}
        <section className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-xs">
          <div className="flex items-center gap-2 pb-3 border-b border-gray-100 mb-4">
            <span className="w-5 h-5 rounded-full bg-[#D97706] text-white text-[11px] font-bold flex items-center justify-center">1</span>
            <h2 className="font-serif text-base sm:text-lg font-bold text-[#1F110B]">
              Select Combo Size
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {COMBO_PACK_OPTIONS.map(pack => {
              const isSelected = selectedPack.id === pack.id;
              return (
                <button
                  key={pack.id}
                  onClick={() => handlePackChange(pack)}
                  className={`text-left p-3 sm:p-4 rounded-xl border-2 transition-all relative flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? 'border-[#D97706] bg-[#FFFDF9] shadow-sm'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  {pack.popular && (
                    <span className="absolute -top-2.5 left-3 bg-[#F5A623] text-[#1F110B] font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full">
                      Popular
                    </span>
                  )}
                  {pack.bestValue && (
                    <span className="absolute -top-2.5 left-3 bg-[#1E5631] text-white font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full">
                      Best Value
                    </span>
                  )}

                  <div className="flex sm:block items-center gap-3">
                    <div className="relative w-20 h-20 sm:w-full sm:h-32 shrink-0 rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                      <img src={pack.image} alt={pack.name} className="w-full h-full object-cover" />
                      <span className="hidden sm:inline-block absolute top-2 left-2 text-[10px] font-bold text-white bg-black/75 px-2 py-0.5 rounded">
                        {pack.requiredCount} Jars
                      </span>
                      <span className="absolute top-1 right-1 sm:top-2 sm:right-2 text-[9px] sm:text-[10px] font-bold text-white bg-red-600 px-1.5 py-0.5 rounded">
                        {pack.discount}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0 sm:mt-2.5">
                      <h3 className="font-serif font-bold text-sm sm:text-base text-[#1F110B] truncate">
                        {pack.name}
                      </h3>
                      <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-1">
                        {pack.requiredCount} Jars • {pack.desc}
                      </p>
                      <div className="flex items-baseline justify-between mt-1.5 sm:pt-2 sm:border-t sm:border-gray-100">
                        <div>
                          <span className="text-base sm:text-lg font-extrabold text-[#1F110B]">
                            ₹{pack.price}
                          </span>
                          <span className="text-[11px] text-gray-400 line-through ml-1.5">
                            ₹{pack.mrp}
                          </span>
                        </div>
                        <span className="text-[11px] font-semibold text-[#1E5631]">
                          Save ₹{pack.savings}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ================= STEP 2: LIVE ACHAR BOX SLOTS & FLAVOUR JAR BOXES ================= */}
        <section className="bg-white rounded-2xl p-4 sm:p-6 border border-gray-200 shadow-xs space-y-4">
          
          <div className="flex items-center justify-between pb-3 border-b border-gray-100 gap-2">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#D97706] text-white text-[11px] font-bold flex items-center justify-center">2</span>
              <h2 className="font-serif text-base sm:text-lg font-bold text-[#1F110B]">
                Choose Pickles ({selectedFlavours.length}/{selectedPack.requiredCount})
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleAutoFill}
                className="inline-flex items-center gap-1 bg-amber-50 hover:bg-amber-100 text-[#1F110B] text-[11px] font-semibold px-2.5 py-1.5 rounded-lg border border-amber-200 transition-colors cursor-pointer"
              >
                <Zap className="w-3 h-3 fill-current text-amber-600" />
                <span>Auto-Fill</span>
              </button>
              {selectedFlavours.length > 0 && (
                <button
                  onClick={handleClearAll}
                  className="inline-flex items-center gap-1 text-red-600 hover:bg-red-50 text-[11px] font-semibold px-2.5 py-1.5 rounded-lg border border-red-200 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          </div>

          {/* --- COMPACT LIVE ACHAR BOX TRAY --- */}
          <div className="bg-gray-50 rounded-xl p-3 border border-gray-200">
            <div className="flex items-center justify-between mb-2.5 text-[11px] font-semibold">
              <span className="text-[#1F110B] flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5 text-[#D97706]" />
                <span>{selectedPack.name}</span>
                <span className={isBoxComplete ? 'text-[#1E5631]' : 'text-amber-700'}>
                  • {isBoxComplete ? 'Ready' : `Add ${remainingCount} more`}
                </span>
              </span>
              <span className="text-[#1F110B] bg-amber-100 px-2 py-0.5 rounded-full font-bold">
                {selectedFlavours.length} / {selectedPack.requiredCount}
              </span>
            </div>

            {/* Compact Slots Grid */}
            <div className={`grid gap-2.5 ${
              selectedPack.requiredCount === 2 
                ? 'grid-cols-2'
                : selectedPack.requiredCount === 3 
                ? 'grid-cols-3'
                : 'grid-cols-2 sm:grid-cols-4'
            }`}>
              {Array.from({ length: selectedPack.requiredCount }).map((_, idx) => {
                const flavourId = selectedFlavours[idx];
                const flavour = flavourId ? FLAVOUR_CATALOG.find(f => f.id === flavourId) : null;

                return (
                  <div 
                    key={idx}
                    className={`rounded-xl p-2 flex flex-col justify-between transition-all ${
                      flavour 
                        ? 'bg-white border border-[#D97706] shadow-xs'
                        : 'border border-dashed border-gray-300 bg-white/70 min-h-[76px] items-center justify-center text-center'
                    }`}
                  >
                    {flavour ? (
                      <div className="flex items-center gap-2">
                        <img
                          src={flavour.image}
                          alt={flavour.name}
                          className="w-10 h-10 rounded-lg object-cover border border-gray-200 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] font-bold text-[#1F110B] truncate">
                            {flavour.name}
                          </p>
                          <p className="text-[10px] text-gray-500 truncate">{flavour.weight}</p>
                        </div>
                        <button
                          onClick={() => handleRemoveFromSlot(idx)}
                          className="text-red-500 hover:bg-red-50 p-1 rounded cursor-pointer shrink-0"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="py-1 text-center">
                        <span className="text-xs font-bold text-gray-400 block">+ Box #{idx + 1}</span>
                        <span className="text-[10px] text-gray-400">Tap below</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* --- CATEGORY FILTER TABS --- */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {[
              { id:'all', label:'All'},
              { id:'mango', label:'Mango'},
              { id:'spicy', label:'Spicy'},
              { id:'citrus', label:'Nimbu & Tangy'}
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilterCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap cursor-pointer ${
                  filterCategory === tab.id
                    ?'bg-[#2D1810] text-[#FBBF24] shadow-xs'
                    :'bg-[#FAF5EC] text-[#1F110B] border border-[#D5C7B8] hover:bg-amber-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* --- 12 ACHAR JAR BOXES GRID --- */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filteredFlavours.map(flavour => {
              const isSelected = selectedFlavours.includes(flavour.id);
              const isBoxFull = selectedFlavours.length >= selectedPack.requiredCount && !isSelected;

              return (
                <div
                  key={flavour.id}
                  onClick={() => !isBoxFull && handleToggleFlavour(flavour.id)}
                  className={`p-2.5 sm:p-3 rounded-xl border transition-all flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? 'border-[#1E5631] bg-emerald-50/60 shadow-sm'
                      : isBoxFull
                      ? 'border-gray-200 bg-gray-50 opacity-55 cursor-not-allowed'
                      : 'border-gray-200 bg-white hover:border-[#D97706]'
                  }`}
                >
                  <div className="space-y-2">
                    {/* Square Jar Image (No overlay badge) */}
                    <div className="relative w-full aspect-square rounded-lg overflow-hidden border border-gray-100 bg-gray-50">
                      <img
                        src={flavour.image}
                        alt={flavour.name}
                        className="w-full h-full object-cover"
                      />
                      {isSelected && (
                        <div className="absolute inset-0 bg-[#1E5631]/35 flex items-center justify-center text-white">
                          <div className="bg-[#1E5631] text-white px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 shadow">
                            <Check className="w-3.5 h-3.5 stroke-[3]" /> Added
                          </div>
                        </div>
                      )}
                    </div>

                    <div>
                      <h4 className="font-serif font-bold text-xs sm:text-sm text-[#1F110B] line-clamp-1">
                        {flavour.name}
                      </h4>
                      <p className="text-[11px] text-gray-500 mt-0.5">
                        400g • {flavour.spice}
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 mt-2">
                    <button
                      type="button"
                      disabled={isBoxFull}
                      className={`w-full py-1.5 px-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#1E5631] text-white'
                          : isBoxFull
                          ? 'bg-gray-200 text-gray-500'
                          : 'bg-[#F5A623] hover:bg-[#E09415] text-[#1F110B]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          <span>Added</span>
                        </>
                      ) : isBoxFull ? (
                        <span>Box Full</span>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5 stroke-[3]" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </section>

        {/* ================= STEP 3 (OPTIONAL): ADD NOTE ================= */}
        {/* ================= STEP 3 (OPTIONAL): GIFT NOTE ================= */}
        <section className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-xs">
          <div
            onClick={() => setIncludeGiftNote(prev => !prev)}
            className="flex items-center justify-between gap-2 cursor-pointer select-none"
          >
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#1E5631] text-white text-[11px] font-bold flex items-center justify-center">3</span>
              <div>
                <h2 className="font-serif text-base sm:text-lg font-bold text-[#1F110B] leading-tight">
                  Gift Note <span className="text-xs font-normal text-gray-400">(Optional)</span>
                </h2>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={includeGiftNote}
              onClick={(e) => {
                e.stopPropagation();
                setIncludeGiftNote(prev => !prev);
              }}
              className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                includeGiftNote ? 'bg-[#1E5631]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                  includeGiftNote ? 'translate-x-4.5' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {includeGiftNote && (
            <div className="pt-3.5 mt-3 border-t border-gray-100 space-y-2.5 animate-fadeIn">
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] font-medium text-gray-600 block mb-1">To</label>
                  <input
                    type="text"
                    placeholder="Receiver name"
                    value={giftNoteData.to}
                    onChange={(e) => setGiftNoteData({ ...giftNoteData, to: e.target.value })}
                    className="w-full bg-white border border-gray-300 rounded-lg px-2.5 py-2 text-xs text-[#1F110B] focus:outline-none focus:border-[#D97706]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-medium text-gray-600 block mb-1">From</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={giftNoteData.from}
                    onChange={(e) => setGiftNoteData({ ...giftNoteData, from: e.target.value })}
                    className="w-full bg-white border border-gray-300 rounded-lg px-2.5 py-2 text-xs text-[#1F110B] focus:outline-none focus:border-[#D97706]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-medium text-gray-600">Message</label>
                  <span className="text-[10px] text-gray-400">{giftNoteData.message.length}/120</span>
                </div>
                <textarea
                  rows={2}
                  maxLength={120}
                  placeholder="Write a short message for the box..."
                  value={giftNoteData.message}
                  onChange={(e) => setGiftNoteData({ ...giftNoteData, message: e.target.value })}
                  className="w-full bg-white border border-gray-300 rounded-lg px-2.5 py-2 text-xs text-[#1F110B] focus:outline-none focus:border-[#D97706] resize-none"
                />
              </div>
            </div>
          )}
        </section>

      </div>

      {/* ================= STICKY BOTTOM SUMMARY BAR ================= */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t-2 border-[#D97706] shadow-xl py-2.5 sm:py-3 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-3">
          
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-serif font-black text-xs sm:text-base text-[#1F110B] truncate">
                {selectedPack.name}
              </span>
              <span className="text-[10px] sm:text-xs font-extrabold text-rose-800 bg-rose-100 px-1.5 py-0.5 rounded">
                {selectedPack.discount}
              </span>
            </div>

            <p className="text-[11px] sm:text-xs text-[#4A3B32] mt-0.5">
              {isBoxComplete ? (
                <span className="text-[#1E5631] font-extrabold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>All {selectedPack.requiredCount} Achar Boxes ready!</span>
                </span>
              ) : (
                <span className="text-[#B45309] font-extrabold">
                  Pick {remainingCount} more Achar Box{remainingCount > 1 ?'es':''} to complete
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div className="text-right">
              <span className="text-[9px] text-[#4A3B32] uppercase font-extrabold block">Total</span>
              <div className="flex items-baseline gap-1">
                <span className="text-base sm:text-2xl font-black text-[#1F110B]">
                  ₹{selectedPack.price}
                </span>
                <span className="text-xs text-gray-400 line-through hidden sm:inline">
                  ₹{selectedPack.mrp}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleAddToCart}
                disabled={!isBoxComplete}
                className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-full font-black text-xs sm:text-sm flex items-center gap-1.5 transition-all shadow-md cursor-pointer ${
                  isBoxComplete
                    ?'bg-[#F5A623] hover:bg-[#E09415] text-[#1F110B] active:scale-95'
                    :'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {addedSuccess 
                    ?'✓ Added!'
                    : isBoxComplete 
                    ?'Add Combo to Cart'
                    : `Pick ${remainingCount} More`}
                </span>
              </button>

              {isBoxComplete && (
                <button
                  onClick={handleBuyNow}
                  className="bg-[#1E5631] hover:bg-[#153e23] text-white font-black text-xs sm:text-sm px-4 sm:px-5 py-2.5 sm:py-3 rounded-full shadow-md transition-all active:scale-95 hidden sm:flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Buy Combo Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

          </div>

        </div>
      </div>

    </div>
  );
};

export default ComboBuilderPage;
