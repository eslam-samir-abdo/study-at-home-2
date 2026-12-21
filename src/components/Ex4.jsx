import { useRef, useState } from "react"

export default function Ex4() {
    const [stateCount, setStateCount] = useState(0);
    const refCount = useRef(0)

    function addRef(){
        refCount.current = refCount.current + 1
        console.log("ref : " , refCount.current )
    }


    return(<>
        <div>
            <p>State: {stateCount}</p>
            <button onClick={() => setStateCount(stateCount + 1)}>State + 1</button>
            <button onClick={addRef}>ref + 1</button>
        </div>
    </>)
}