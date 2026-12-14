// Task 6: badJson (Medium)
// Catch the error of JSON.parse.
//
// - texts is an array of three texts. One of them is not valid JSON (the key has no quotes).
// - Write a function isValidJson(text). Use try / catch with JSON.parse. Return true when parse works and false when it throws.
// - Go through the texts and log "Valid" or "Invalid" for every text.
//
// Expected result:
// Valid
// Invalid
// Valid

const texts = ['{"name":"Aisha"}', '{name: "Aisha"}', '[1, 2, 3]'];

// your code
function isValidJson(text) {
    try {
        JSON.parse(text);
        return true;
    } catch (error) {
        return false;
    }
}

for (const text of texts) {
    if (isValidJson(text)) {
        console.log("Valid");
    } else {
        console.log("Invalid");
    }
}
