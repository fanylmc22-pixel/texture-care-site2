import { IMAGES } from '../data';

const STEPS = [
  { num: '01', title: 'Cleanse', desc: 'Remove buildup without stripping natural oils.' },
  { num: '02', title: 'Condition', desc: 'Instant slip and deep hydration for easy detangling.' },
  { num: '03', title: 'Treat', desc: 'Targeted nourishment for your specific texture needs.' },
];

export default function WashDay() {
  return (
    <section id="wash-day" className="bg-[#E8DDD0] py-section-gap">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-section-gap items-center">
        
        <div className="order-2 md:order-1">
          <h2 className="text-display-lg text-primary mb-12">The Ritual of Wash Day.</h2>
          
          <div className="space-y-8 mb-12">
            {STEPS.map((step, idx) => (
              <div key={step.num} className={`flex gap-gutter ${idx !== STEPS.length - 1 ? 'border-b border-primary/10 pb-6' : ''}`}>
                <span className="text-label-caps text-primary/50 text-xl pt-1 block w-8">{step.num}</span>
                <div>
                  <h4 className="text-headline-md text-primary mb-2 uppercase tracking-wide text-lg">{step.title}</h4>
                  <p className="text-on-surface-variant">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          
          <button className="bg-primary text-white text-label-caps py-4 px-10 hover:bg-primary/90 transition-all rounded-sm">
            SHOP THE ROUTINE
          </button>
        </div>
        
        <div className="order-1 md:order-2">
          <img 
            alt="Woman washing her hair" 
            className="w-full h-auto shadow-xl rounded-sm object-cover aspect-square md:aspect-auto" 
            src={IMAGES.washDay} 
            referrerPolicy="no-referrer"
          />
        </div>
        
      </div>
    </section>
  );
}
