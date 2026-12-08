import Post from '@/components/Post'
import React, { Suspense } from 'react'

const postpage = () => {
    const postPromise=fetch("https://jsonplaceholder.typicode.com/todos").then(res=>res.json())
  return (
    <div>
<Suspense fallback={<h2 className='text-3xl'>Loading post</h2>}>
    <Post postPromise={postPromise}/>
</Suspense>
    </div>
  )
}

export default postpage