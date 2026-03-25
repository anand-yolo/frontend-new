const cluster = require('cluster');
const os = require('os');
const express = require('express');

const totalCPUs = os.cpus().length;

if (cluster.isMaster) {
  console.log(`Master process ${process.pid} is running`,totalCPUs);

  // Create workers equal to CPU cores
  for (let i = 0; i < totalCPUs; i++) {
    cluster.fork();
  }

  // Restart worker if it crashes
  cluster.on('exit', (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died. Restarting...`);
    cluster.fork();
  });

} else {
  // Worker process runs Express app
  const app = express();

  app.get('/', (req, res) => {
   setTimeout(()=>{
     res.send(`Handled by worker ${process.pid}`);
   },2000)
  });

  app.get('/fast', (req, res) => {
    res.send('Fast response 🚀');
  });

  app.listen(3000, () => {
    console.log(`Worker ${process.pid} started on port ${3000}`);
  });
}