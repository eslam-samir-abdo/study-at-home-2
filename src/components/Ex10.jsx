import useFetch from "./hooks/useFetch";
function Posts() {
  const { data, loading } = useFetch(
    "https://jsonplaceholder.typicode.com/posts",
  );
  if (loading) return <p>Loading...</p>;
  return <h2>{data.length} posts</h2>;
}
