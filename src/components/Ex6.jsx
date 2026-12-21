import { useState } from "react"

export default function UseToggle(){
    const [value,setValue] = useState(false)
    
    function toggle(){
        setValue(!value)
    }

    return [value , toggle]
}