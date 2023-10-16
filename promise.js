let promise=new Promise((resolve,reject)=>{
   // alert("chal hat")
    console.log("hello inside promise")
  resolve(1)
})
console.log("hello1 ")

//async
setTimeout(() => {
    console.log("hello2 ")
    
}, 1000);
console.log("helloafter3 ")
console.log(promise)