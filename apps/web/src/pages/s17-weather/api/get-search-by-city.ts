import { baseUrl } from "."

export const getSearchByCity = async (name: string) => {
  const encodedCityName = encodeURIComponent(name)
  const url = `${baseUrl}?name=${encodedCityName}&count=5`

  try {
    const response = await fetch(url)
    const data = await response.json()

    return data
  } catch (error) {
    console.error("error =>", error)
  }
}
