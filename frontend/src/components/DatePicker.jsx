import React, { useState } from "react";
import { getAPOD } from "../api";

export default function DatePicker({ setTodayData }) {
  const [date, setDate] = useState("");

  const fetchByDate = async () => {
    if (!date) return;
    const data = await getAPOD(date);
    setTodayData(data);
  };

  return (
    <center>
    <div className="card">
      <h3>Select a Date</h3>
      <input
        type="date"
        value={date}
        max={new Date().toISOString().split("T")[0]}
        onChange={(e) => setDate(e.target.value)}
      /> &nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;
      <button onClick={fetchByDate}>Load APOD</button>
    </div>
    </center>
  );
}
