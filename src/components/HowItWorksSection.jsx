import React from 'react';

export default function HowItWorksSection() {
  const steps = [
    { number: "1", title: "مشاركة الموقع أو وصف المشكلة" },
    { number: "2", title: "تقييم الاحتياج وتحديد الحل" },
    { number: "3", title: "تنفيذ وتركيب ومتابعة" }
  ];

  return (
    <section className="section container">
      <h2 className="section-title">كيف نبدأ؟</h2>
      
      <div className="cards-grid" style={{ gap: '2rem' }}>
        {steps.map((step, index) => (
          <div key={index} className="step-item">
            <div className="step-number">{step.number}</div>
            <h3 className="step-title">{step.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
