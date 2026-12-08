import { setupFsCheck } from 'next/dist/server/lib/router-utils/filesystem'
import React from 'react'

const Todopage = async() => {
    const res=await fetch("https://jsonplaceholder.typicode.com/todos")
    const todos=await res.json()
  return (
    <div>
        <h2>To-Do-{todos.length}</h2>
        <ul>
            {todos.map(post=>(
                <li key={post.id}>{post.title}</li>
            ))}
        </ul>
    </div>
  )
}

export default Todopage