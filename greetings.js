const args = process.argv;

// process.args[0] = node path
// process.args[1] = file path
// process.args[2] = first argument

const name = args[2] || "guest";

const time = new Date().getHours();

if(time < 12) {
    console.log("Good Morning ", name);
} else if (time < 18) {
    console.log("Good Afternoon ", name); 
} else {
    console.log("Good Evening ", name);
}

