import { IMAGES } from '../data';

const CATEGORIES = [
  {
    id: 'hydration',
    title: 'DEEP HYDRATION',
    desc: 'Restore moisture from the inside out.',
    images: [IMAGES.products.hairMask, IMAGES.products.leaveInSpray, IMAGES.products.curlCream]
  },
  {
    id: 'scalp',
    title: 'SCALP CARE',
    desc: 'A healthy scalp is the foundation of growth.',
    images: [IMAGES.products.detoxScrub, IMAGES.products.scalpSerum, IMAGES.products.balancingShampoo]
  },
  {
    id: 'protein',
    title: 'PROTEIN REPAIR',
    desc: 'Structural integrity for every strand.',
    images: [IMAGES.products.proteinTreatment, IMAGES.products.hairOil, IMAGES.products.repairShampoo]
  }
];

export default function Treatments() {
  return (
    <section id="treatments" className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="text-center mb-24">
        <h2 className="text-display-lg text-primary mb-4 italic">Repair. Restore. Strengthen.</h2>
        <div className="w-24 h-px bg-primary mx-auto"></div>
      </div>

      <div className="space-y-24">
        {CATEGORIES.map((category) => (
          <div key={category.id} className="grid grid-cols-1 md:grid-cols-4 gap-gutter items-center">
            <div className="md:col-span-1 mb-6 md:mb-0">
              <h3 className="text-label-caps text-primary mb-4">{category.title}</h3>
              <p className="text-on-surface-variant text-body-md italic">{category.desc}</p>
            </div>
            
            <div className="md:col-span-3 grid grid-cols-3 gap-4">
              {category.images.map((img, idx) => (
                <div key={idx} className="bg-surface-container rounded-sm overflow-hidden mix-blend-multiply">
                   <img 
                    alt={`${category.title} Product ${idx + 1}`} 
                    className="aspect-square object-cover w-full opacity-90 hover:opacity-100 transition-opacity hover:scale-105 duration-500 cursor-pointer mix-blend-multiply" 
                    src={img} 
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
