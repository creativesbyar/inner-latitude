
import React, { useEffect, useRef, useState, ReactNode } from 'react';
import Navigation from './components/Navigation';
import AICompanion from './components/AICompanion';
import { FACILITATORS, PRICING_OPTIONS, FAQS } from './constants';

/**
 * A wrapper component that uses IntersectionObserver to reveal its children
 * when they enter the viewport.
 */
interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: boolean;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({ children, className = "", delay = 0, stagger = false }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-hidden ${isVisible ? 'reveal-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-forest selection:text-cream">
      <Navigation />
      <AICompanion />

      {/* HERO */}
      <header className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-forest">
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover scale-105"
            poster="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop"
          >
            <source src="https://player.vimeo.com/external/403756312.sd.mp4?s=d40f2694e9f906b4d34c1b1c3e387114660a9f5d&profile_id=165&oauth2_token_id=57447761" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-forest opacity-35"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-forest/20 via-transparent to-forest/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-cream px-6 max-w-4xl">
          <ScrollReveal delay={200}>
            <span className="block text-sm uppercase tracking-[0.4em] mb-6 text-beige font-medium drop-shadow-sm">Inner Latitude Retreat</span>
            <h1 className="text-5xl md:text-7xl mb-8 leading-[1.1] drop-shadow-lg">Your nervous system is tired of performing.</h1>
            <p className="text-xl md:text-2xl font-light opacity-90 mb-12 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
              Structured rest for professionals who can't stop.<br />
              6 nights in Chiang Mai • May 1-7, 2026
            </p>
            <a 
              href="https://forms.gle/YKv9JwNcxeRSngUW6" 
              target="_blank" 
              className="inline-block bg-forest text-cream border border-forest hover:bg-transparent px-10 py-4 rounded-full font-medium tracking-wide transition-all hover:-translate-y-1 hover:shadow-2xl shadow-xl"
            >
              Begin Your Application →
            </a>
          </ScrollReveal>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
            <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
          </svg>
        </div>
      </header>

      {/* RECOGNITION */}
      <section className="py-24 bg-cream relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-5xl">
          <ScrollReveal>
            <h2 className="text-3xl md:text-5xl text-center mb-16 serif text-[#2A2A2A]">You already know something needs to change.</h2>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-3 gap-8 mb-20 text-center italic serif text-xl text-forest">
            <ScrollReveal delay={100}><div className="p-6 bg-white/40 rounded-lg border border-beige/50">"Sleep is lighter than it used to be."</div></ScrollReveal>
            <ScrollReveal delay={250}><div className="p-6 bg-white/40 rounded-lg border border-beige/50">"Clarity feels harder to access."</div></ScrollReveal>
            <ScrollReveal delay={400}><div className="p-6 bg-white/40 rounded-lg border border-beige/50">"'Rest' doesn't feel restful anymore."</div></ScrollReveal>
          </div>
          
          <ScrollReveal delay={300}>
            <p className="text-center text-xl leading-relaxed text-[#555] max-w-3xl mx-auto font-light">
              Modern life keeps most people in a low-grade state of activation. This affects everything: sleep, decision-making, emotional bandwidth, energy. You don't need more information. You need a different environment.
            </p>
          </ScrollReveal>
        </div>
        <div className="h-px w-32 bg-clay mx-auto mt-20 opacity-30"></div>
      </section>

      {/* DIFFERENTIATION */}
      <section className="py-24 bg-white" id="approach">
        <div className="container mx-auto px-6 max-w-6xl">
          <ScrollReveal>
            <h2 className="text-3xl md:text-5xl text-center mb-20 serif text-forest">This is not what you might expect.</h2>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-[1fr_1px_1fr] gap-12 items-start">
            
            {/* THIS IS NOT */}
            <div className="text-center px-4">
              <ScrollReveal><h3 className="text-[10px] uppercase tracking-[0.4em] mb-12 font-bold opacity-40">This is NOT</h3></ScrollReveal>
              <ul className="space-y-10 text-lg">
                {[
                  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/></svg>, title: "A party retreat", desc: "No performative socializing or chaotic energy." },
                  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M11 5L6 9H2V15H6L11 19V5Z"/><path d="M23 9L17 15M17 9L23 15"/></svg>, title: "Extreme silence", desc: "We encourage connection and meaningful dialogue." },
                  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm0 18l-2-2 4-4-4-4 2-2 6 6-6 6z"/><path d="M4 12h8" strokeDasharray="2 2"/></svg>, title: "Performance yoga", desc: "No complex poses or physical competition." },
                  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 10l6 6M15 10l-6 6"/></svg>, title: "Spiritual dogma", desc: "Grounded techniques, not belief systems." }
                ].map((item, i) => (
                  <ScrollReveal key={i} delay={i * 100}>
                    <li className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-full bg-clay/10 flex items-center justify-center text-clay shrink-0">{item.icon}</div>
                      <div className="text-left">
                        <span className="block font-semibold text-sm uppercase tracking-widest text-[#2A2A2A]">{item.title}</span>
                        <p className="text-sm opacity-60">{item.desc}</p>
                      </div>
                    </li>
                  </ScrollReveal>
                ))}
              </ul>
            </div>
            
            <div className="hidden md:block w-px h-full bg-beige/50"></div>

            {/* THIS IS */}
            <div className="text-center px-4">
              <ScrollReveal><h3 className="text-[10px] uppercase tracking-[0.4em] mb-12 font-bold opacity-40">This IS</h3></ScrollReveal>
              <ul className="space-y-10 text-lg">
                {[
                  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 12C2 12 5 7 12 7C19 7 22 12 22 12C22 12 19 17 12 17C5 17 2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>, title: "Structured rest", desc: "Designed to down-regulate your nervous system." },
                  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 6V12L16 14"/></svg>, title: "Spacious rhythm", desc: "Plenty of time for integration and \"being\"." },
                  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 7h-6M2 7h6M12 7V2M12 22V7M9 13a3 3 0 106 0M4 13a3 3 0 106 0M14 13a3 3 0 106 0"/></svg>, title: "Classical practice", desc: "Stabilizing techniques for a steady mind." },
                  { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/></svg>, title: "Regulation", desc: "Moving from chronic stress to physiological safety." }
                ].map((item, i) => (
                  <ScrollReveal key={i} delay={i * 100}>
                    <li className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-full bg-forest/10 flex items-center justify-center text-forest shrink-0">{item.icon}</div>
                      <div className="text-left">
                        <span className="block font-semibold text-sm uppercase tracking-widest text-forest">{item.title}</span>
                        <p className="text-sm opacity-60">{item.desc}</p>
                      </div>
                    </li>
                  </ScrollReveal>
                ))}
              </ul>
            </div>
          </div>
          <ScrollReveal delay={600}>
            <p className="text-center mt-20 italic opacity-50 font-light tracking-wide">Professionally held space for mature adults.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* APPROACH CARDS */}
      <section className="py-24 bg-beige relative">
        <div className="container mx-auto px-6 max-w-6xl">
          <ScrollReveal><h2 className="text-3xl md:text-5xl text-center mb-16 serif text-[#2A2A2A]">Five elements that support regulation.</h2></ScrollReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>, 
                title: "Classical Yoga & Pranayama", 
                text: "Structured morning practice that supports stability, not intensity. Grounding movements synced with breath." 
              },
              { 
                icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>, 
                title: "Meditation Training", 
                text: "Accessible methods for attention, clarity, and emotional balance. No mysticism, just technique." 
              },
              { 
                icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 12s2-2 5-2 5 2 8 2 5-2 5-2M2 17s2-2 5-2 5 2 8 2 5-2 5-2M2 7s2-2 5-2 5 2 8 2 5-2 5-2"/></svg>, 
                title: "Breathwork for Regulation", 
                text: "Scientifically aligned techniques to settle the system, not overstimulate it." 
              },
              { 
                icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17.5 19c3.037 0 5.5-2.463 5.5-5.5 0-2.822-2.124-5.148-4.887-5.458C17.027 5.152 14.28 3 11 3 7.828 3 5.18 4.986 4.234 7.766 2.42 8.43 1 10.05 1 12c0 2.21 1.79 4 4 4h12.5"/></svg>, 
                title: "Spacious Rhythm", 
                text: "Time for rest, nature, and integration. True regulation requires open space, not a packed schedule." 
              },
              { 
                icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/></svg>, 
                title: "Mature Group Environment", 
                text: "Respect, privacy, and emotional responsibility form the foundation of our shared space." 
              }
            ].map((card, i) => (
              <ScrollReveal 
                key={i} 
                delay={i * 150}
                className={i === 4 ? 'md:col-span-2 md:max-w-md md:mx-auto lg:col-span-1 lg:mx-0 lg:max-w-none' : ''}
              >
                <div className="bg-white h-full p-10 rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-t-4 border-clay/20">
                  <div className="text-forest mb-6">{card.icon}</div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-clay mb-4">{card.title}</h4>
                  <p className="text-[#555] leading-relaxed text-sm">{card.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-24 bg-white border-y border-beige/30">
        <div className="container mx-auto px-6 max-w-5xl">
          <ScrollReveal><h2 className="text-3xl md:text-5xl text-center mb-20 serif text-forest">Held by experienced practitioners.</h2></ScrollReveal>
          <div className="grid md:grid-cols-2 gap-20">
            {FACILITATORS.map((member, i) => (
              <ScrollReveal key={i} delay={i * 200}>
                <div className="text-center group">
                  <div className="relative inline-block mb-10">
                    <div className="absolute -inset-2 bg-beige rounded-full opacity-0 group-hover:opacity-40 transition-opacity"></div>
                    <img src={member.image} className="relative w-56 h-56 rounded-full mx-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700 shadow-lg border-2 border-white" alt={member.name} />
                  </div>
                  <h3 className="text-3xl mb-3 serif text-[#2A2A2A]">{member.name}</h3>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-clay font-bold mb-8 block">{member.role}</span>
                  <p className="text-[#555] leading-relaxed max-w-sm mx-auto font-light">{member.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="py-24 bg-cream" id="location">
        <div className="container mx-auto px-6 max-w-6xl">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl mb-6 serif text-[#2A2A2A]">Chiang Mai, Northern Thailand</h2>
              <p className="text-xl text-[#555] max-w-2xl mx-auto font-light">Globally respected for yoga and meditation retreats. Natural landscape. Calm pace. Dedicated to your group.</p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 h-[550px] mb-16">
            <ScrollReveal className="col-span-2 row-span-2 overflow-hidden rounded-2xl shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?q=80&w=1600&auto=format&fit=crop" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" 
                alt="Premium, Spacious Arched Yoga Studio" 
              />
            </ScrollReveal>
            <ScrollReveal delay={150} className="overflow-hidden rounded-2xl shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?q=80&w=800&auto=format&fit=crop" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" 
                alt="Premium Villa Lounge" 
              />
            </ScrollReveal>
            <ScrollReveal delay={300} className="overflow-hidden rounded-2xl shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800&auto=format&fit=crop" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" 
                alt="Premium Villa Bedroom" 
              />
            </ScrollReveal>
          </div>

          <ScrollReveal delay={400}>
            <div className="flex flex-wrap justify-center gap-12 text-[10px] uppercase tracking-[0.3em] font-bold text-forest/40">
              <span>• Villa-style accommodation</span>
              <span>• Nature-based surroundings</span>
              <span>• Dedicated practice spaces</span>
              <span>• Quiet environment</span>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* NEW ATMOSPHERIC VIDEO SECTION */}
      <section className="relative h-[60vh] overflow-hidden bg-forest">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover"
        >
          <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27dc369974621396d4a6043a94965a855fe1808&profile_id=165&oauth2_token_id=57447761" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-forest/25"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <ScrollReveal>
            <p className="text-white text-3xl md:text-4xl serif italic opacity-90 drop-shadow-md">"Nature does not hurry, yet everything is accomplished."</p>
          </ScrollReveal>
        </div>
      </section>

      {/* RHYTHM */}
      <section className="py-24 bg-white relative">
        <div className="container mx-auto px-6 max-w-3xl">
          <ScrollReveal><h2 className="text-3xl md:text-5xl text-center mb-16 serif text-forest">A day in your life here.</h2></ScrollReveal>
          <div className="border-l-2 border-beige/40 pl-10 space-y-16">
            {[
              { t: "6:30 AM", a: "Morning Foundation", d: "Yoga, Pranayama & Meditation." },
              { t: "8:30 AM", a: "Breakfast", d: "Nutritious, locally sourced meals." },
              { t: "10:00 AM", a: "Late Morning Integration", d: "Rest, nature walks, journaling, quiet time." },
              { t: "12:30 PM", a: "Lunch" },
              { t: "2:30 PM", a: "Afternoon Restoration", d: "Thai massage or personal rest." },
              { t: "4:30 PM", a: "Evening Softening", d: "Gentle yoga, meditation, breathwork." },
              { t: "8:00 PM", a: "Optional Guided Discussion", d: "Select evenings. Grounded education on regulation." }
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 50}>
                <div className="relative group">
                  <div className="absolute -left-[46px] top-2 w-4 h-4 rounded-full bg-white border-2 border-sage group-hover:bg-sage transition-colors shadow-sm"></div>
                  <div className="flex flex-col md:flex-row md:items-baseline md:gap-6">
                    <span className="text-clay font-bold text-[10px] tracking-[0.2em] uppercase">{item.t}</span>
                    <span className="text-2xl serif text-[#2A2A2A]">{item.a}</span>
                  </div>
                  {item.d && <p className="text-sm text-[#777] mt-2 font-light max-w-md">{item.d}</p>}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* INVESTMENT */}
      <section className="py-24 bg-white border-t border-beige/20" id="investment">
        <div className="container mx-auto px-6 max-w-5xl">
          <ScrollReveal><h2 className="text-3xl md:text-5xl text-center mb-16 serif text-forest">Retreat Investment</h2></ScrollReveal>
          <div className="grid md:grid-cols-2 gap-10 mb-24">
            {PRICING_OPTIONS.map((opt, i) => (
              <ScrollReveal key={i} delay={i * 200}>
                <div className={`p-16 rounded-3xl text-center h-full flex flex-col justify-between transition-all duration-500 hover:shadow-2xl ${opt.highlight ? 'bg-cream border-2 border-forest/30 shadow-lg' : 'bg-white border border-beige'}`}>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.4em] text-clay font-bold block mb-6">{opt.type}</span>
                    <div className="text-6xl serif text-forest mb-3">{opt.amount}</div>
                    <p className="text-xs uppercase tracking-widest opacity-50 mb-12">{opt.description}</p>
                  </div>
                  <a href="https://forms.gle/YKv9JwNcxeRSngUW6" target="_blank" className={`inline-block px-12 py-4 rounded-full font-bold transition-all ${opt.highlight ? 'bg-forest text-white hover:-translate-y-1' : 'border-2 border-forest text-forest hover:bg-forest hover:text-white'}`}>Select Option</a>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="max-w-3xl mx-auto bg-cream/30 p-12 rounded-2xl border border-beige/40 shadow-sm">
              <h4 className="text-center font-bold text-[11px] uppercase tracking-[0.4em] mb-12 text-forest/60">Included in your stay:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 text-sm text-[#555]">
                {[
                  "6 nights accommodation", "All meals (breakfast, lunch, dinner)", "Morning yoga & pranayama", 
                  "Evening restoration yoga", "Full facilitation", "Thai massage session", 
                  "Nature excursion day", "Pre-retreat prep material"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="w-5 h-5 rounded-full border border-forest/20 flex items-center justify-center text-[10px] text-forest group-hover:bg-forest group-hover:text-white transition-colors">✓</div>
                    <span className="group-hover:text-forest transition-colors">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-6 max-w-4xl">
          <ScrollReveal><h2 className="text-3xl md:text-5xl text-center mb-16 serif text-[#2A2A2A]">Common Questions</h2></ScrollReveal>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <details className="group bg-white/50 rounded-xl border border-beige overflow-hidden">
                  <summary className="list-none p-8 cursor-pointer flex justify-between items-center font-bold text-forest">
                    {faq.question}
                    <span className="group-open:rotate-180 transition-transform">↓</span>
                  </summary>
                  <div className="p-8 pt-0 text-[#555] font-light leading-relaxed border-t border-beige/30 bg-white/30">
                    {faq.answer}
                  </div>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-40 text-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="CTA BG"
          />
          <div className="absolute inset-0 bg-forest opacity-60"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-forest to-transparent"></div>
        </div>
        <div className="relative z-10 px-6">
          <ScrollReveal>
            <span className="text-[10px] uppercase tracking-[0.5em] mb-6 block font-bold text-beige">Spaces are limited</span>
            <h2 className="text-4xl md:text-6xl mb-10 serif max-w-2xl mx-auto leading-tight">Are you ready for structured rest?</h2>
            <p className="max-w-xl mx-auto mb-12 text-xl opacity-80 font-light leading-relaxed">
              This retreat is for adults who know something needs to change, and are ready to create the conditions for it.
            </p>
            <a 
              href="https://forms.gle/YKv9JwNcxeRSngUW6" 
              target="_blank" 
              className="bg-white text-forest px-12 py-5 rounded-full font-bold hover:bg-beige transition-all inline-block shadow-2xl hover:scale-105"
            >
              Begin Your Application →
            </a>
            <p className="mt-12 text-xs opacity-50 tracking-widest uppercase">Questions: hello@innerlatitude.com</p>
          </ScrollReveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1A1A1A] text-[#999] py-24 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid md:grid-cols-4 gap-20 mb-20">
            <div className="col-span-2">
              <h5 className="text-beige serif text-2xl mb-8 tracking-widest">INNER LATITUDE</h5>
              <p className="max-w-xs leading-relaxed opacity-60 font-light">
                A structured laboratory for nervous system regulation and physical integration in Northern Thailand.
              </p>
            </div>
            <div>
              <h5 className="text-beige text-[10px] font-bold uppercase tracking-[0.3em] mb-8 opacity-40">Navigate</h5>
              <ul className="space-y-4 text-sm font-light">
                <li><a href="#approach" className="hover:text-white transition-colors tracking-wide">Our Approach</a></li>
                <li><a href="#location" className="hover:text-white transition-colors tracking-wide">The Location</a></li>
                <li><a href="#investment" className="hover:text-white transition-colors tracking-wide">Investment</a></li>
              </ul>
            </div>
            <div>
              <h5 className="text-beige text-[10px] font-bold uppercase tracking-[0.3em] mb-8 opacity-40">Connect</h5>
              <ul className="space-y-4 text-sm font-light">
                <li><a href="mailto:hello@innerlatitude.com" className="hover:text-white transition-colors tracking-wide">Email Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors tracking-wide">Instagram</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between text-[10px] gap-6 opacity-30 tracking-[0.2em] uppercase">
            <p>© 2026 Inner Latitude Retreat. All rights reserved.</p>
            <div className="flex gap-10">
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
