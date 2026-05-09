const { error } = require("console");
const {writeFile, readFile}= require("fs");


readFile("./folder/first.txt", "utf8", (error, result)=>{
    if (error){
        console.log("there is erroer")
return;
    }
    const readmaterial= result;
    console.log(readmaterial)

    writeFile("./folder/third.txt", "This the third file", (error, result)=>{
        if (error){
            console.log(error)
            return;
        }
        else{
            console.log(result)
        }
    }) 

})