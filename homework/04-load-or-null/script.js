// Task 4: loadOrNull (Medium)
// Write a function that never throws.
//
// - Write an async function load(url). It returns the data of the response. If anything goes wrong, return null: a network error or an HTTP error (response.ok is false). Use try / catch.
// - In main: go through the urls. For every url log "Loaded" when load returns data, or "Failed" when it returns null.
//
// Expected result:
// Loaded
// Failed
// Failed

const urls = [
  "https://jsonplaceholder.typicode.com/posts/1",
  "https://jsonplaceholder.typicode.com/postz",
  "https://no-such-host.invalid/posts/1",
];

// your code
