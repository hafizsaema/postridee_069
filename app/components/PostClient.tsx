"use client";

import { useEffect, useState } from "react";

interface Post {
  id: number;
  title: string;
  content: string | null;
}

export default function PostClient() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const fetchPosts = async () => {
    const res = await fetch("/api/posts");
    const data = await res.json();
    setPosts(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleAdd = async () => {
    if (!title) return;
    await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });
    setTitle("");
    setContent("");
    fetchPosts();
  };

  const handleDelete = async (id: number) => {
    await fetch("/api/posts", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    fetchPosts();
  };

  const handleEdit = (post: Post) => {
    setEditId(post.id);
    setEditTitle(post.title);
    setEditContent(post.content || "");
  };

  const handleUpdate = async () => {
    await fetch("/api/posts", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: editId, title: editTitle, content: editContent }),
    });
    setEditId(null);
    fetchPosts();
  };

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white rounded-2xl shadow-md p-8">
      <h2 className="text-2xl font-bold text-center mb-6">
        <span className="text-purple-500">✚</span> Add Post
      </h2>
      <div className="mb-3">
        <label className="block text-sm font-medium mb-1">Title</label>
        <input type="text" placeholder="Enter title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm" />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Content</label>
        <input type="text" placeholder="Enter content" value={content} onChange={(e) => setContent(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm" />
      </div>
      <button onClick={handleAdd} className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700">Add Post</button>
      <hr className="my-6" />
      <h3 className="font-bold text-lg mb-4">Post List</h3>
      {posts.length === 0 ? (
        <p className="text-gray-400 text-sm">No posts yet.</p>
      ) : (
        <ul className="space-y-3">
          {posts.map((post) => (
            <li key={post.id} className="border border-gray-200 rounded-lg px-4 py-3 flex justify-between items-center">
              {editId === post.id ? (
                <div className="flex-1 mr-3 space-y-2">
                  <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} className="w-full border border-gray-300 rounded px-2 py-1 text-sm" />
                  <input value={editContent} onChange={(e) => setEditContent(e.target.value)} className="w-full border border-gray-300 rounded px-2 py-1 text-sm" />
                  <button onClick={handleUpdate} className="bg-green-500 text-white text-xs px-3 py-1 rounded">Save</button>
                </div>
              ) : (
                <div>
                  <p className="font-semibold text-sm">{post.title}</p>
                  <p className="text-gray-500 text-xs">{post.content}</p>
                </div>
              )}
              {editId !== post.id && (
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(post)} className="bg-yellow-400 text-white text-xs px-3 py-1 rounded">Edit</button>
                  <button onClick={() => handleDelete(post.id)} className="bg-red-500 text-white text-xs px-3 py-1 rounded">Delete</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}