// import React, { useState, useEffect } from "react";
// import Dashboard from "./components/Dashboard";
// import Gallery from "./components/Gallery";
// import DatePicker from "./components/DatePicker";
// import { getAPOD, getAPODRange } from "./api";

// export default function App() {
//   const [todayData, setTodayData] = useState(null);
//   const [gallery, setGallery] = useState([]);

//   useEffect(() => {
//     getAPOD().then(data => setTodayData(data));

//     const end = new Date();
//     const start = new Date();
//     start.setDate(end.getDate() - 10);

//     getAPODRange(start, end).then(data => setGallery(data));
//   }, []);

//   return (
//     <div className="container">
//       <h1>NASA APOD Explorer 🚀</h1>

//       <Dashboard data={todayData} />
//       <DatePicker setTodayData={setTodayData} />

//       <h2>Recent Gallery</h2>
//       <Gallery items={gallery} />
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import Gallery from "./components/Gallery";
import DatePicker from "./components/DatePicker";
import Login from "./components/Login";
import { getAPOD, getAPODRange } from "./api";


export default function App() {

  const [todayData, setTodayData] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [loggedIn, setLoggedIn] = useState(false); // track login status

  useEffect(() => {
    if (!loggedIn) return; // only fetch data if logged in

    getAPOD().then(data => setTodayData(data));

    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - 10);

    getAPODRange(start, end).then(data => setGallery(data));
  }, [loggedIn]);

  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <div className="container">
      <h1>NASA APOD Explorer 🚀</h1>
    

      <Dashboard data={todayData} />
      <DatePicker setTodayData={setTodayData} />

      <h2>Recent Gallery</h2>
      {gallery.length === 0 ? <p>No recent APODs available.</p> : <Gallery items={gallery} />}
    </div>
  );
}
