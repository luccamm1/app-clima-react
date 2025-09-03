import { useState } from 'react'
import './Weatherapp.css'

const Weatherapp = () => {

const [city, setCity] = useState('')
const [WeatherData, setWeatherData] = useState(null)

const UrlBase = 'https://api.openweathermap.org/data/2.5/weather'    
const API_KEY = '25c7835490ed522026a9cb92bedf4b69'
const DifKelvin = 273.15

const fetchWeatherData = async() => {
    try {
        const response = await fetch(`${UrlBase}?q=${city}&appid=${API_KEY}&lang=es`)
        const data = await response.json()
        setWeatherData(data)
    }catch (error){
        console.error('Ha habido un error', error)
    }
    

}


const handleCityChange = (event) => {
    setCity(event.target.value)
}

const handlesubmit = (event) => {

    event.preventDefault()
    fetchWeatherData()
}


  return (
 
<div className="container">
<h1>Aplicacion de Clima</h1>
<form onSubmit={handlesubmit}>
    <input 
    type="text" 
    placeholder="Ingresa una Ciudad"
    value={city}
    onChange={handleCityChange}
    />
     
    <button type="submit">Buscar</button>


</form>

{WeatherData && (
    <div>
        <h2>{WeatherData.name}, {WeatherData.sys.country}</h2>
        <p>La temeperatura actual es {Math.floor(WeatherData.main.temp - DifKelvin)}°C </p>
        <p>La condicion meteorologica actual: {WeatherData.weather[0].description}</p>
        <img src={`https://openweathermap.org/img/wn/${WeatherData.weather[0].icon}@2x.png`} alt={WeatherData.weather[0].description} />
    </div>

)}

</div>

  )
}

export default Weatherapp