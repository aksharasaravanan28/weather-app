const API_KEY = 'ec9d107ac2b2da2aeba841a28f8a57d9'; // Your API key

async function getWeather()

{
  const city = document.getElementById('cityInput').value;
  const weatherCard = document.getElementById('weatherCard');

  
  
  
  
  // ✅ FIX 1: Wrap the HTML string in quotes
  if (!city) 
    {
    weatherCard.innerHTML = `<p style="color:red">Please enter a city name</p>`; // ✅ FIXED
    return;
  }

  try {
    // ✅ FIX 2: Wrap the URL in quotes and use backticks for template string
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!res.ok) throw new Error('City not found');

    const data = await res.json();
    const { name, main, weather, wind, sys } = data;

    // ✅ HTML template is correct
    weatherCard.innerHTML = `
      <h2>${name}, ${sys.country}</h2>
      <p><strong>Temp:</strong> ${main.temp} °C</p>
      <p><strong>Condition:</strong> ${weather[0].description}</p>
      <p><strong>Humidity:</strong> ${main.humidity}%</p>
      <p><strong>Wind Speed:</strong> ${wind.speed} km/h</p>
    `;
  } 
  
  catch (error) 
  
  {
    // ✅ FIX 3: Wrap error message in backticks
    weatherCard.innerHTML = `<p style="color:red">${error.message}</p>`; // ✅ FIXED
  }
}
