import { useEffect, useState } from "react"

export default function Ts1(){
    const [input,setinput] = useState("")
    
    useEffect(() => {
        function handleClick(){
            document.title = `hello, ${input}`
        }

        handleClick()
    },[input])


    
    return(<>
        <input style={{marginLeft: "500px"}} onChange={(e) => setinput(e.target.value)} />
    </>)
}