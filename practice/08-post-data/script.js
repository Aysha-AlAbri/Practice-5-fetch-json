// Task 8: postData (Hard)
// Send data to the server with a POST request.
//
// - Send a POST request to API + "/posts". The body is JSON text of { title: "My post", body: "Hello", userId: 1 }.
// - Set the header "Content-Type" to "application/json".
// - Log response.status, then the id and the title of the new post that the server returns.
// - This API is fake: it does not really save the post.
//
// Expected result:
// 201
// 101
// My post

const API = "https://jsonplaceholder.typicode.com";

// your code
async function main() {
    
    const response = await fetch(API + "/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "My post", body: "Hello", userId: 1 }),
    });

    console.log(response.status);

    const created = await response.json();
    console.log(created.id);
    console.log(created.title);
}
main();