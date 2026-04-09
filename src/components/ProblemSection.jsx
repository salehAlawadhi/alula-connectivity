import React from 'react';
import { AlertCircle, WifiOff, Minimize2, RefreshCcw } from 'lucide-react';

export default function ProblemSection() {
  const problems = [
    { icon: <AlertCircle />, text: "مكالمات تتقطع داخل الموقع" },
    { icon: <WifiOff />, text: "إنترنت يضعف من زاوية إلى زاوية" },
    { icon: <Minimize2 />, text: "تغطية داخلية غير مستقرة" },
    { icon: <RefreshCcw />, text: "حلول سابقة ما أعطت نتيجة واضحة" }
  ];

  return (
    <section className="section container">
      <h2 className="section-title">إذا كانت التغطية غير مستقرة… فالمشكلة تحتاج حلًا مدروسًا</h2>
      
      <div className="cards-grid">
        {problems.map((prob, index) => (
          <div key={index} className="card problem-card">
            <div className="problem-icon">
              {prob.icon}
            </div>
            <p className="problem-text">{prob.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
