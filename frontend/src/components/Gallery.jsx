import React, { useState } from "react";
import DetailModal from "./DetailModal";

export default function Gallery({ items }) {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <div className="gallery-grid">
        {items.map((item, index) => (
          <div key={index} className="gallery-card" onClick={() => setSelected(item)}>
            <img src={item.url} alt={item.title} />
            <h4>{item.title}</h4>
          </div>
        ))}
      </div>

      <DetailModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
