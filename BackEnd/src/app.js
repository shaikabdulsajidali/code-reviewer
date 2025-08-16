const express = require('express')
const app=express() 
const cors = require('cors');

app.use(express.json())
const aiRoutes= require("./routes/ai.routes")
app.use(cors())
app.use('/ai',aiRoutes)


const port = process.env.PORT || 3000; 
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});


app.listen(3000,()=>{
    console.log('server started listening at port 3000')
})
module.exports = app;