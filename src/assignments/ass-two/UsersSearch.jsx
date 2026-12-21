import { useState, useEffect, useRef, useMemo } from "react";

export default function UserSearch(){
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");

    const inputRef = useRef(null);

    useEffect(() => {
        async function getUsers() {
            const res = await fetch("https://jsonplaceholder.typicode.com/users")
            const data = await res.json()

            setUsers(data)
        }
        getUsers()
    },[])

    useEffect(() => {
        inputRef.current.focus();   
    },[])

    const filteredUsers = useMemo(() => {
        return users.filter((user) => 
            user.name.toLowerCase().includes(search.toLowerCase())
        )
    }, [users , search])

    return(<>
    <div>
        <input value={search} ref={inputRef} onChange={(e) => setSearch(e.target.value) } placeholder="search..."/>
        {
            filteredUsers.map((user) => (
                <p key={user.id}>{user.name }</p>
            ) )
        }
    </div>
    </>)
}