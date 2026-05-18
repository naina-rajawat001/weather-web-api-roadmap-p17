import { useState, useContext, createElement,  useEffect,useRef, createContext } from 'react'
import './App.css'
import Header from '../components/header';




const cD = new Date()     
const previousDate = `${cD.getFullYear()}-${cD.getMonth()}-${cD.getDate()-1}`
const futureDate = `${cD.getFullYear()}-${cD.getMonth()}-${cD.getDate()+1}`
const apiKey = import.meta.env.VITE_SECRET_API_KEY;

const baseUrl = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/"
let currCoor 
export const UserContext = createContext()

function App() {

  const [location, setlocation] = useState()
  useEffect(()=> {
    async function getdata() {
      const res = fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/Bahadurgarh,Haryana/${previousDate}/${futureDate}?key=${apiKey}`)
      const data = await res.json()
      setlocation(data)
      console.log(data)
    }
    getdata()
  },[location])
  return (
    <UserContext.Provider value={{location}}>

      <Header />

    </UserContext.Provider>
    
  )

}

export default App
