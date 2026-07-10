import express from "express"
import connection from "./services/db.js";
import router from "./src/routes/auth.route.js";
import taskRouter from "./src/routes/task.route.js";
import statsRouter from "./src/routes/stats.route.js";
import dotenv from 'dotenv'
import cookieParser from "cookie-parser";
import cors from 'cors'
import { success } from "zod";

dotenv.config();

const app = express();


app.use(express.json());
app.use(cookieParser());

app.use(cors({
    origin: "https://lonestudy-frontend.onrender.com",
    credentials: true
}))



app.use('/api/auth', router);
app.use('/api/task', taskRouter);
app.use('/api/stats', statsRouter);

connection();

app.get('/', (req, res) => {
    res.send("Hello World");
})


app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message || "Interval Server Error"
    });
})

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
