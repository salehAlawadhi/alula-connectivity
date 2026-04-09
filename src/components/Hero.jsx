import React from 'react';
import { MessageCircle, PhoneCall } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">كل موقع له هندسته</h1>
        <h2 className="hero-subtitle">حلول اتصال وإنترنت بتخطيط يناسب طبيعة المكان</h2>
        <p className="hero-text">
          خدمة متكاملة تبدأ من المعاينة، مرورًا بالتركيب، وتنتهي بالدعم الفني.
        </p>
        
        <div className="hero-buttons">
          <a href="https://wa.me/966534997902?text=السلام عليكم، أود الاستفسار عن حلول تقوية الإشارة" 
             className="btn btn-primary whatsapp-anim" 
             target="_blank" rel="noopener noreferrer" aria-label="تواصل معنا عبر واتساب">
            <MessageCircle className="whatsapp-icon-anim" /> تواصل عبر واتساب
          </a>
          <a href="tel:0534997902" className="btn btn-secondary" aria-label="اتصل بنا هاتفياً">
            <PhoneCall size={20} /> اتصل الآن
          </a>
        </div>
        
        <p className="trust-line">للمنازل • الاستراحات • المزارع • الشاليهات • المكاتب • المنشآت</p>
      </div>
    </section>
  );
}
