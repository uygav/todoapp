import express from 'express';
import cors from "cors"
import todoRoutes from "./routes/todo.js"

const app = express();

app.use(cors()) // allows requests between 5173 and 5000
app.use(express.json())

app.use("/todos", todoRoutes) // /todos will use todoRoutes

app.listen(5000, () => {
    console.log('Server is running on port localhost:5000');
});
