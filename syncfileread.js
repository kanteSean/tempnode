
const { readFileSync, writeFileSync, write } = require('fs')
console.log("this is astep")
const first = readFileSync("./folder/first.txt", "utf8")
const second= readFileSync("./folder/second.txt", "utf8")

writeFileSync("./folder/second.txt", "hello there whatsapp",{flag:"a"})

console.log(first, second)

