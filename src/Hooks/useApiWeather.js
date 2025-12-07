import { useEffect, useState } from "react";

export const useWeather = () => {

    const [isNavOpen, setIsNavOpen] = useState(false);
    const [celcius, setCelcius] = useState(true);
    const [loading, setLoading] = useState(true)
    const [weather, setWeather] = useState({})
    const [cities, setCities] = useState([]);


    const appKey = '4c96f18b603787f5778515c83d58eedb';
    const baseUrl = 'https://api.openweathermap.org';

    function traerCoordenadas() {
        return new Promise(function (resolve, reject) {
            navigator.geolocation.getCurrentPosition(resolve, reject);
        });
    }

    const dateFormat = (date) => {
        const options = { weekday: 'short', day: 'numeric', month: 'short' };
        const day = new Date(date);
        return day.toLocaleDateString("en-gb", options);
    }

    const windDireccion = (value) => {

        if (value < 22.5) {
            return 'N'
        }
        if (value >= 22.5 && value < 45) {
            return 'NNE'
        }
        if (value >= 45 && value < 67.5) {
            return 'NE'
        }
        if (value >= 67.5 && value < 90) {
            return 'ENE'
        }
        if (value >= 90 && value < 112.5) {
            return 'E'
        }
        if (value >= 112.5 && value < 135) {
            return 'ESE'
        }
        if (value >= 135 && value < 157.5) {
            return 'SE'
        }
        if (value >= 157.5 && value < 180) {
            return 'SSE'
        }
        if (value >= 180 && value < 202.5) {
            return 'S'
        }
        if (value >= 202.5 && value < 225) {
            return 'SSW'
        }
        if (value >= 225 && value < 247.5) {
            return 'SW'
        }
        if (value >= 247.5 && value < 270) {
            return 'WSW'
        }
        if (value >= 270 && value < 292.5) {
            return 'W'
        }
        if (value >= 292.5 && value < 315) {
            return 'WNW'
        }
        if (value >= 315 && value < 337.5) {
            return 'NW'
        }
        if (value > 337.5) {
            return 'NNW'
        }


    }

    const changeTempUnit = (temp_f) => {
        const temp_c = parseInt((temp_f - 32) * 0.5556);

        return temp_c;
    }

    //get ip location
    const getLocationByIp = async () => {
        try {

            const response = await fetch('https://ipinfo.io/json?token=c799b5187f92e9')
            const results = await response.json();


            const city = results.city
            const lat = (results.loc).split(',')[0]
            const long = (results.loc).split(',')[1]

            return { lat, long, city };



        } catch (error) {
            console.log(error);
        }
    }

    const getAccurateWeather = () => {

        try {

            traerCoordenadas()
                .then((coords) => {
                    let lat = coords.coords.latitude;

                    let lon = coords.coords.longitude;

                    fetch(`${baseUrl}/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${appKey}`)

                        .then((location) => location.json())

                        .then((cities) => getWeather(lat, lon, cities[0].name))
                })


        } catch (error) {
            return error;
        }
    }

    // get weather by the city
    const getCityWeather = async (lat, lon, city) => {

        getWeather(lat, lon, city);

        setIsNavOpen(false);
    }

    // get cities by name 
    const getCities = async (city) => {
        if (city) {
            try {
                const response = await fetch(`${baseUrl}/geo/1.0/direct?q=${city}&limit=3&appid=${appKey}`)

                const jsonResponse = await response.json();

                setCities(jsonResponse);

            } catch (error) {
                console.log(error)
            }
        }


    }



    const getWeather = async (latitude, longitude, city) => {

        try {


            const response = await fetch(`${baseUrl}/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${appKey}`);

            const jsonResponse = await response.json()
            console.log(jsonResponse)




            const current = {
                date: dateFormat(jsonResponse.dt * 1000),
                location: city,
                icon: jsonResponse.weather[0].icon,


                temp_c: parseInt(jsonResponse.main.temp),
                temp_f: parseInt((jsonResponse.main.temp * 9) / 5 + 32),

                condition: jsonResponse.weather[0].description,

                windDirection: jsonResponse.wind.deg,
                windDirString: windDireccion(jsonResponse.wind.deg),

                windSpeed_ms: jsonResponse.wind.speed,
                windSpeed_mph: (jsonResponse.wind.speed / 0.44704).toFixed(2),

                visivility_m: (jsonResponse.visibility / 1609).toFixed(2),
                visivility_k: (jsonResponse.visibility / 1000).toFixed(2),

                pressure: jsonResponse.main.pressure,
                humidity: jsonResponse.main.humidity
            }

            const forecast = [];
            /* 
                        for (let i = 0; i < (jsonResponse.daily.length - 3); i++) {
                            forecast.push(
                                {
                                    date: i === 0 ? 'Tomorrow' : dateFormat(jsonResponse.daily[i].dt * 1000),
                                    min_f: parseInt(jsonResponse.daily[i].temp.min) + '°f',
                                    max_f: parseInt(jsonResponse.daily[i].temp.max) + '°f',
                                    min_c: changeTempUnit(jsonResponse.daily[i].temp.min) + '°C',
                                    max_c: changeTempUnit(jsonResponse.daily[i].temp.max) + '°C',
                                    icon: jsonResponse.daily[i].weather[0].icon
                                })
            
                        }
            
                        setWeather({ current, forecast });
                        console.log("ga", weather)
             */
            setWeather({ current, forecast });
        } catch (error) {
            console.log(error)
            return error;

        } finally {
            setLoading(false)
        }

    }


    useEffect(() => {
        getLocationByIp()
            .then((location) => {

                getWeather(location.lat, location.long, location.city);

            })

    }, [])

    return {

        isNavOpen,
        setIsNavOpen,
        celcius,
        setCelcius,
        loading,
        setLoading,
        weather,
        getAccurateWeather,
        getCities,
        cities,
        getCityWeather


    }


}