const express=require("express");
const app=express();
app.use(express.json());

const PORT=3000;
app.get("/products/:id",(req,res)=> {
    const id=Number(req.params.id);
    if(id !==1 && id !==2 && id !==3){
        return res.status(404).json({error:`Product not found`});
}
res.json({id,name:`Product ${id}`});
});

app.listen(PORT,()=>{
    console.log(`Server running at http://localhost:${PORT}`);

});