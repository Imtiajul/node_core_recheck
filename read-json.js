const fs = require("fs");

// synchronous
try {
    const jsonData = fs.readFileSync("./data/user.json", "utf-8");
    const data = JSON.parse(jsonData);
    console.log(data);
} catch (error) {
    console.log(error.message);
}

console.log("Asynchronous data")
// asynchronous
fs.readFile("./data/user.json", "utf-8", (error, JSONdata) => {
    if (error) {
        console.log(error.message);
    } else {
        const data = JSON.parse(JSONdata);
        console.log(data);
    }
});

console.log("data fetch completed - run immediately")
