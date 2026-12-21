import { useEffect, useState } from "react";

export default function useFetch(url){
    const [data,setData] = useState([]);
    const [loading,setLoading] = useState(true);

    useEffect(() => {
        async function getData() {
            const res = await fetch(url)
            const result = await res.json();
            const data = result.slice(0, 10)
            setData(data)
            setLoading(!loading)
        }

        getData()
    }, [url])

    return {data , loading}
}


