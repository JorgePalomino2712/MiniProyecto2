import React from 'react'
import { useWeather } from "./Hooks/useApiWeather"
import WeatherTodayInfo from "./Components/WeatherTodayInfo"

export default function App() {

  const {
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
    getCityWeather,
  } = useWeather();

  const [searchLocationVal, setSearchLocationVal] = React.useState('');

  const onChangeSearchLocation = (event) => {

    setSearchLocationVal(event.target.value);

  }
  return (
    <div className="bg-[#1E213A] w-screen min-h-screen flex flex-col md:flex-row">
      {/* izquierda */}

      <section className="bg-[#1E213A] flex flex-col w-full h-screen overflow-hidden md:w-[30%] md:min-w-[380px] md:m-auto">

        {/* header */}
        <header className=' flex justify-around items-end h-16'>
          {!isNavOpen && (
            <div>
              <input
                className=" w-44 h-9 bg-[#6E707A] text-[#E7E7EB] cursor-pointer text-center"
                type="button"
                value="Search for Places"
                onClick={() => { setIsNavOpen(true) }} />

              <div className=" flex items-center justify-center w-10 h-10 bg-[#ffffff33] rounded-full cursor-pointer"
                onClick={getAccurateWeather}>

                <img src='/location.svg' width={25} height={25} alt="location icon" />
              </div>
            </div>
          )}


          {isNavOpen && (
            <nav className="w-full h-24 flex items-end justify-around">

              <span className="absolute right-10 top-6 cursor-pointer"
                onClick={() => { setIsNavOpen(false) }}>

                <img className=" hover:w-7 hover:h-7" src="/close.svg" width={25} height={25} alt="close icon" />
              </span>

              <div className="flex items-center w-[55%]
              max-w-[268px] h-9 bg-transparent border border-[#E7E7EB]  font-medium text-base text-[#616475]">

                <img className="  mx-2" src="/search.svg" width={24} height={24} alt="Search Icon" />

                <input
                  className="bg-transparent outline-none w-[233px] h-8 pr-1 "
                  type="text"
                  placeholder="search location"
                  value={searchLocationVal}
                  onChange={onChangeSearchLocation}
                />

              </div>

              <button className=" w-20 h-9 bg-[#3C47E9] px-1 font-semibold text-base text-[#E7E7EB] hover:text-[#def341]"
                onClick={() => getCities(searchLocationVal.toLocaleLowerCase())}>

                Search

              </button>

            </nav>
          )}
        </header>

        {/* siguiente */}
        {!loading && weather?.current ? (<WeatherTodayInfo date={weather?.current?.date}
          icon={weather.current?.icon}
          temp_c={weather.current?.temp_c}
          temp_f={weather.current?.temp_f}
          condition={weather.current?.condition}
          location={weather.current?.location}
          isCelcius={celcius}
        />)
          : (
            <div className="text-white">Cargando clima...</div>
          )
        }

      </section>


      {/* parte derecha */}
      <div className="w-full h-fit min-h-screen flex flex-col items-center bg-[#100E1D] md:w-[70%] md:min-w-[580px] md:max-h-screen">

        <p className='text-white'>Hola</p>

      </div>

    </div>

  )
}

