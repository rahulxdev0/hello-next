"use client";
import axios from "axios";
import React, { useEffect, useState } from "react";

import PostCard from "./components/PostCard";

interface Post {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

const Bubbling = () => {
  const [postData, setPostData] = useState<Post[]>([]);
  const [loading, setLoading] = useState<Boolean>(false);

  async function getPost() {
    try {
      setLoading(true);
      const response = await axios.get("https://dummyjson.com/posts");
      setPostData(response?.data?.posts);
    } catch (error) {
      console.error("something went wrong", error);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    getPost();
  }, []);

  console.log("post data", postData);

  if (loading)
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-2xl text-white">Loading posts...</div>
      </div>
    );

  return (
    <div className="w-full min-h-screen h-full">
      <div className="max-w-4xl w-full mx-auto py-10 px-2">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white mb-2">
            Community Posts
          </h1>
          <p className="text-gray-400">
            Discover insights and discussions from our community
          </p>
        </div>
        <div className="space-y-8">
          {postData.length > 0 &&
            postData.map((post) => {
              return <PostCard key={post.id} post={post} />;
            })}
        </div>
      </div>
    </div>
  );
};

export default Bubbling;


