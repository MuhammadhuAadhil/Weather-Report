import { useState } from "react"
import axios from "axios"

function Weather() {

    const [city, setcity] = useState("")
    const [weath, setweath] = useState("")
    const [temp, settemp] = useState("")
    const [desc, setdesc] = useState("")


    function handlecity(evt) {
        setcity(evt.target.value)
    }


    function getweather() {
        var weatherdata = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=a5cd5423f92ab97742a86030d9f30f3e`)

        weatherdata.then(function (success) {
            console.log(success.data)
            setweath(success.data.weather[0].main)
            settemp(success.data.main.temp)
            setdesc(success.data.weather[0].description)
        })
    }


    return (
        <div className="
      min-h-screen flex items-center justify-center
      bg-neutral-100
    ">

            <div className="
        w-[90%] max-w-[380px]
        bg-white
        rounded-2xl
        p-8
        text-center
        shadow-[0_8px_30px_rgba(0,0,0,0.08)]
      ">

                <h1 className="text-2xl font-semibold text-neutral-900 mb-1">
                    Weather Report 🌤️
                </h1>

                <p className="text-neutral-500 text-sm mb-6">
                    Your city’s weather, updated instantly
                </p>

                <input
                    type="text"
                    placeholder="City name"
                    value={city}
                    onChange={handlecity}
                    className="
            w-full px-4 py-2 mb-4
            rounded-xl
            border border-neutral-300
            text-neutral-900
            placeholder-neutral-400
            focus:outline-none
            focus:ring-2 focus:ring-blue-500/40
          "
                />

                <button
                    className="
            w-full py-2 mb-6
            rounded-xl
            bg-blue-600
            text-white
            text-sm font-medium
            hover:bg-blue-700
            transition
          "
                    onClick={getweather}
                >
                    Get Weather
                </button>

                {/* Result */}
                <div className="
          text-left space-y-3
          border-t border-neutral-200
          pt-4
        ">
                    <div className="flex justify-between text-sm">
                        <span className="text-neutral-500">Weather</span>
                        <span className="font-medium text-neutral-600">{weath}</span>
                    </div>

                    <div className="flex justify-between text-sm">
                        <span className="text-neutral-500">Temperature</span>
                        <span className="font-medium text-neutral-600">{temp}</span>
                    </div>

                    <div className="flex justify-between text-sm">
                        <span className="text-neutral-500">Description</span>
                        <span className="font-medium text-neutral-600">{desc}</span>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Weather
