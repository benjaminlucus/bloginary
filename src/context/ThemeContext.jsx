"use client"

import { createContext, useEffect } from "react";
import { useState } from "react";


export const ThemeContext = createContext();

export const getFormLocalStorage = () => {
    if (typeof window !== 'undefined') {
        const value = localStorage.getItem(() => {
            return getFormLocalStorage();
        })
        return value || 'light'
    }
}

export const ThemeContextProvider = ({ children }) => {

    const [theme, settheme] = useState('light')

    const toggle = () => {
        settheme(theme === 'light' ? 'dark' : 'light')
    };

    useEffect(() => {
        localStorage.setItem('theme', theme)
    }, [theme]);
    return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>
}