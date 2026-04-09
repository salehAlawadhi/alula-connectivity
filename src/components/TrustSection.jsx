import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function TrustSection() {
  const points = [
    "حلول مصممة حسب طبيعة الموقع وتقسيماته",
    "تنفيذ احترافي بتفاصيل مرتبة لا تشوه المكان",
    "خدمة متكاملة من المعاينة الأولى إلى الدعم الفني",
    "تواصل مباشر وسريع لضمان راحتك"
  ];

  return (
    <section className="section container" style={{ backgroundColor: 'var(--color-white)', borderRadius: 'var(--radius-xl)' }}>
      <h2 className="section-title">ليش يختاروننا؟</h2>
      
      <ul className="trust-list">
        {points.map((point, index) => (
          <li key={index}>
            <CheckCircle2 color="var(--color-gold)" size={24} style={{ flexShrink: 0 }} />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
