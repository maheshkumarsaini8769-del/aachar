import React, { useState } from 'react';
import { Share2, Check } from 'lucide-react';

/**
 * Triggers the native OS Share Sheet directly (like mobile apps) via Web Share API,
 * with a clean clipboard-copy fallback when native share is unavailable.
 */
export const ProductShareButton = ({
  product,
  buttonClassName = 'p-1.5 rounded-full hover:bg-gray-100 text-brand-brownMuted transition-colors flex items-center gap-1 cursor-pointer',
}) => {
  const [copied, setCopied] = useState(false);

  const productUrl = product?.id
    ? `${window.location.origin}/product/${product.id}`
    : window.location.href;

  const shareText = product?.name
    ? `${product.name}${product.price ? ` (₹${product.price})` : ''} - Marusthali Achar`
    : 'Check out this pickle from Marusthali Achar!';

  const handleShare = async (e) => {
    e.stopPropagation();

    if (navigator.share) {
      try {
        await navigator.share({
          title: product?.name || 'Marusthali Achar',
          text: shareText,
          url: productUrl,
        });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }

    // Fallback for browsers without Web Share API
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(productUrl);
      } else {
        const input = document.createElement('input');
        input.value = productUrl;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className={buttonClassName}
      title="Share product"
      aria-label="Share product"
    >
      {copied ? (
        <Check className="w-4 h-4 text-[#15803D]" />
      ) : (
        <Share2 className="w-4 h-4" />
      )}
      {copied && (
        <span className="text-[10px] font-bold text-[#15803D]">Copied!</span>
      )}
    </button>
  );
};
