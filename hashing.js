const crypto = require('crypto');


console.log("\n MD5 Hash: ");
const md5hash = crypto.createHash("md5").update("password321").digest("hex");
const md5hash2 = crypto.createHash("md5").update("password322").digest("hex");
const md5hashWithoutDigest = crypto.createHash("md5").update("password321").digest("dec");

console.log("Input Password: password321");
console.log("MD5 Pass: ", md5hash);
console.log("MD5 Pass: ", md5hash2);
console.log("With hex Pass: ", md5hashWithoutDigest);

console.log("\n"+"-".repeat(50)+"\n");

const sha256hash = crypto.createHash("sha256").update("pass3213").digest("hex");
const sha256hash2 = crypto.createHash("sha256").update("pass3214").digest("hex");
console.log("Input Password: pass3213");
console.log("SHA256 Pass: ", sha256hash);
console.log("Input Password: pass3214");
console.log("SHA256 Pass: ", sha256hash2);

console.log(2**32/10**9);