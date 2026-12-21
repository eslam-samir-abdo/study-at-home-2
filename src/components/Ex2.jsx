import { useEffect, useState } from "react"

export default function Ex2(){
    const [users,setUsers] = useState([])
    const [loading,setLoading] = useState(true)

    useEffect(() => {
        async function getUsers() {
            const res = await fetch("https://fakestoreapi.com/products")
            const data = await res.json()

            setUsers(data)
            setLoading(!loading)
        } 

        getUsers()
    },[])

    if(loading) return <h1>...Loading</h1>
    return(<>
        <ul>
            {users.map((user) => (
                <li key={user.id}>
                    {user.rating.rate} - {user.rating.count}
                </li>
            ))}
        </ul>
    </>)
}