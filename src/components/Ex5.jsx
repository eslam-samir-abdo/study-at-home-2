import { useMemo, useState } from "react";

function sumTo(n){
    console.log("calc")
    let sum = 0;
    for(let i = 0; i <= n; i++) sum += i;
    return sum
}

export default function Ex5(){
const [number, setNumber] = useState(1000)
const [name, setName] = useState("")

const total = useMemo(() => {
    return sumTo(number)
}, [number])

    return(<>
        <div>
            <h2>Sum: {total}</h2>
            <button onClick={() => setNumber(number + 1)}>+1</button>
            <input value={name} onChange={(e) => setName(e.target.value)}/>
        </div>
    </>)
}