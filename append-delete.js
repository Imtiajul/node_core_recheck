const fs = require("fs");

if(!fs.existsSync("./output/app.log")) {
    fs.writeFileSync("./output/app.log", "Application Started");
    console.log("File Write Started");
}

const logEntry1 = `\n${new Date().toISOString()} user logged in`;
fs.appendFileSync("./output/app.log", logEntry1);

const logEntry2 = `\n${new Date().toISOString()} data fetched`;
fs.appendFileSync("./output/app.log", logEntry2);

// file delete
fs.writeFileSync("./output/test.log", "This is temp file");

if(fs.existsSync("./output/test.log")) {
    fs.unlinkSync("./output/test.log");
    console.log("test file deleted");
}