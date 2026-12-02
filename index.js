let express=require('express');
var userRoute=require("./Routing/userRouting")
var productRoute=require("./Routing/productRouter")
var cartRoute=require("./Routing/cartRouter")
let database=require('./Config/db');
var env=require("dotenv")

env.config()
var port = process.env.PORT || 5000;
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
server.use("/auth",userRoute);
server.use("/product",productRoute);
server.use("/cart",cartRoute);

const startServer = async () => {
    await database();
    server.listen(port,()=>{
        console.log(`server is running successfully on port ${port}`);
    });
};

startServer().catch((error) => {
    console.error("Server startup failed", error);
    process.exit(1);
})
