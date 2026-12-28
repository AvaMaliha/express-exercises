const express=require("express");
const app=express();
app.use(express.json());
const PORT=3000;
app.get("/calc",(req,res)=>{
    const a=Number(req.query.a);
    const b=Number(req.query.b);
    res.json({sum:a+b});
});

app.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`);

});