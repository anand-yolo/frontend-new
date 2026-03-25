process.on("message",(data)=>{
    console.log("data..............",data)
   
    (()=>{
     let sum = 10
    sum = sum +data
    process.send(sum)
   },2000)
})