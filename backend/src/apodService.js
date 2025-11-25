import fetch from "node-fetch";

export async function fetchAPOD(date) {
  const apiKey = process.env.NASA_API_KEY;
  const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}${date ? `&date=${date}` : ""}`;
;

  const response = await fetch(url);
  return response.json();
}

export async function fetchAPODRange(start_date, end_date) {
  const apiKey = process.env.NASA_API_KEY;
  const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&start_date=${start_date}&end_date=${end_date}`;

  const response = await fetch(url);
  return response.json();
}
