import express from "express";
import cors from "cors";
import { PORT,my_image_url,white_list } from "../utilities/utilities.js";
import {clients} from "../utilities/client.js";


const server = express();

server.use(cors(white_list))

server.use(express.json());

server.get("/",(req,res)=>{
    res.send("<h1>Hi!! I am Ayush Chauhan</h1>");
    
});

server.get(my_image_url,(req,res)=>{
    res.status(200).json({"passwords" : clients.vandana.my_photos.passwords});
    clients.vandana.my_photos.visit++;
});


server.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}/`);  
});

