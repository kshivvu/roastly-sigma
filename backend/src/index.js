import app from "./app.js";
import dotenv from "dotenv";
dotenv.config();
import connectDb from "./config/db.js"


const port=process.env.PORT||8000;


connectDb();

app.listen(port, ()=>console.log(`server up baby on ${port}`));

