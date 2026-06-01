import { IMAGES } from '../data';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          alt="Beautiful woman with afro hair" 
          className="w-full h-full object-cover" 
          src={IMAGES.heroBg} 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-primary/20"></div>
      </div>
      
      <div className="relative z-10 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
        <div className="max-w-2xl">
          <h1 className="text-display-lg text-white mb-8">Take care of your curls.</h1>
          <a 
            href="#best-sellers"
            className="inline-block bg-primary text-white text-label-caps py-4 px-10 hover:bg-primary/90 transition-colors"
          >
            SHOP NOW
          </a>
        </div>
      </div>
    </section>
  );
}
