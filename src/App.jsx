import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  Star, 
  ShieldCheck, 
  Zap, 
  Users, 
  Focus, 
  ChevronDown, 
  ArrowRight, 
  X,
  CreditCard,
  Lock,
  Award,
  Phone,
  MapPin
} from 'lucide-react';

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const phoneNumber = "(727) 772-1010";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const openCheckout = () => setIsModalOpen(true);
  const closeCheckout = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-red-100 selection:text-red-900">
      
      {/* Sticky Mobile CTA */}
      <div className={`fixed bottom-0 left-0 right-0 z-50 p-4 transition-all duration-500 md:hidden ${scrolled ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
        <button 
          onClick={openCheckout}
          className="w-full bg-red-600 text-white font-black py-4 rounded-xl shadow-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          CLAIM 2 WEEKS FOR $47 <ArrowRight size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${scrolled ? 'bg-slate-950/95 backdrop-blur-md border-b border-white/10 shadow-xl' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* OFFICIAL LOGO INTEGRATION */}
            <img 
              src="Logo Reverse.png" 
              alt="Level 10 Martial Arts College" 
              className="h-12 w-auto object-contain"
              onError={(e) => { e.target.style.display = 'none'; }} 
            />
            <div className="flex flex-col">
              <span className="font-black text-xl tracking-tighter uppercase text-white leading-none">Level 10</span>
              <span className="text-[10px] font-bold text-white/80 uppercase tracking-[0.2em] leading-none mt-1">Martial Arts College</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href={`tel:${phoneNumber.replace(/\D/g,'')}`} className="flex items-center gap-2 text-white hover:text-red-500 font-bold transition-colors">
              <Phone size={18} fill="currentColor" className="text-red-500" /> {phoneNumber}
            </a>
            <button 
              onClick={openCheckout}
              className="bg-red-600 text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-red-700 transition-all shadow-lg shadow-red-600/20"
            >
              Claim Special Offer
            </button>
          </div>
        </div>
      </nav>

      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=2000" 
            alt="Confident student" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center pt-24">
          <div className="text-white text-left">
            <div className="inline-flex items-center gap-2 bg-red-600/10 backdrop-blur-md px-4 py-2 rounded-full mb-8 border border-red-500/30">
              <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-widest text-red-100">Serving Palm Harbor Families</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-[1.1]">
              Transform Your Child’s <span className="text-red-500 italic underline decoration-blue-600 underline-offset-8">Confidence</span> in Just 2 Weeks
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 mb-10 max-w-xl leading-relaxed">
              Build Focus, Respect, and Discipline through our proven system. Perfect for ages 3–12.
            </p>

            <div className="flex flex-col sm:flex-row items-start gap-4 mb-12">
              <button 
                onClick={openCheckout}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-5 rounded-full font-black text-xl shadow-2xl transition-all transform hover:scale-105 active:scale-95"
              >
                Claim Your 2 Weeks for $47
              </button>
              <div className="flex flex-col justify-center h-full">
                <span className="text-sm font-bold text-red-500">Only $47 Total</span>
                <span className="text-xs text-slate-400">Includes Free Uniform ($79 Value)</span>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm font-bold border-l-4 border-blue-600 pl-4 py-2 bg-blue-900/10">
              <MapPin className="text-blue-500" size={20} />
              <span>Visit Us in Palm Harbor — Limited Availability</span>
            </div>
          </div>
          
          <div className="hidden md:block relative">
             <div className="absolute -inset-4 bg-red-600/20 rounded-[2rem] blur-2xl animate-pulse"></div>
             {/* THE ACTUAL PHOTO OF MASTER & STUDENT */}
             <img 
               src="Theros.jpg" 
               alt="Master Instructor with student" 
               className="relative rounded-[2rem] shadow-2xl border-4 border-white/10 hover:border-red-500/50 transition-all duration-500"
               onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1509564324749-47285514962b?auto=format&fit=crop&q=80&w=800'; }}
             />
          </div>
        </div>
      </section>

      {/* 2. PROBLEM SECTION */}
      <section className="py-24 px-6 bg-white border-b border-slate-100 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tighter uppercase">
            If Your Child Starts Things… <br/><span className="text-red-600">Then Quits</span> — This Is Why
          </h2>
          <p className="text-xl text-slate-600 mb-12 leading-relaxed max-w-3xl mx-auto">
            Most programs just keep kids busy. We teach them the <span className="font-black text-blue-700 uppercase">Mindset of a Champion</span>.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              { title: "The Focus Gap", desc: "Constant distractions prevent them from reaching their full potential.", icon: Focus },
              { title: "The 'Shy' Barrier", desc: "Lack of confidence makes them hesitate to try new things.", icon: ShieldCheck },
              { title: "Zero Follow-Through", desc: "They lose interest as soon as the 'newness' wears off.", icon: Zap },
            ].map((item, idx) => (
              <div key={idx} className="group p-8 rounded-3xl bg-slate-50 border border-slate-200 hover:border-red-500 hover:bg-white transition-all duration-300">
                <div className="w-14 h-14 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors">
                  <item.icon size={28} />
                </div>
                <h3 className="text-2xl font-black mb-3 uppercase tracking-tighter">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DIFFERENTIATION */}
      <section className="py-24 px-6 bg-slate-950 text-white overflow-hidden relative">
        <div className="absolute bottom-0 right-0 opacity-10 translate-x-1/4 translate-y-1/4 select-none">
           <span className="text-[20rem] font-black italic">武</span>
        </div>
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center relative z-10">
          <div className="order-2 md:order-1">
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-2 border-white/20 group">
               <img 
                 src="https://images.unsplash.com/photo-1552072092-7f9b8d63efcb?auto=format&fit=crop&q=80&w=1000" 
                 alt="Smiling student" 
                 className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute bottom-6 left-6 bg-red-600 text-white px-6 py-3 font-black uppercase italic text-sm rounded-lg shadow-xl">
                 Confidence in Action
               </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-black mb-10 leading-none uppercase italic tracking-tighter">
              Why Parents Choose <span className="text-red-600">Level 10</span>
            </h2>
            <div className="space-y-8">
              {[
                { title: "Real Mentorship", desc: "A Master Instructor who cares about your child's character, not just their belt." },
                { title: "Structured Discipline", desc: "A clear ranking system that rewards consistency and grit." },
                { title: "Life Skills First", desc: "Focus, respect, and confidence are built into every single drill." },
                { title: "Elite Community", desc: "A family-focused environment serving the Palm Harbor area for years." },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-5 group">
                  <div className="bg-red-600 p-1.5 h-fit rounded-lg shadow-[0_0_15px_rgba(220,38,38,0.4)]">
                    <CheckCircle className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1 group-hover:text-red-500 transition-colors">{item.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. DATE MOMENTS */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black mb-4 uppercase tracking-tighter">The 14-Day Transformation</h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto font-medium">Character growth you can see in just two weeks.</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: "Confidence", desc: "They stand taller and make eye contact when speaking.", icon: "DAY 3" },
              { title: "Respect", desc: "You'll hear 'Yes, Sir' and 'Yes, Ma'am' at home automatically.", icon: "DAY 7" },
              { title: "Focus", desc: "Homework time becomes less of a battle and more of a routine.", icon: "DAY 10" },
              { title: "Discipline", desc: "They start taking pride in finishing what they begin.", icon: "DAY 14" },
            ].map((item, idx) => (
              <div key={idx} className="relative p-10 rounded-3xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-black rounded-full mb-6 uppercase tracking-widest">{item.icon}</span>
                <h3 className="text-2xl font-black mb-3 uppercase tracking-tighter">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MENTORSHIP IMAGE - Theros.jpg Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 bg-blue-900 rounded-[3rem] p-8 md:p-16 text-white items-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="space-y-8 relative z-10">
            <h2 className="text-4xl md:text-5xl font-black leading-none uppercase italic">Mentorship <br/> & Personal Growth</h2>
            <p className="text-lg text-blue-100 opacity-90 leading-relaxed">
              We teach kids that <strong>struggle leads to strength.</strong> Our Master Instructor works personally with every student to ensure they are reaching their maximum potential.
            </p>
            <div className="bg-white/10 p-8 rounded-2xl border border-white/20 backdrop-blur-md">
               <ul className="space-y-4">
                  <li className="flex gap-3 font-bold"><CheckCircle className="text-red-500 shrink-0" /> One-on-one personal attention</li>
                  <li className="flex gap-3 font-bold"><CheckCircle className="text-red-500 shrink-0" /> Professional instruction for all levels</li>
                  <li className="flex gap-3 font-bold"><CheckCircle className="text-red-500 shrink-0" /> A community built on strong core values</li>
               </ul>
            </div>
            <button 
              onClick={openCheckout}
              className="bg-white text-blue-900 px-10 py-4 rounded-full font-black text-lg hover:bg-slate-100 transition-all uppercase italic shadow-xl"
            >
              Claim My Trial
            </button>
          </div>
          <div className="relative h-full min-h-[400px]">
            {/* PHOTO OF INSTRUCTOR AND CHILD AS REQUESTED */}
            <img 
              src="Theros.jpg" 
              alt="Master Instructor and student" 
              className="absolute inset-0 w-full h-full object-cover rounded-2xl shadow-2xl border-4 border-white/20"
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1552072805-2a9039d00e57?auto=format&fit=crop&q=80&w=800'; }}
            />
          </div>
        </div>
      </section>

      {/* 7. SOCIAL PROOF */}
      <section className="py-24 px-6 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-1 text-red-600 mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={32} />)}
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter">150 Google Reviews</h2>
            <p className="text-xl font-bold text-slate-500">Trusted by hundreds of families in Palm Harbor.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sarah J.", text: "Level 10 has been a blessing. My son used to be so shy, but now he's making friends and leading the line in class!" },
              { name: "Michael T.", text: "Best martial arts school in Florida. The focus on discipline and respect is second to none." },
              { name: "Jessica R.", text: "We noticed a change in our daughter's behavior at home within the first week. Highly recommend the trial." },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 relative group hover:shadow-xl transition-all">
                 <div className="absolute -top-4 -left-4 w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center font-black italic shadow-lg">"</div>
                <p className="italic text-slate-600 mb-6 text-lg leading-relaxed group-hover:text-slate-900 transition-colors">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center font-bold text-red-600">
                     {testimonial.name[0]}
                  </div>
                  <p className="font-black text-slate-900 uppercase tracking-tighter">{testimonial.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. THE OFFER */}
      <section className="bg-red-600 text-white py-32 text-center relative overflow-hidden px-6">
        <div className="absolute inset-0 opacity-10 grayscale">
           <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=2000" alt="Karate training" className="w-full h-full object-cover" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-6xl md:text-8xl font-black mb-8 leading-none uppercase tracking-tighter italic">Get Started <br className="hidden md:block"/> For Just $47</h2>
          
          <div className="bg-white text-slate-900 rounded-[3rem] p-8 md:p-16 shadow-2xl mb-12 border-b-[12px] border-blue-700">
             <div className="grid md:grid-cols-2 gap-12 text-left items-center">
                <div>
                   <h3 className="text-3xl font-black mb-6 uppercase tracking-tighter text-blue-700 italic">Trial Package Includes:</h3>
                   <ul className="space-y-4">
                      <li className="flex items-center gap-4 text-xl font-bold"><CheckCircle className="text-red-600 shrink-0" size={28} /> 2 Full Weeks of Classes</li>
                      <li className="flex items-center gap-4 text-xl font-bold"><CheckCircle className="text-red-600 shrink-0" size={28} /> Professional Karate Uniform</li>
                      <li className="flex items-center gap-4 text-xl font-bold"><CheckCircle className="text-red-600 shrink-0" size={28} /> Personal Beginner Assessment</li>
                      <li className="flex items-center gap-4 text-xl font-bold"><CheckCircle className="text-red-600 shrink-0" size={28} /> Zero Long-Term Commitment</li>
                   </ul>
                </div>
                <div className="bg-slate-50 p-10 rounded-3xl flex flex-col items-center justify-center text-center shadow-inner">
                   <p className="text-slate-400 font-bold line-through text-2xl mb-2">$197 Value</p>
                   <p className="text-8xl font-black text-red-600 mb-6 tracking-tighter leading-none">$47</p>
                   <button 
                     onClick={openCheckout}
                     className="w-full bg-slate-900 text-white py-6 rounded-2xl font-black text-2xl hover:bg-slate-800 transition-all uppercase italic tracking-tighter shadow-xl transform active:scale-95"
                   >
                     Claim My Spot
                   </button>
                   <p className="mt-4 text-xs font-black text-blue-700 flex items-center justify-center gap-2 uppercase tracking-widest">
                     <Zap size={14} fill="currentColor" /> Limited to 10 Spots/Month
                   </p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ SECTION */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-12 uppercase tracking-tighter italic">Your Questions Answered</h2>
          <div className="grid gap-4">
            {[
              { q: "Is martial arts safe?", a: "Safety is our #1 priority. Every class is supervised by trained professionals, and we use specialized safety flooring to ensure every child can learn without injury." },
              { q: "What if my child has zero experience?", a: "Most of our students start as complete beginners. Our trial is designed specifically to introduce the basics in a supportive, fun environment." },
              { q: "What age can kids start?", a: "We have age-appropriate programs for kids as young as 3 years old, focusing on fundamental movement and listening skills." },
              { q: "When are classes held?", a: "We offer a variety of class times to fit busy family schedules. During your 2-week trial, we'll find the perfect session times for your child." },
            ].map((faq, idx) => (
              <div key={idx} className="border-2 border-slate-100 rounded-3xl overflow-hidden hover:border-red-500 transition-all">
                <button 
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-8 text-left flex items-center justify-between font-black text-xl md:text-2xl uppercase tracking-tighter group"
                >
                  <span className={activeFaq === idx ? 'text-red-600' : 'text-slate-900'}>{faq.q}</span>
                  <ChevronDown className={`transition-transform duration-500 text-red-600 ${activeFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                <div className={`transition-all duration-500 ease-in-out overflow-hidden ${activeFaq === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="p-8 pt-0 text-slate-600 text-lg leading-relaxed border-t border-slate-50 mt-4">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FINAL CLOSE */}
      <section className="bg-blue-900 py-32 border-t-8 border-red-600 px-6 text-center">
        <div className="max-w-4xl mx-auto text-white">
          <h2 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter uppercase leading-none italic">
            Give Your Child <br/> The Best Start
          </h2>
          <p className="text-2xl mb-12 opacity-90 leading-relaxed font-bold max-w-2xl mx-auto">
            Located in Palm Harbor. Helping children build confidence, respect, and focus that lasts a lifetime.
          </p>
          <div className="flex flex-col items-center gap-8">
            <button 
              onClick={openCheckout}
              className="group bg-red-600 text-white px-12 py-8 rounded-full font-black text-3xl shadow-[0_0_40px_rgba(220,38,38,0.4)] hover:bg-red-700 transition-all flex items-center gap-4 mx-auto uppercase italic tracking-tighter active:scale-95"
            >
              CLAIM YOUR $47 OFFER NOW
              <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
            <a href={`tel:${phoneNumber.replace(/\D/g,'')}`} className="text-2xl font-black text-white hover:text-red-400 transition-colors uppercase italic flex items-center gap-3">
              <Phone fill="currentColor" size={24} /> {phoneNumber}
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-500 py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <img src="Logo Reverse.png" alt="Logo" className="h-10 w-auto opacity-80" />
              <div className="flex flex-col">
                <span className="font-black text-white uppercase tracking-tighter text-xl">Level 10</span>
                <span className="text-[8px] font-bold text-white/50 uppercase tracking-[0.2em] leading-none">Martial Arts College</span>
              </div>
            </div>
            <p className="max-w-md mb-8 leading-relaxed">Dedicated to developing the next generation of leaders in Palm Harbor through professional martial arts instruction and mentorship.</p>
            <div className="flex gap-8 text-sm font-bold uppercase tracking-widest">
              <a href="#" className="hover:text-red-500 transition-colors">Privacy</a>
              <a href="#" className="hover:text-red-500 transition-colors">Terms</a>
            </div>
          </div>
          <div className="md:text-right space-y-2">
            <p className="text-white font-black text-3xl mb-4 italic tracking-tighter">{phoneNumber}</p>
            <p className="font-bold">Palm Harbor, Florida</p>
            <p className="text-xs mt-8">© 2024 Level 10 Martial Arts College. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      {/* CHECKOUT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-md" onClick={closeCheckout}></div>
          <div className="relative bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-500">
            <button onClick={closeCheckout} className="absolute top-8 right-8 text-slate-400 hover:text-red-600 transition-colors">
              <X size={32} />
            </button>
            
            <div className="p-10 md:p-14">
              <div className="flex items-center gap-5 mb-10">
                <div className="w-16 h-16 bg-red-100 text-red-600 rounded-3xl flex items-center justify-center shadow-inner">
                  <Award size={36} />
                </div>
                <div>
                  <h3 className="text-3xl font-black uppercase tracking-tighter italic leading-none">Claim Trial Spot</h3>
                  <p className="text-blue-700 font-black uppercase text-[10px] tracking-widest mt-2">Only a few spots left for this month</p>
                </div>
              </div>

              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); }}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400">Parent Name</label>
                    <input type="text" placeholder="Full Name" className="w-full p-5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-red-600 outline-none transition-all font-medium" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400">Child Name</label>
                    <input type="text" placeholder="Child's Name" className="w-full p-5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-red-600 outline-none transition-all font-medium" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400">Email</label>
                  <input type="email" placeholder="name@email.com" className="w-full p-5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-red-600 outline-none transition-all font-medium" required />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400">Phone</label>
                  <input type="tel" placeholder={phoneNumber} className="w-full p-5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-red-600 outline-none transition-all font-medium" required />
                </div>

                <div className="pt-6 border-t-2 border-slate-50">
                  <div className="flex justify-between items-center mb-8">
                    <div className="flex flex-col">
                      <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">Special Price</span>
                      <span className="flex items-center gap-2 text-blue-700 font-black text-xs uppercase mt-1">
                        <Lock size={12} /> Secure Stripe Payment
                      </span>
                    </div>
                    <div className="text-5xl font-black text-red-600 tracking-tighter italic">$47</div>
                  </div>
                  
                  <button 
                    type="submit"
                    className="w-full bg-slate-900 text-white font-black py-6 rounded-2xl shadow-xl hover:bg-red-600 transition-all flex items-center justify-center gap-3 text-2xl uppercase italic tracking-tighter active:scale-95"
                  >
                    Enroll Now <ArrowRight size={24} />
                  </button>
                  
                  <div className="flex justify-center gap-6 mt-8 opacity-40 grayscale">
                     <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-4" />
                     <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;