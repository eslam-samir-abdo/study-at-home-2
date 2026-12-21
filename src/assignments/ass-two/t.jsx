import { useEffect, useMemo, useRef, useState } from "react";

export default function T(){
    const [data, setData] = useState([])
    const [search,setSearch] = useState("")

    const inputRef = useRef(null)

    useEffect(() => {
        async function getData(){
            const res = await fetch("https://jsonplaceholder.typicode.com/users")
            const data = await res.json()

            setData(data)
        }
        getData()
    },[])

    useEffect(() => {
        inputRef.current.focus()
    }, [])

    const filterdUsers = useMemo(() => {
        return data.filter((user) => 
            user.name.toLowerCase().includes(search.toLowerCase())
        )
    },[search, data])

    return (
        <div>
            <h2>users Search</h2>
            <input ref={inputRef} value={search} onChange={(e) => setSearch(e.target.value)} />
            {filterdUsers.map((user) => (
                <p key={user.id}>{user.name}</p>
            ))}
        </div>
    )
}