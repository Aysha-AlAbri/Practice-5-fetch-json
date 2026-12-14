// Task 1: countPosts (Easy)
// Load the posts and log how many there are.
//
// - API is the address of the service. Fetch API + "/posts".
// - Read the response with response.json().
// - Log the number of posts.
//
// Expected result:
// 100

const API = "https://jsonplaceholder.typicode.com";

// your code
async function getPosts() {
    const response = await fetch(API + "/posts");
    const posts = await response.json();
    console.log(posts.length);
}
getPosts();