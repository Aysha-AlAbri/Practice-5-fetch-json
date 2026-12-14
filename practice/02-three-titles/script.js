// Task 2: threeTitles (Easy)
// Load a list of posts and make an array of titles.
//
// - Fetch API + "/posts?_limit=3". The server gives only 3 posts.
// - Use map to make an array with the titles.
// - Log the length of the array. Then log the second title (index 1).
//
// Expected result:
// 3
// qui est esse

const API = "https://jsonplaceholder.typicode.com";

// your code
async function getPosts() {
    const response = await fetch(API + "/posts?_limit=3");
    const posts = await response.json();
    const title = posts.map(p => p.title);
    console.log(title.length);
    console.log(title[1]);
}

getPosts();