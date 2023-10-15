const fs= require('fs');
//async
//non  blokcing i/0 thatswhy runs at last as ti takes moer time
fs.readFile('test.txt','utf8',(err,data)=>{
    console.log(err,data)
})
console.log("YO line suuru ma print hucnha ani callback pachi huncha due to time:  sabei run bayesi run hucnha")
//sync

const a=fs.readFileSync("test.txt") //nodejs intetntionally blocks
console.log(a.toString())
console.log("yo chai last mei print hucnha")


fs.writeFile("test.txt","mahima is good girl",()=>{

    console.log("Yo callback write garisakesi run huncha: written to file")
})


fs.writeFileSync("test.txt","mahima is good girl",()=>{
    
    console.log("Yo sync ho: intentianally process block hunchaa")
})