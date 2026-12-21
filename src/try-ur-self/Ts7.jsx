import useFetch from "../custom/useFettch";
export default function Posts() {
  const { data, loading } = useFetch(
    "https://jsonplaceholder.typicode.com/albums"
  );

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      {data.map((album) => (
        <h2 key={album.id}>{album.title}</h2>
      ))}
    </div>
  );
}
