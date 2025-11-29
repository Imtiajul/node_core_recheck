const fs = require("fs");
const path = require("path");

const sourceDir = path.join(__dirname, "output", "messy-files");
const organizedDir = path.join(__dirname, "output", "organized-files");
// console.log(sourceDir);

const categories = {
  images: [".jpg", ".jpeg", ".png", ".gif", ".bmp", ".svg"],
  documents: [".pdf", ".doc", ".docx", ".txt", ".rtf"],
  videos: [".mp4", ".avi", ".mkv", ".mov", ".wmv"],
  audio: [".mp3", ".wav", ".flac", ".aac", ".ogg"],
  code: [".js", ".py", ".java", ".cpp", ".html", ".css"],
  archives: [".zip", ".rar", ".tar", ".gz", ".7z"],
  spreadsheets: [".xls", ".xlsx", ".csv"],
  others: [],
};

const testFiles = [
    "vacation.jpg",
    "report.pdf",
    "presentation.pptx",
    "music.mp3",
    "video.mp4",
    "script.js",
    "data.csv",
    "archive.zip",
    "photo.png",
    "notes.txt",
    "file.ts",
    "app.py",
    "movie.avi",
    "song.wav",
    "backup.tar.gz",
    "golomolu.xyz",
    "nodejs.zip",
    "project.docx",
    "design.bmp",
];

function initializeDirectories() {
    if(!fs.existsSync(sourceDir)) {
        fs.mkdirSync(sourceDir, { recursive: true});

        testFiles.forEach(file => {
            fs.writeFileSync(path.join(sourceDir, file), `Content of ${file}`);
        });
    }

    console.log("Messy dir files created");
    
    if(!fs.existsSync(organizedDir)) {
        fs.mkdirSync(organizedDir, { recursive: true });
    }
    
    Object.keys(categories).forEach(category => {
        const categoryPath = path.join(organizedDir, category);
        if(!fs.existsSync(categoryPath)) {
            fs.mkdirSync(categoryPath);
        }
    });
}


function getCategory(fileName) {
    const ext = path.extname(fileName).toLowerCase(); // ".pdf", ".jpg"
    for(const [category, extensions] of Object.entries(categories)) {
        if(extensions.includes(ext)) {
            return category;
        }
    }
    return "others";
}
// initializeDirectories();
// console.log(fs.readdirSync(sourceDir));
// const files = fs.readdirSync(sourceDir);
// const stat = fs.statSync( path.join(sourceDir, files[3]) );
// console.log(files)

function organizeFiles() {
    console.log("File Organizer\n");
    console.log("Source: ", sourceDir);
    console.log("Destination: ", organizedDir);
    console.log("\n" + "-".repeat(50) + "\n");  

    const files = fs.readdirSync(sourceDir);

    if(files.length === 0) {
        console.log("No files to work on!!");
        return;
    }

    console.log(`Found ${files.length} files to work on`);

    const states = {
       total: 0,
       byCategory: {},
    }

    files.forEach(file => {
        const sourcePath = path.join(sourceDir, file);
        const stat = fs.statSync(sourcePath);

        if(stat.isDirectory()){
            return;
        }

        const category = getCategory(file);
        const desDir = path.join(organizedDir, category);
        const destPath = path.join(desDir, file);

        fs.copyFileSync(sourcePath, destPath)

        states.total++;
        states.byCategory[category] = (states.byCategory[category] || 0) + 1;

        console.log(`${file}`);
        console.log(`${category}`);
        console.log(`${stat.size}`);
    });
}

function showHelp() {
    console.log(`
        File Organizer - Usage:
        Commands:
        init - create files
        organize - organize files into categories

        Example:
        node file-organizer init
        node file-organizer organize
    `);
}

const command = process.argv[2];

switch(command) {
    case "init":
        initializeDirectories();
        break;
    case "organize":
        
        organizeFiles();
        break;
    default:
        showHelp();
}
