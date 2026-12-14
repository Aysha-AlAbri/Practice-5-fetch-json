// Task 3: oneUser (Easy)
// Read fields of a nested object.
//
// - Fetch API + "/users/1".
// - Log the name, the email and the city. The city is inside the address object.
//
// Expected result:
// Leanne Graham
// Sincere@april.biz
// Gwenborough

const API = "https://jsonplaceholder.typicode.com";

// your code
async function getPosts() {
    const response = await fetch(API + "/users/1");
    const user = await response.json();
    console.log(user.name);
    console.log(user.email);
    console.log(user.address.city);
}
getPosts();
