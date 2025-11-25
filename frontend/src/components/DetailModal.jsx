import React from "react";
import "../styles.css"
export default function DetailModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{item.title}</h2>

        {item.media_type === "image" ? (
          <img src={item.url} alt={item.title} className="modal-img" />
        ) : (
          <iframe src={item.url} className="modal-video"></iframe>
        )}

        <p>{item.explanation}</p>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
