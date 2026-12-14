// Task 9: twoRequests (Hard)
// Load two things at the same time and join them.
//
// - getJson(url) is ready for you.
// - Use Promise.all to load API + "/posts/1" and API + "/users" at the same time.
// - Find the user whose id equals the userId of the post (use find).
// - Log "Author of post 1: " and the name.
//
// Expected result:
// Author of post 1: Leanne Graham

const API = "https://jsonplaceholder.typicode.com";

async function getJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("HTTP error: " + response.status);
  }

  return response.json();
}

// your code
async function main() {
  const [post, users] = await Promise.all([getJson(API + "/posts/1"), getJson(API + "/users")]);
  const author = users.find((f) => f.id === post.userId);
  console.log("Author of post 1: " + author.name);
}

main();