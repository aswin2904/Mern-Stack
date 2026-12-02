let express=require('express');
var userRoute=require("./Routing/userRouting")
var productRoute=require("./Routing/productRouter")
var cartRoute=require("./Routing/cartRouter")
let database=require('./Config/db');
let cors=require('cors');
var env=require("dotenv")

var port =5000;
env.config()
let server=express();
server.use(express.json());
server.use(require("cors")({
    origin: [
        "http://127.0.0.1:5173",
        "http://localhost:5173",
        process.env.FRONTEND_URL
    ].filter(Boolean),
    credentials: true
}));
database();
server.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

server.use("/auth",userRoute);
server.use("/product",productRoute);
server.use("/cart",cartRoute);

server.listen(port,()=>{
    console.log("server is a running successfully");
})
