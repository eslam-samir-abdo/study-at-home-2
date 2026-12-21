import { useRef, useState } from "react"

export default function Ts3(){
    const [value,setValue] = useState("")
    const  inputRef = useRef(null)
    function handleClick(){
        console.log(value)
        value === "" ? inputRef.current.focus() : value
    }
    return(<>
        <div style={{marginLeft: "500px"}}>
            <input type="text" ref={inputRef} onChange={(e) => setValue(e.target.value)}/>
            <button onClick={handleClick}>send</button>
        </div>
    </>)
}