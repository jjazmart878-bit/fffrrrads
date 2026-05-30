import { Link } from 'react-router-dom';
import { FaInstagram, FaXTwitter, FaYoutube, FaFacebook, FaLinkedin } from 'react-icons/fa6';
import Logo from '@/components/common/Logo';

const footerLinks = {
  company: {
    title: 'Company',
    links: [
      { label: 'About Us', path: '/about' },
      { label: 'Affiliate Disclosure', path: '/disclosure' },
      { label: 'Privacy Policy', path: '/privacy' },
      { label: 'Terms of Service', path: '/terms' },
    ],
  },
  categories: {
    title: 'Categories',
    links: [
      { label: 'Electronics', path: '/categories/electronics' },
      { label: 'Fashion', path: '/categories/fashion' },
      { label: 'Home & Kitchen', path: '/categories/home-kitchen' },
      { label: 'Beauty', path: '/categories/beauty' },
      { label: 'Sports', path: '/categories/sports' },
      { label: 'Books', path: '/categories/books' },
    ],
  },
  stores: {
    title: 'Stores',
    links: [
      { label: 'Amazon India', path: '/stores/amazon' },
      { label: 'Flipkart', path: '/stores/flipkart' },
      { label: 'Myntra', path: '/stores/myntra' },
      { label: 'Ajio', path: '/stores/ajio' },
      { label: 'Tata Cliq', path: '/stores/tata-cliq' },
      { label: 'Nykaa', path: '/stores/nykaa' },
    ],
  },
  coupons: {
    title: 'Coupons',
    links: [
      { label: 'Hot Deals', path: '/coupons/hot-deals' },
      { label: "Today's Deals", path: '/coupons/todays-deals' },
      { label: 'Coupon Codes', path: '/coupons/codes' },
      { label: 'Special Offers', path: '/coupons/offers' },
      { label: 'Clearance Sale', path: '/coupons/clearance' },
    ],
  },
  support: {
    title: 'Support',
    links: [
      { label: 'Contact Us', path: '/contact' },
      { label: 'FAQ', path: '/faq' },
      { label: 'Help Center', path: '/help' },
      { label: 'Sitemap', path: '/sitemap' },
    ],
  },
};

const socialLinks = [
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaXTwitter, href: '#', label: 'X (Twitter)' },
  { icon: FaYoutube, href: '#', label: 'YouTube' },
  { icon: FaFacebook, href: '#', label: 'Facebook' },
  { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
];

const paymentLogos = [
  'Visa', 'Mastercard', 'UPI', 'PayPal', 'Razorpay', 'Paytm',
];

export default function Footer() {
  return (
    <footer className="relative footer-paw">
      <div className="bg-card border-t border-white/[0.05]">
        <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 pt-16 pb-12">
            {Object.values(footerLinks).map((column) => (
              <div key={column.title}>
                <h4 className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">
                  {column.title}
                </h4>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="text-sm text-neutral-500 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="py-8 border-t border-white/[0.05]">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <Logo className="h-28" />

              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-neutral-500 hover:text-white hover:bg-white/[0.08] hover:border-white/20 transition-all"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {paymentLogos.map((logo) => (
                <span
                  key={logo}
                  className="px-3 py-1.5 text-xs font-medium text-neutral-500 bg-white/[0.02] border border-white/[0.04] rounded-lg"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.05]">
          <div className="max-w-[90rem] mx-auto px-5 sm:px-8 lg:px-10 py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
              <p>&copy; {new Date().getFullYear()} CouponKitty. All rights reserved.</p>
              <p>Made in India</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
