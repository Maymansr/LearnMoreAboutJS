
        // Global scope variables
var globalVar = "I am a global variable";
let globalLet = "I am also global , but scoped with let";
const globalConst = "I am a constant variable";
{
        //blocked scope variables
var blockedVar = "I am a blocked variable";
let blockedLet = "I am a blocked variable scoped with let";
const blockedConst = "I am a blocked constant variable";

}

function show(){
    var functionVar = "I am a function variable";
    let functionLet = "I am a function variable scoped with let";
    const functionConst = "I am a function constant variable";
}

        //outer function scope variables
console.log("globalVar: ", globalVar);
console.log("globalLet: ", globalLet);
console.log("globalConst: ", globalConst);

//blocked scope variables

//console.log("blockedVar: ", blockedVar);  
//console.log("blockedLet: ", blockedLet); thriws error

//function scope variables
console.log("functionVar: ", functionVar); //throws error
console.log("functionLet: ", functionLet); //throws error
console.log("functionConst: ", functionConst); //throws error

        
        

