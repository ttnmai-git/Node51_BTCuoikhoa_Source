import express from "express"
import rootRouter from "./src/routers/root.router";

const app = express();
app.use(express.json())
app.use("/api", rootRouter)

const port = 3069;
app.listen(port,()=>{
    console.log(`Server is running at: http://localhost:${port}`);
})
