import { useEffect, useState } from "react"

export default function Ts2(){
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
            async function  getPosts(){
                const res = await fetch("https://jsonplaceholder.typicode.com/posts")
                const data = await res.json()
                
                const dataSlice = data.slice(0 , 10)

                setPosts(dataSlice)
                setLoading(!loading)
            }

            getPosts()
    },[])

    if(loading) return <h1>...Loading</h1>

    return(<>
        <ul style={{marginLeft: '480px'}}>
            {posts.map((post) => (
                <li key={post.id}>
                    {post.title}
                </li>
            ))}
        </ul>
    </>)
}