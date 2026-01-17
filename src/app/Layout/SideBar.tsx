import { useThemeContext } from "../Contexts/ThemeContext"

export default function SideBar(){
    const {isSideBarOpen} = useThemeContext();
    return(
        <>
            <div className={`p-2 bg${isSideBarOpen?"w-60":"w-20"}`}>

            </div>
        </>
    )
}