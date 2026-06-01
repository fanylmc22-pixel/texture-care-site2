import { IMAGES } from '../data';

const PRODUCTS = [
  { id: 1, name: 'Balancing Shampoo', price: 30, image: IMAGES.products.balancingShampoo },
  { id: 2, name: 'Leave-In Spray Conditioner', price: 24, image: IMAGES.products.leaveInSpray },
  { id: 3, name: 'Hair Mask', price: 28, image: IMAGES.products.hairMask },
  { id: 4, name: 'Curl Cream', price: 26, image: IMAGES.products.curlCream },
];

export default function BestSellers() {
  return (
    <section id="best-sellers" className="py-section-gap bg-surface-container-low px-margin-mobile md:px-margin-desktop">
      <div className="max-w-container-max mx-auto">
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-display-lg text-primary">Shop Best Sellers</h2>
          <a href="#" className="text-label-caps border-b border-primary pb-1 hover:opacity-70 transition-opacity text-primary">
            VIEW ALL
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="bg-surface-container-lowest ambient-shadow p-4 flex flex-col group rounded-sm">
              <div className="relative overflow-hidden mb-6 aspect-square rounded-sm bg-surface-container">
                <img 
                  alt={product.name} 
                  className="w-full h-full object-cover mix-blend-multiply" 
                  src={product.image} 
                  referrerPolicy="no-referrer"
                />
                <button 
                  className="absolute bottom-4 left-4 right-4 bg-primary text-white text-label-caps py-3 opacity-0 group-hover:opacity-100 transition-opacity rounded-sm hover:bg-primary/90"
                  onClick={() => alert(`Added ${product.name} to bag!`)}
                >
                  ADD TO BAG
                </button>
              </div>
              <h3 className="text-headline-md text-primary mb-1">{product.name}</h3>
              <p className="text-on-surface-variant text-body-md mb-4">${product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
