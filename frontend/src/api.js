
// import axios from "axios";

// const API_URL = "http://localhost:5000";

// // Get today's APOD
// export const getAPOD = async (date) => {
//   try {
//     const response = await axios.get(`${API_URL}/apod`, {
//       params: date ? { date } : {}
//     });
//     return response.data;
//   } catch (error) {
//     console.error("Error fetching APOD:", error);
//     return null;
//   }
// };

// // Get APOD range (for gallery)
// export const getAPODRange = async (start, end) => {
//   try {
//     const response = await axios.get(`${API_URL}/apod-range`, {
//       params: {
//         start_date: start.toISOString().split("T")[0],
//         end_date: end.toISOString().split("T")[0],
//       },
//     });
//     return response.data;
//   } catch (error) {
//     console.error("Error fetching APOD range:", error);
//     return [];
//   }
// };


import axios from "axios";

const API_URL = "http://localhost:5000"; // Backend URL

// Get APOD for a single date (or today if no date)
export const getAPOD = async (date) => {
try {
const response = await axios.get(`${API_URL}/apod`, {
params: date ? { date } : {}, // Pass date as query param if given
});
return response.data;
} catch (error) {
console.error("Error fetching APOD:", error.response ? error.response.data : error.message);
return null;
}
};

// Get APOD for a date range (optional, for gallery)
export const getAPODRange = async (start, end) => {
try {
const response = await axios.get(`${API_URL}/apod-range`, {
params: {
start_date: start.toISOString().split("T")[0],
end_date: end.toISOString().split("T")[0],
},
});
return response.data;
} catch (error) {
console.error("Error fetching APOD range:", error.response ? error.response.data : error.message);
return [];
}
};


