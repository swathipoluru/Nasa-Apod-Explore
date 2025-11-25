import React from "react";
import "../styles.css"; 

export default function Dashboard({ data }) {
  if (!data) return <p>Loading today's APOD...</p>;

  return (
    <div className="card">
      <h2>{data.title}</h2>
      {data.media_type === "image" ? (
        <img src={data.url} alt={data.title} className="apod-image" />
      ) : (
        <iframe
          src={data.url}
          title={data.title}
          className="apod-video"
        ></iframe>
      )}
      <p>{data.explanation}</p>
    </div>
  );
}
