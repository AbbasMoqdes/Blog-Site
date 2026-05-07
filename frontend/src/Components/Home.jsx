import React from 'react'
import { useState,useEffect } from 'react'
import bg from '/public/bg.jpg'

import axios from 'axios'
const Home = () => {
     const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("https://dummyjson.com/posts");
        setPosts(res.data.posts); 
      } catch (err) {
        console.log(err);
      }
    };

    fetchPosts();
  }, []);
    return (
        <div className='max-w-6xl mx-auto p-6 text-white'>
            <div className="relative w-full">
                <img
                    className="w-full h-[500px] object-cover"
                    src="/bg.jpg"
                    alt="img"
                />
                <div className="absolute inset-0 bg-black/50"></div>

                <h2 className="absolute top-1/3 left-10 text-white font-bold text-5xl">
                    Welcome to Future
                </h2>
                <p className="absolute top-1/2 left-10 w-96 text-white">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </p>
            </div>
            <div className="border-t  border-gray-400 my-4"></div>
            <div className='text-white'>
                <div>
                    <h1 className='text-4xl'>Latest Posts</h1>
                    <div className='w-50 border-t bg-gray-400 my-4'></div>
                </div>
            </div>
            <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {posts.slice(0, 9).map((post) => (
                        <div
                            key={post.id}
                            className="bg-white shadow-md rounded-xl p-4 hover:shadow-xl transition"
                        >
                            <h2 className="font-bold text-lg mb-2">{post.title}</h2>
                            <p className="text-gray-600 text-sm">
                                {post.body.slice(0, 80)}...
                            </p>

                            <div className="mt-3 text-xs text-gray-500">
                                👍 {post.reactions.likes} | 👎 {post.reactions.dislikes}
                            </div>
                        </div>
                    ))}
                </div>

                {/* View More Button */}
                <div className="flex justify-center mt-10">
                    <button className="px-6 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition">
                        View More
                    </button>
                </div>
            </div>

        </div>
    )
}

export default Home