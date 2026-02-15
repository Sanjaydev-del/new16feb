import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-ink text-paper pt-32 pb-12 px-8 md:px-16 border-t border-stone/10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-32">
        <div>
          <h2 className="font-serif text-[12vw] leading-none text-paper/10 select-none">KASKADY</h2>
        </div>
        
        <div className="grid grid-cols-2 gap-12 font-sans text-sm tracking-wide">
          <div className="space-y-6">
            <h4 className="text-terracotta text-xs uppercase tracking-[0.2em] mb-8">Location</h4>
            <p className="text-stone leading-relaxed">
              Letecká 19<br />
              962 31 Sliač – Sielnica<br />
              Slovakia (EU)
            </p>
            <a href="mailto:info@kaskady.sk" className="block text-paper hover:text-terracotta transition-colors">info@kaskady.sk</a>
            <a href="tel:+421455300044" className="block text-paper hover:text-terracotta transition-colors">+421 45 530 00 44</a>
          </div>

          <div className="space-y-6">
            <h4 className="text-terracotta text-xs uppercase tracking-[0.2em] mb-8">Follow</h4>
            <ul className="space-y-4">
              {['Instagram', 'Facebook', 'LinkedIn', 'Pinterest'].map(link => (
                <li key={link}>
                  <a href="#" className="text-stone hover:text-paper hover:translate-x-2 transition-all duration-300 inline-block" data-hover="SOCIAL">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-end border-t border-paper/10 pt-8">
         <p className="font-sans text-xs text-stone uppercase tracking-widest order-2 md:order-1 mt-4 md:mt-0">
           © 2024 Hotel Kaskady.
         </p>
         <div className="flex space-x-8 font-sans text-xs text-stone uppercase tracking-widest order-1 md:order-2">
            <a href="#" className="hover:text-paper transition-colors">Privacy</a>
            <a href="#" className="hover:text-paper transition-colors">Terms</a>
            <a href="#" className="hover:text-paper transition-colors">Credits</a>
         </div>
      </div>
    </footer>
  );
};

export default Footer;