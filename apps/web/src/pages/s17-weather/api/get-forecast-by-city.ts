import { baseUrl } from "."


export const getForecastByCity = async (city: any) => {
  const { latitude, longitude } = city

  const params = new URLSearchParams({
    latitude,
    longitude,
    timezone: "auto",
    current_weather: "true",
  })

  const url = `${baseUrl}?${params.toString()}`
  try {
    const response = await fetch(url)
    const data = await response.json()

    return data
  } catch (error) {
    console.log("error =>", error)
  }
}
