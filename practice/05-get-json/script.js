// Task 5: getJson (Medium)
// Write a helper that throws an error for an HTTP error.
//
// - Write an async function getJson(url). Fetch the url. If response.ok is false, throw new Error("HTTP error: " + response.status). Otherwise return response.json().
// - In main: use try / catch. Load API + "/posts/1" and log "Loaded post " and its id.
// - Then load API + "/posts/999999". In catch log "Error: " and the message.
//
// Expected result:
// Loaded post 1
// Error: HTTP error: 404

const API = "https://jsonplaceholder.typicode.com";

// your code
