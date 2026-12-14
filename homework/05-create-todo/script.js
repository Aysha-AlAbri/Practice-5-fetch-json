// Task 5: createTodo (Hard)
// Send a new todo to the server.
//
// - Send a POST request to API + "/todos". The body is JSON text of { title: "Buy milk", completed: false, userId: 1 }. Do not forget the Content-Type header.
// - Log response.status, then the title and the userId of the todo that the server returns.
//
// Expected result:
// 201
// Buy milk
// 1

const API = "https://jsonplaceholder.typicode.com";

// your code
async function createTodo() {
    const response = await fetch(API + "/todos", {
        method: "POST",
        headers: {"Content-Type": "application/json; charset=UTF-8" },
        body: JSON.stringify({ title: "Buy milk", completed: false, userId: 1 }),
    });

    console.log(response.status);

    const createdTodo = await response.json();
    console.log(createdTodo.title);
    console.log(createdTodo.userId);
}

createTodo();
