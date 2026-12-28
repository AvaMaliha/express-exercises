const express=require("express");
const app=express();
app.use(express.json());
const PORT=3000;
app.get("/greet/:name",(req,res)=>{
    const name=req.params.name;
    res.send(`Hello,${name}`);
});
app.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`);
});