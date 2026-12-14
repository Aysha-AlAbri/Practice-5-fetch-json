// Task 7: commentsOfPost (Medium)
// Load a nested address and read the data.
//
// - Fetch API + "/posts/1/comments". This address gives the comments of post 1.
// - Log the number of comments.
// - Log the email of the first comment.
//
// Expected result:
// 5
// Eliseo@gardner.biz

const API = "https://jsonplaceholder.typicode.com";

// your code
async function commentsOfPost() {
    const response = await fetch(API + "/posts/1/comments");
    const comments = await response.json();

    console.log(comments.length);
    console.log(comments[0].email);
}

commentsOfPost();
