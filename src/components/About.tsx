import { IMAGES } from '../data';
import { FlaskConical, Brush, Leaf } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter items-center mb-24">
        <div className="pr-0 md:pr-16">
          <h2 className="text-display-lg text-primary mb-8 leading-tight">More than haircare—a celebration of you.</h2>
          <p className="text-body-lg text-on-surface-variant mb-8">
            We believe that every coil, curl, and wave tells a unique story. Texture Care was born from the desire to simplify the science of hair while honoring the beauty of natural identity.
          </p>
          <div className="w-16 h-px bg-primary mb-8"></div>
        </div>
        <div>
          <img 
            alt="Two friends in a beauty supply store" 
            className="w-full aspect-square md:aspect-[4/5] object-cover rounded-sm" 
            src={IMAGES.about} 
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        <div className="p-10 bg-surface-container-low border border-outline-variant/30 flex flex-col items-center text-center rounded-sm">
          <FlaskConical className="w-10 h-10 text-primary mb-6" strokeWidth={1.5} />
          <h4 className="text-label-caps text-primary mb-4">PERFORMANCE-FIRST</h4>
          <p className="text-on-surface-variant text-sm">Scientifically backed formulas that deliver visible results from the first wash.</p>
        </div>
        
        <div className="p-10 bg-surface-container-low border border-outline-variant/30 flex flex-col items-center text-center rounded-sm">
          <Brush className="w-10 h-10 text-primary mb-6" strokeWidth={1.5} />
          <h4 className="text-label-caps text-primary mb-4">TEXTURE-FOCUSED</h4>
          <p className="text-on-surface-variant text-sm">Designed specifically for the unique needs of textured hair patterns.</p>
        </div>
        
        <div className="p-10 bg-surface-container-low border border-outline-variant/30 flex flex-col items-center text-center rounded-sm">
          <Leaf className="w-10 h-10 text-primary mb-6" strokeWidth={1.5} />
          <h4 className="text-label-caps text-primary mb-4">CLEAN & CONSCIOUS</h4>
          <p className="text-on-surface-variant text-sm">Ethically sourced ingredients, vegan formulas, and sustainable packaging.</p>
        </div>
      </div>
    </section>
  );
}
