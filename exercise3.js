const express=require("express");
const app=express();
app.use(express.json());

const PORT=3000;
app.post("/echo",(req,res)=>{
    res.status(201).json(req.body);

});

app.listen(3000,()=>{
    console.log(`Server running at http://localhost:${PORT}`);
});