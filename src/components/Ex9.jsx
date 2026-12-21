import { useEffect, useState } from "react";

export default function useFetch(url){
    const [data,setData] = useState([]);
    const [loading,setLoading] = useState(true);

    useEffect(() => {
        async function getData() {
            const res = await fetch(url)
            const result = await res.json();
            setData(result)
            setLoading(!loading)
        }

        getData()
    }, [url])

    return {data , loading}
}