import { useState, useContext, createElement,useEffect,useRef, createContext } from 'react'
import {UserContext} from "../src/App.jsx"

export default function Header() {
    const { inputRef } = useContext(UserContext)
  
    return(
        <header>
            <div>
                <i className="fa-solid fa-location-dot"></i>
                <label htmlFor="location"><input ref={inputRef} id="location" /></label>
                <button>Search</button>
            </div>
            <h1></h1>
            

        </header>
    )
}