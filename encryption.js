const crypto = require("crypto");

const algorithm = "aes-256-cbc";

const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

const encrypt = (text) => {
    const cipher = crypto.createCipheriv(algorithm, key, iv);
    let encrypted = cipher.update(text, "utf-8", "hex");
    encrypted += cipher.final("hex");

    return {
        iv: iv.toString("hex"),
        encryptedData: encrypted,
    };
}

const decrypt = (encryptedData, ivHex) => {
    const decipher = crypto.createDecipheriv(algorithm, key, Buffer.from(ivHex, "hex"));
    let decrypted = decipher.update(encryptedData, "hex", "utf-8");
    decrypted += decipher.final("utf-8");
    return decrypted;
}

console.log("Encrypted Data : ");
const sensitive = "My credit card: 4242 4242 4242 3443";
console.log("Orginal Data: ", sensitive);
const encrypted = encrypt(sensitive);
console.log("Encrypted Data: ", encrypted);

console.log("Decryped Data: ");
const decrypted = decrypt(encrypted.encryptedData, encrypted.iv);
console.log("Decrypted Data: ", decrypted);
console.log("Match: ", sensitive === decrypted);    
