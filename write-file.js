const fs = require("fs");

console.log("Start Writing");

try {
    fs.writeFileSync("./output/write-file.txt", "This is nodejs\nFile writing");
    console.log("File writing sync");
} catch (error) {
    console.error("File writend error occured", error.message);
}
console.log("Finished writen - sync");

const content2 = "File Writen Aync";

fs.writeFile("./output/write-file-aync.txt", content2, (error) => {
    if(error) {
        console.error(error.message);
    } else {
        console.log("file writen asynchronasly finished");
    }
})

