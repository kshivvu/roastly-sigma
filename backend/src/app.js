import express from "express"
import UrlRouter from "./routes/uri.route.js"
import cors from "cors"




const app=express();
app.use(cors({
    origin: "*", // temporary for production test
  }));
app.use(express.json());



app.use("/api",UrlRouter)

app.use("/",UrlRouter)




export default app;