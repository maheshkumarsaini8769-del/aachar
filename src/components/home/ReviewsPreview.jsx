import React from'react';
import { Star, ArrowRight, PenTool, Camera, MapPin } from'lucide-react';
import { initialReviews } from'../../data/reviews';
import { products } from'../../data/products';

export const ReviewsPreview = ({ onNavigate }) => {
  const productMap = React.useMemo(() => {
    const map = {};
    products.forEach(p => {
      map[p.id] = p;
    });
    return map;
  }, []);

  return (
    <section id="customer-reviews" className="py-12 sm:py-16 bg-transparent border-b border-[#E5D9C5]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-sm font-medium text-[#1E5631] mb-1.5 tabular-nums">
              <Star className="w-4 h-4 fill-current text-[#D97706]" />
              <span>4.8 / 5.0 rating (1,234 reviews)</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F110B] tracking-tight">
              Customer Reviews
            </h2>
            <p className="text-sm sm:text-base text-[#5A493F] mt-2">
              Authentic feedback and photo reviews from pickle lovers across India
            </p>
          </div>

          <div className="flex items-center gap-4 self-start md:self-auto">
            <button
              onClick={() => onNavigate('reviews', { openWriteModal: true })}
              className="bg-[#F5A623] hover:bg-[#E09415] text-[#1F110B] font-semibold text-xs sm:text-sm px-4 py-2 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <PenTool className="w-4 h-4" />
              <span>Write a Review</span>
            </button>

            <button
              onClick={() => onNavigate('reviews')}
              className="flex items-center gap-1.5 text-sm font-semibold text-[#1E5631] hover:underline cursor-pointer"
            >
              <span>View all 1,234 reviews</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {initialReviews.slice(0, 3).map(rev => {
            const product = productMap[rev.productId] || products[0];

            return (
              <div 
                key={rev.id}
                className="bg-[#FFFDF9] p-6 rounded-2xl border border-[#E2D6C3] flex flex-col justify-between hover:border-[#B45309] transition-colors duration-200 group"
              >
                <div className="space-y-4">
                  {/* Top Bar: Product & Location */}
                  <div className="flex items-center justify-between gap-2">
                    <div 
                      onClick={() => onNavigate('product-detail', { productId: product.id })}
                      className="cursor-pointer inline-flex items-center gap-1.5 bg-[#FAF4E6] hover:bg-[#F3E8D2] border border-[#E2D6C3] rounded-lg py-1 px-2.5 text-xs text-[#2D1810] transition-colors max-w-[62%]"
                      title={`View ${product.name}`}
                    >
                      <img
                        src={product.image ||'/images/products/marusthali-mango-jar.jpg'}
                        alt={product.name}
                        className="w-4 h-4 rounded-sm object-cover shrink-0"
                      />
                      <span className="font-medium truncate text-[#1F110B]">
                        {product.name}
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1 text-xs font-medium text-[#5A493F] shrink-0">
                      <MapPin className="w-3.5 h-3.5 text-[#8C5E35]" />
                      <span>{rev.location ||'Rajasthan'}</span>
                    </div>
                  </div>

                  {/* Stars & Date */}
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex text-[#D97706] gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < rev.rating ?'fill-current text-[#D97706]':'text-[#E2D6C3]'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#8C7A6B] tabular-nums">{rev.date}</span>
                  </div>

                  {/* Comment */}
                  <p className="text-sm text-[#2D1810] leading-relaxed">
                    "{rev.comment}"
                  </p>

                  {/* Review images if available */}
                  {rev.images && rev.images.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center gap-1 text-xs text-[#5A493F] font-medium">
                        <Camera className="w-3.5 h-3.5 text-[#1E5631]" />
                        <span>Customer photo</span>
                      </div>
                      <div className="flex gap-2">
                        {rev.images.map((img, idx) => (
                          <div
                            key={idx}
                            onClick={() => onNavigate('reviews')}
                            className="cursor-pointer relative overflow-hidden rounded-xl border border-[#E2D6C3] bg-[#FAF4E6]"
                          >
                            <img 
                              src={img} 
                              alt="Customer Review" 
                              className="w-14 h-14 object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Reviewer Details */}
                <div className="pt-4 border-t border-[#E2D6C3] flex items-center justify-between text-xs mt-5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#FAF4E6] border border-[#E2D6C3] flex items-center justify-center font-semibold text-[#1F110B] text-xs">
                      {rev.userName ? rev.userName[0].toUpperCase() :'U'}
                    </div>
                    <div>
                      <div className="font-semibold text-[#1F110B] text-sm">{rev.userName}</div>
                      <div className="text-xs text-[#8C7A6B]">{rev.location}</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
