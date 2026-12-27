import api from "../utils/axios.js"

export const getcurrentuser = async () => {
  try {
    const response = await api.get("/api/me")
    return response.data
  } catch (error) {
    console.log(error)
    return null
  }
}
