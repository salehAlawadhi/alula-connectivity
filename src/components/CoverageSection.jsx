import React from 'react';
import { Home, Trees, Building, MapPin } from 'lucide-react';

export default function CoverageSection() {
  const sites = [
    { name: "المنازل والفلل", icon: <Home size={18} /> },
    { name: "الاستراحات", icon: <MapPin size={18} /> },
    { name: "المزارع", icon: <Trees size={18} /> },
    { name: "الشاليهات", icon: <Home size={18} /> },
    { name: "المكاتب", icon: <Building size={18} /> },
    { name: "المنشآت التجارية", icon: <Building size={18} /> }
  ];

  return (
    <section className="section container">
      <h2 className="section-title">حلول تناسب مختلف المواقع</h2>
      
      <div className="chips-container">
        {sites.map((site, index) => (
          <div key={index} className="chip">
            {site.icon}
            <span>{site.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
