import { useState } from "react";
import useFetchTwo from "./useFetch";

export default function UserDetails(){
    const [user,setUsr] = useState(null)
    const url = user ?  `https://jsonplaceholder.typicode.com/users/${user}` : null ;
    const {data,setData} = useFetchTwo(url)

    return(<>
    <div>
        <button onClick={() => setUsr(1)}>User 1</button>
        <button onClick={() => setUsr(2)}>User 2</button>
        <button onClick={() => setUsr(3)}>User 3</button>

        {setData && <p>Loading...</p>}
        {data && (
        <div>
            <h2>{data.name}</h2>
            <p>{data.email}</p>
            <p>{data.phone}</p>
        </div>
        )}
    </div>
    </>)
}