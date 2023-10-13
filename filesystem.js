const fs= require('fs');
fs.readFile('readme.Md','utf8',(err,data)=>{
    console.log(err,data)
})
