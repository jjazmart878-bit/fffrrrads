const storeLogos: Record<string, string> = {
  amazon: 'https://cdn.worldvectorlogo.com/logos/amazon-1.svg',
  'amazon india': 'https://cdn.worldvectorlogo.com/logos/amazon-1.svg',
  flipkart: 'https://cdn.worldvectorlogo.com/logos/flipkart.svg',
  myntra: 'https://cdn.worldvectorlogo.com/logos/myntra-1.svg',
  ajio: 'https://cdn.worldvectorlogo.com/logos/ajio.svg',
  'tata cliq': 'https://latestlogo.com/wp-content/uploads/2024/01/tata-cliq-logo.svg',
  nykaa: 'https://cdn.worldvectorlogo.com/logos/nykaa-1.svg',
  snapdeal: 'https://cdn.worldvectorlogo.com/logos/snapdeal.svg',
  meesho: 'https://companieslogo.com/img/orig/meesho_BIG-b932954e.svg?t=1720244494',
  croma: 'https://cdn.worldvectorlogo.com/logos/croma-1.svg',
  pepperfry: 'https://cdn.worldvectorlogo.com/logos/pepperfry-1.svg',
  lenskart: 'https://cdn.worldvectorlogo.com/logos/lenskart-1.svg',
  boat: 'https://cdn.worldvectorlogo.com/logos/boAt-logo.svg',
};

const storeColors: Record<string, string> = {
  amazon: 'bg-orange-500/10 border-orange-500/20',
  'amazon india': 'bg-orange-500/10 border-orange-500/20',
  flipkart: 'bg-blue-500/10 border-blue-500/20',
  myntra: 'bg-pink-500/10 border-pink-500/20',
  ajio: 'bg-yellow-500/10 border-yellow-500/20',
  'tata cliq': 'bg-cyan-500/10 border-cyan-500/20',
  nykaa: 'bg-fuchsia-500/10 border-fuchsia-500/20',
  snapdeal: 'bg-red-500/10 border-red-500/20',
  meesho: 'bg-green-500/10 border-green-500/20',
  croma: 'bg-red-600/10 border-red-600/20',
  pepperfry: 'bg-amber-500/10 border-amber-500/20',
  lenskart: 'bg-indigo-500/10 border-indigo-500/20',
  boat: 'bg-red-500/10 border-red-500/20',
};

export function getStoreLogo(storeName: string): string | undefined {
  const key = storeName.toLowerCase().trim();
  return storeLogos[key] || storeLogos[key.replace(/ india$/, '')];
}

export function getStoreColor(storeName: string): string {
  const key = storeName.toLowerCase().trim();
  return storeColors[key] || storeColors[key.replace(/ india$/, '')] || 'bg-primary/10 border-primary/20';
}
