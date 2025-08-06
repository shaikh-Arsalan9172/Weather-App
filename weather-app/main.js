async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const apiKey = "96fb94e3dd60426db97120822252506";

  const error = document.getElementById('error')
  error.textContent = '';

  if (city === "") {
    error.textContent = 'please enter a city name.'
    return;
  }


  const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=7&aqi=no&alerts=no`

  try {
    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 400) {
        document.querySelector('.img').style.display = "none";
        document.querySelector('.info').style.display = "none";
        throw new Error("City not found please enter a valid city.");
      } else if (response.status === 401) {
        document.querySelector('.img').style.display = "none";
        document.querySelector('.info').style.display = "none";
        throw new Error('Invalid API Key');

      } else {
        document.querySelector('.img').style.display = "none";
        document.querySelector('.info').style.display = "none";
        throw new Error('Server error Try again later.')

      }
    }


    const data = await response.json();

    const current = data.current;
    const location = data.location;
    const currentHTML = `
        <h2 class="loca-name">${location.name}</h2>
        <p class="local-date">${location.localtime.split(' ')[0]}</p>
        <img src="${current.condition.icon}" alt="" class="weather-img">
        <p class="curr-temp">🌡️${current.temp_c}°C</p>
        <p class="curr-cond">☁${current.condition.text}</p>
        <p class="curr-humi">💧Humidity: ${current.humidity}%</p>
        <p class="curr-wind">💨Wind Speed: ${current.wind_kph} km/h</p>
       
       
      `;
    document.getElementById("current-weather").innerHTML = currentHTML;

    // Weekly Forecast
    let weekHTML = '';
    data.forecast.forecastday.forEach(day => {
      const date = new Date(day.date);
      const formattedDate = date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
      weekHTML += `
         <div class="day-box">
            <p>${formattedDate}</p>
            <img src="${day.day.condition.icon}" alt="">
            <p>${day.day.avgtemp_c}°C</p>
            <p>${day.day.condition.text}</p>
        </div>
         
        `;


    })
    document.getElementById("weekly-weather").innerHTML = weekHTML;
  } catch (err) {
    if (err.message === "Failed to fetch") {
      error.textContent = "Network error. Please check your internet.";
    } else {
      error.textContent = err.message;
    }

  }
}



