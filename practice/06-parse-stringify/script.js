// Task 6: parseStringify (Medium)
// Convert between JSON text and JavaScript data.
//
// - text is JSON text. Use JSON.parse to make an object from it. Log its name and the number of skills.
// - task is an object. Use JSON.stringify to make text from it. Log the text.
// - Log typeof of that text.
//
// Expected result:
// Aisha
// 2
// {"id":5,"title":"Buy milk","done":false}
// string

const text = '{"name":"Aisha","skills":["HTML","CSS"]}';

const task = { id: 5, title: "Buy milk", done: false };

// your code
const user =  JSON.parse(text);
console.log(user.name);
console.log(user.skills.length);

const json = JSON.stringify(task);
console.log(json);
console.log(typeof json);
