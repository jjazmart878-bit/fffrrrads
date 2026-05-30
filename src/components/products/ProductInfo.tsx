import { Star, ShoppingCart, ExternalLink, Store, Shield, Truck } from 'lucide-react';
import { cn, formatCurrency } from '@/lib/utils';

interface PriceOption {
  store: string;
  storeLogo?: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  inStock: boolean;
  url: string;
}

interface ProductInfoProps {
  title: string;
  rating: number;
  reviewCount: number;
  price: number;
  originalPrice?: number;
  discount?: number;
  merchantName?: string;
  merchantLogo?: string;
  priceOptions?: PriceOption[];
  affiliateNetworks?: string[];
  description?: string;
}

const networkLogos: Record<string, string> = {
  Amazon: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
  Flipkart: 'https://static-assets-web.flixcart.com/www/linchpin/fk-cp-zion/img/flipkart-plus_8d85f4.png',
  Myntra: 'https://constant.myntassets.com/web/assets/img/MyntraWebSpr_20180122.jpg',
};

function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClass = size === 'lg' ? 'w-5 h-5' : size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            sizeClass,
            i < Math.floor(rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'
          )}
        />
      ))}
    </div>
  );
}

export default function ProductInfo({
  title,
  rating,
  reviewCount,
  price,
  originalPrice,
  discount,
  merchantName,
  merchantLogo,
  priceOptions,
  affiliateNetworks,
}: ProductInfoProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-white leading-tight">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <StarRating rating={rating} size="md" />
        <span className="text-sm text-gray-400">
          {rating.toFixed(1)} ({reviewCount.toLocaleString()} reviews)
        </span>
      </div>

      <div className="flex items-end gap-3 flex-wrap">
        <span className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
          {formatCurrency(price)}
        </span>
        {originalPrice && (
          <span className="text-xl text-gray-500 line-through">
            {formatCurrency(originalPrice)}
          </span>
        )}
        {discount && (
          <span className="px-2.5 py-1 rounded-lg bg-green-500/20 text-green-400 text-sm font-bold border border-green-500/30">
            {discount}% OFF
          </span>
        )}
      </div>

      {merchantName && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
          {merchantLogo ? (
            <img src={merchantLogo} alt={merchantName} className="w-10 h-10 rounded-lg object-contain bg-white" />
          ) : (
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
              <Store className="w-5 h-5 text-gray-400" />
            </div>
          )}
          <div>
            <p className="text-sm text-gray-400">Sold by</p>
            <p className="text-white font-medium">{merchantName}</p>
          </div>
        </div>
      )}

      {affiliateNetworks && affiliateNetworks.length > 0 && (
        <div>
          <p className="text-sm text-gray-400 mb-2">Available on</p>
          <div className="flex items-center gap-3">
            {affiliateNetworks.map((network) => (
              <div
                key={network}
                className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
              >
                {networkLogos[network] ? (
                  <img
                    src={networkLogos[network]}
                    alt={network}
                    className="h-6 object-contain"
                  />
                ) : (
                  <span className="text-xs text-gray-300 font-medium">{network}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-4 text-sm text-gray-400">
        <div className="flex items-center gap-1.5">
          <Shield className="w-4 h-4 text-green-400" />
          Secure Checkout
        </div>
        <div className="flex items-center gap-1.5">
          <Truck className="w-4 h-4 text-purple-400" />
          Free Delivery
        </div>
      </div>

      {priceOptions && priceOptions.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Compare Prices</h3>
          <div className="space-y-2">
            {priceOptions.map((opt, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-all duration-200"
              >
                <div className="flex items-center gap-3">
                  {opt.storeLogo ? (
                    <img src={opt.storeLogo} alt={opt.store} className="w-8 h-8 rounded-lg object-contain bg-white" />
                  ) : (
                    <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                      <Store className="w-4 h-4 text-gray-400" />
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-gray-200 font-medium">{opt.store}</p>
                    {opt.originalPrice && (
                      <p className="text-xs text-gray-500 line-through">
                        {formatCurrency(opt.originalPrice)}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-lg font-bold text-white">{formatCurrency(opt.price)}</p>
                    {opt.discount && (
                      <p className="text-xs text-green-400">-{opt.discount}%</p>
                    )}
                  </div>
                  <a
                    href={opt.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1',
                      'bg-purple-600/20 text-purple-400 border border-purple-500/30',
                      'hover:bg-purple-600/30 transition-colors'
                    )}
                  >
                    View <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <a
        href={priceOptions?.[0]?.url || '#'}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'w-full py-4 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3',
          'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white',
          'hover:from-purple-500 hover:to-fuchsia-500',
          'shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50',
          'transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]'
        )}
      >
        <ShoppingCart className="w-6 h-6" />
        View Best Price
        <ExternalLink className="w-5 h-5" />
      </a>
    </div>
  );
}
