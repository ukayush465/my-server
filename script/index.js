import express from "express";
import { PORT,my_image_url } from "../utilities/utilities.js";
import { my_image_passwords } from "../utilities/database.js";


const server = express();

server.use(express.json());

server.get("/",(req,res)=>{
    res.send("<h1>Hi!! I am Ayush Chauhan</h1>");
    
});

server.get(my_image_url,(req,res)=>{
    res.status(200).json({"passwords":my_image_passwords});
})


server.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}/`);
    
});

