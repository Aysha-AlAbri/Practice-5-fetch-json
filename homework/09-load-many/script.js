// Task 9: loadMany (Hard)
// Load many addresses at the same time. One failure must not stop the others.
//
// - urls is an array of three addresses. One of them gives a 404. getJson(url) is ready.
// - Write an async function loadOrNull(url). It returns the data, or null when anything goes wrong. Use try / catch.
// - Use urls.map and Promise.all to load all three at the same time.
// - Log "Loaded " and the number of results that are not null, " of " and the total number.
//
// Expected result:
// Loaded 2 of 3

const API = "https://jsonplaceholder.typicode.com";

async function getJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("HTTP error: " + response.status);
  }

  return response.json();
}

const urls = [API + "/posts/1", API + "/posts/999999", API + "/posts/2"];

// your code
