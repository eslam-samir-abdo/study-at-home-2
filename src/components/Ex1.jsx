import { useEffect, useState } from "react"

export default function Ex1(){
        const [count, setCount] = useState(0)

        useEffect(() => {
            document.title = `clicks : ${count}`
        }, [count])


    return(<>
        <button style={{marginLeft: "500px"}} onClick={() => setCount( count + 1)}>Clicked {count} times</button>
    </>)
}