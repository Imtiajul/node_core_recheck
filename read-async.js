const fs = require("fs");

console.log("FS Async Reading Started...");

fs.readFile("./data/diry.txt", "utf-8", (err, data) => {
    if(err) {
        console.error("Error occured: ", err.message);
    }
    else{
        console.log("File Content:");
        console.log(data);
    }
})

console.log("This runs immediately - non blocking");