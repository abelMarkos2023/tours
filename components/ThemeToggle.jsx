'use client'
import { useState } from 'react'
import {BsMoonFill,BsSunFill} from 'react-icons/bs'

const themes = {
    light: 'winter',
    dark: 'night'
}
const ThemeToggle = () => {


    const [theme, setTheme] = useState(themes.light)

    const handleThemeChange = () => {

        const newTheme = theme === themes.light ? themes.dark : themes.light;
        document.documentElement.setAttribute('data-theme', newTheme);
        setTheme(newTheme);
    }

    return (
        <button className="btn btn-xs btn-outline " onClick={handleThemeChange}>
            {theme === themes.light ? <BsMoonFill /> : <BsSunFill />}
        </button>
    )
}

export default ThemeToggle