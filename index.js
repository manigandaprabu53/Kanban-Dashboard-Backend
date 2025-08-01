import express from "express";
import cors from "cors";
import "dotenv/config"
import AppRoutes from "./src/Routes/index.js"
import {createServer} from "http";
import { Server } from "socket.io";

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: "*",
        methods: ["GET", "POST", "PUT", "DELETE"]
    }
})

// Socket setup

io.on("connection", (socket)=>{
    console.log("New Client Connected", socket.id);

    socket.on("task-updated", (task)=>{
        console.log("task-updated from client: ", task);
        socket.broadcast.emit("task-updated", task)
    })

    socket.on("task-created", (task)=>{
        console.log("task-created from client: ", task)
        socket.broadcast.emit("task-created", task)
    })

    socket.on("task-deleted", (task)=>{
        console.log("task-deleted from client: ", task)
        socket.broadcast.emit("task-deleted", task)
    })

    socket.on("disconnect", ()=>{
        console.log("Client disconnected", socket.id)
    })
})

app.use(cors());
app.use(express.json());
app.use(AppRoutes)

// app.listen(process.env.PORT, ()=>console.log(`App is listening on ${process.env.PORT}`))

httpServer.listen(process.env.PORT, ()=>{
    console.log(`Server is listening on ${process.env.PORT}`)
})