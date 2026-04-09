import React, { useState, useEffect } from 'react';
import { MessageCircle, PhoneCall } from 'lucide-react';

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show only on mobile screens after a little scrolling
    const handleScroll = () => {
      if (window.innerWidth <= 768 && window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    
    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="sticky-cta">
      <a href="https://wa.me/966534997902?text=السلام عليكم، أود الاستفسار عن حلول تقوية الإشارة للطابق الأرضي" 
         className="btn btn-primary whatsapp-anim" style={{ 
           fontSize: '1rem', 
           padding: '0.75rem', 
           flex: '1.5' 
         }} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={20} className="whatsapp-icon-anim" /> واتساب
      </a>
      <a href="tel:0534997902" className="btn btn-secondary" style={{ 
        fontSize: '1rem', 
        padding: '0.75rem', 
        flex: '1' 
      }}>
        <PhoneCall size={20} /> اتصال
      </a>
    </div>
  );
}
