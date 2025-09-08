console.log("Hello world!");

let root = document.getElementById("root");

let main = document.createElement("paragraph");

root.appendChild(main);

function generateUppercase(){
    let namnGemener = document.getElementById("namnGemener").value;
    let namnVersaler = namnGemener.toUpperCase();  
    console.log(namnVersaler);
    return document.getElementById("namnGemener").value = namnVersaler;   
}

