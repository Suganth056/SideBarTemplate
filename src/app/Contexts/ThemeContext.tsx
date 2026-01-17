'use client';
import { create } from "domain";
import { useContext,createContext, ReactNode, useState } from "react";


interface ThemeContextProps{
    isDark:boolean;
    isSideBarOpen:boolean;
}



const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export default function ThemeContextProvider({children}:{children : ReactNode}){
    const [isDark,setIsDark] = useState<boolean>(false);
    const [isSideBarOpen,setIsSideBarOpen] = useState<boolean>(false);
    return(
        <ThemeContext.Provider 
        value={{
            isDark,
            isSideBarOpen
        }}
        >
            {children}
        </ThemeContext.Provider>
    )
}


export const useThemeContext = ()=>{
    const context = useContext(ThemeContext)
    if(!context){
        throw new Error("No Theme Contexts")
    }
    return context;
}