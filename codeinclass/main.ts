import "dotenv/config"
import express,{type Express,type Request,type Response } from "express"

const app:Express = express()
const port = process.env.PORT || 3000

app.get("/",(req:Request,res:Response)=>{
    res.send("Hello world")
});
app.get("/:id",(req: Request,res:Response)=>{
    let id = req.params.id;
    console.log(`Your ${id}` );
    res.send(`Hello World ${id}`);
});
app.listen(port,()=>{
   console.log(`Server is running at http://localhost:${port}`);

})