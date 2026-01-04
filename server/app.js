let express=require('express');
require('./dbconfig/dbconfig');
const cors=require('cors');
const registerRouting = require('./router/registerRouting');
const crudRouting = require('./router/crudRouting');
let app=express();
app.use(express.json());
app.use(cors())

app.use("/",registerRouting)
app.use("/",crudRouting)
app.listen(4000,()=>{
    console.log("Server is running on port 4000");
})