import 'dotenv/config';

const API_KEY = process.env.OPENWEATHER_API_KEY;
const CITY = "Jakarta";
const URL = `https://api.openweathermap.org/data/2.5/forecast?q=${CITY}&units=metric&appid=${API_KEY}`;

async function getWeatherForecast() {
    try {
        const response = await fetch(URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log("Weather Forecast:");
        
        const seenDays = new Set();
        let count = 0;
        
        for (const forecast of data.list) {
            const date = new Date(forecast.dt * 1000);
            const dateStr = date.toISOString().split('T')[0];
            
            const isMidDay = date.getUTCHours() === 12;
            const isNewDay = !seenDays.has(dateStr);
            
            if ((isNewDay && isMidDay) || (isNewDay && count < 5)) {
                seenDays.add(dateStr);
                
                const weekday = date.toLocaleDateString('en-GB', { weekday: 'short' });

                const restOfDate = date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
                
                const formattedDate = `${weekday}, ${restOfDate}`;
                
                const temp = forecast.main.temp.toFixed(2);
                
                console.log(`${formattedDate}: ${temp}°C`);
                count++;
            }
            
            if (count === 5) break;
        }
        
    } catch (error) {
        console.error("An error occurred while fetching weather data:", error.message);
    }
}

getWeatherForecast();