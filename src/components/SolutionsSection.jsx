import React from 'react';
import { Search, Map, Wrench, ShieldCheck } from 'lucide-react';

export default function SolutionsSection() {
  const solutions = [
    { 
      icon: <Search size={24} />, 
      title: "استشارة ومعاينة", 
      text: "نحدد الاحتياج ونبني الحل حسب الموقع بدقة." 
    },
    { 
      icon: <Map size={24} />, 
      title: "توزيع مدروس", 
      text: "تغطية أفضل لكل زاوية مهمة باستراتيجية هندسية." 
    },
    { 
      icon: <Wrench size={24} />, 
      title: "تركيب احترافي", 
      text: "تنفيذ مرتب ينسجم مع المكان دون تشويه للديكور." 
    },
    { 
      icon: <ShieldCheck size={24} />, 
      title: "صيانة ودعم فني", 
      text: "متابعة مستمرة لأداء ثابت واتصال لا ينقطع." 
    }
  ];

  return (
    <section className="section container" style={{ backgroundColor: 'var(--color-white)', borderRadius: 'var(--radius-xl)' }}>
      <h2 className="section-title">حلول متكاملة… بتفاصيل مدروسة</h2>
      
      <div className="cards-grid">
        {solutions.map((sol, index) => (
          <div key={index} className="card" style={{ border: 'none', background: 'var(--color-ivory)' }}>
            <div className="solution-icon-wrapper">
              {sol.icon}
            </div>
            <h3 className="solution-title">{sol.title}</h3>
            <p>{sol.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
