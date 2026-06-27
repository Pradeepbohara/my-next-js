import { Suspense } from 'react'
import Post from './components/posts';
export default async function BlogPage(){
    //db call
    // const data = await fetch('https://jsonplaceholder.typicode.com/posts')
    // const post = await data.json();
    // const post =[
    //     {
    //         id : 1,
    //         title : 'post 1',
    //         body : 'post 1 body',


    //     },
    //     {
    //         id : 2,
    //         title : 'post 2',
    //         body : 'post 2 body',
    //     },
    // ];
    const promise = fetch('https://jsonplaceholder.typicode.com/posts').then((res)=>res.json());
    return(
        <div>
           
            <h5> Blog Post</h5>
            <Suspense fallback = {<div>Loading...</div>}>
            <Post promise ={promise} />
            </Suspense>
            </div> 
    );
}