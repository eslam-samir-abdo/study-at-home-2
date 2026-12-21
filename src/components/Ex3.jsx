import { useRef, useState } from "react"

export default function Ex3(){
    const inputRef = useRef(null)
    const [show, setShow] = useState(true)
    function focusInput(){
        inputRef.current.focus()
        setShow(!show)
    }

    
    return(<>
        <input ref={inputRef} placeholder="search..." />
        <button onClick={focusInput}>{show ? "focus" : "focus again"}</button>
    </>)
}