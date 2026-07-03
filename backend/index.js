import express from "express"
import connection from "./services/db.js";
import router from "./src/routes/auth.route.js";
import taskRouter from "./src/routes/task.route.js";
import dotenv from 'dotenv'
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use('/api', router);
app.use('/api/task', taskRouter);

connection();

app.get('/', (req, res) => {
    res.send("Hello World");
})

app.listen(5000, () => {
    console.log("Server is running")
})
