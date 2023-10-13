# nodejs
Node.js is a runtime environment for executing JavaScript code on the server side. It allows  to use JavaScript for both client-side and server-side scripting, making it possible to build full-stack applications with a single programming language.
## use javascript as backend
 * Js: client side scripting :to provide interactivity and manipulate web page elements.
 * Run time environment that runs in server : useful for tasks like handling HTTP requests, working with databases, and other server-related operations.
 * Asynchronous Non blocking I/O model : multiple I/O operations concurrently without waiting for each operation to complete before moving on to the next one.: Instead of blocking on I/O operations, it delegates them to the background and continues executing other tasks.
 * Single thread manages multiple conection by nonblocking io model
 * one client request but need to communicate another req, or io request, it waits for callback and handle simultaneous connection
 * When a client request or an I/O operation is initiated, Node.js doesn't wait for it to complete. Instead, it registers a callback function to be executed when the operation finishes. This enables Node.js to continue processing other requests while waiting for the callbacks to be triggered.
 * Thus used for realtime chat application
 * handle numerous concurrent connections and deliver real-time updates efficiently.
 
## npm
```node
npm init
npm i express --save
npm i -g nodemon
```

#### DEV dependencies
required only while development : eg nodemon

```
npm install --save-dev nodemon
```

### Include from next file
```
object1={
    name: "Mahima",
    developer: true
}
module.exports=object1;
```
```
const object2 = require ("./second.js")
console.log("Hello world",object2)
```

#### Wrapper function
```
//module wrapper function
(function(exports,require,module,__filename,__dirname)
{//object
object1={
    name: "Mahima",
    developer: true

}
module.exports=object1;
})
```
##### Automatically happens
```
console.log(exports,require,module,__filename,__dirname)
```

