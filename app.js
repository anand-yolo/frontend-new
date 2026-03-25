const express = require('express');
const { Worker } = require('worker_threads');
const {fork } = require("child_process")
require("./config")

const User = require("./module/userModels")

// console.log("User...........................",User)

const app = express();
app.use(express.json());
const router = require("./module/UserRoutes")


app.use("/user",router)

// ✅ Normal route
app.get('/fast', (req, res) => {
  res.send('This is a fast response 🚀');
});

// ✅ Heavy route using worker thread
app.get('/heavy', (req, res) => {
  const worker = new Worker('./worker.js');

  worker.postMessage(1000000000); // heavy number

  worker.on('message', (result) => {
    res.send(`Heavy result: ${result}`);
  });
//   worker.


  worker.on('error', (err) => {
    res.status(500).send('Worker error');
  });
});

app.get("/child",async(req,res)=>{
const child = fork("./chils.js")
child.send(10)
child.on("message",(data)=>{
    console.log("data from chile>>>>>>>>>>>>>>>.",data)
    res.send({data})
})
})
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found',data:null,status:404 });
});
app.listen(3000, () => {
  console.log('Server running on port 3000');
});