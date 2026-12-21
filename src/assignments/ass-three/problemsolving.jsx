import { useState, useEffect, useRef } from "react";
function Posts() {
  const [posts, setPosts] = useState();
  const inputRef = useRef(null);
  useEffect(async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = res.json();
    setPosts(data);
  });
  return (
    <div>
      <input ref={inputRef} />
      <button onClick={() => inputRef.focus()}>Focus</button>
      {posts.map((p) => (
        <p key={p.id}>{p.title}</p>
      ))}
    </div>
  );
}

// التصحيح

import { useState, useEffect, useRef } from "react";

export default function PostsTwo() {
  const [posts, setPosts] = useState([]); // api لازم تحط سكوار براكتس عشان تعرف تاخد
  const inputRef = useRef(null);
  useEffect(() => async () => {
    // react مش بتسح بكدا عشان ال promise
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await res.json(); // نخط هنا await
    setPosts(data);
  });

  return (
    <div>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
      {posts.map((p) => (
        <p key={p.id}>{p.title}</p>
      ))}
    </div>
  );
}
