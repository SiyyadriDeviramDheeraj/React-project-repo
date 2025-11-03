import React, { useEffect, useState } from "react";
import axios from "axios";

export default function APISection() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts?_limit=3")
      .then((res) => setPosts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <section className="p-8 bg-gray-50">
      <h2 className="text-2xl font-bold mb-4">Fetched Data (API Integration)</h2>
      {posts.map((post) => (
        <div key={post.id} className="mb-3">
          <h4 className="font-semibold">{post.title}</h4>
          <p>{post.body}</p>
        </div>
      ))}
    </section>
  );
}
