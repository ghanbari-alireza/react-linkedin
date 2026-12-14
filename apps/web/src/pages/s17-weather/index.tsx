import React, { useEffect, useState } from "react"
import { Header } from "./components/header"
import { SearchBar } from "./components/search-bar"
import { getForecastByCity } from "./api/get-forecast-by-city"

export default function S17Weather() {
  const [selectedCity, setSelectedCity] = useState({})
  const [data, setData] = useState()

  const handleCitySelect = (city: any) => {
    setSelectedCity(city)
  }

  useEffect(() => {
    let cancelled = false

    const fetchData = async () => {
      if (!selectedCity) return
      const forecast = await getForecastByCity(selectedCity)
      if (!cancelled) {
        setData({ ...forecast, location: selectedCity })
      }
    }

    void fetchData()
    return () => {
      cancelled = true
    }
  }, [selectedCity])

  return (
    <div className="flex min-h-svh flex-col gap-8 bg-linear-to-b from-sky-600 to-sky-100">
      <Header />
      <SearchBar onCitySelect={handleCitySelect} />
    </div>
  )
}
