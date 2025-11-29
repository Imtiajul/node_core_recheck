## 10.1 Reading file fs module

- fs.readFileSync(filePath, "utf-8")
- fs.readFile(filePath, "utf-8", callbackOptionFn)  // read file asynchronously

 ```javascript
 fs.readFile("./data/diry.txt", "utf-8", (err, data) => {
    if(err) {
        console.error("Error occured: ", err.message);
    }
    else{
        console.log("File Content:");
        console.log(data);
    }
})
 ```
- readJSON data
- fs.readFileSync(jsonFilePath, "utf-8")
 ```javascript
try {
    const jsonData = fs.readFileSync("./data/user.json", "utf-8");
    const data = JSON.parse(jsonData);
    console.log(data);
} catch (error) {
    console.log(error.message);
}

// asynchronous
fs.readFile("./data/user.json", "utf-8", (error, JSONdata) => {
    if (error) {
        console.log(error.message);
    } else {
        const data = JSON.parse(JSONdata);
        console.log(data);
    }
});
```

## 10.2 Write and Append File

- fs.existsSync(filePath)
- fs.writeFileSync(filePath, content)
- fs.appendFileSync(filePath, content)
- fs.unlinkSync(filePath)           // delete file
- fs.unlink(filePath)               // asynchronously delete file


## 10.4 Intro to path module

- filename
- __dirname
- path.dirname(filepath)
- path.basename(filepath)
- path.extname(filepath)
- path.parse(filepath)      // parse file
- path.format(parsedFile)   // provide path of the parsed file



## 10.5 - 10.6 -> File Organizer CLI
Here I use these method of read, write and path module

- path.join()
- fs.existsSync()
- fs.mkdirSync() - create directory
- fs.writeFileSync(param1, param2) // param1 = path, param2 = content
- path.extname(param) // param = filename
- fs.readdirSync(sourceDir)     // read all files of the directory
- fs.stateSync(sourceFilePath)  // provide source file state


## 10.7 OS Intro
- os.platform()
- os.arch()
- os.type()
- os.release()
- os.hostname()
- os.cpus()
- os.cpus()[0].model
- os.cpus.length
- os.cpus()[0].speed

### OS Memory
- os.totalmem()
- os.freemem()
- os.uptime()

