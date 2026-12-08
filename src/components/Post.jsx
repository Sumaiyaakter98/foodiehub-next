'use client'
import React, { use } from "react";

const Post = ({ postPromise }) => {
    const posts=use(postPromise)
    console.log('posts in posts coments',posts)
  return <div>

<h2 className="text-4xl">Posts:{posts.length}</h2>
  </div>;
};

export default Post;
