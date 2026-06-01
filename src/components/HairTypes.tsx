import { IMAGES } from '../data';

export default function HairTypes() {
  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <h2 className="text-display-lg text-primary text-center mb-16">All Hair Types</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
        {IMAGES.hairTypes.map((type) => (
          <div key={type.id} className="group cursor-pointer">
            <div className="overflow-hidden mb-4 rounded-sm">
              <img 
                alt={`${type.label} Hair`} 
                className="w-full aspect-[3/4] object-cover transform group-hover:scale-105 transition-transform duration-700" 
                src={type.src} 
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-label-caps text-center text-on-surface-variant group-hover:text-primary transition-colors">{type.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
