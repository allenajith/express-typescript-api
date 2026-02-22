import express, { Request , Response } from "express";

const app = express(); /**core engine of the application, responsible for handling requests and responses */

import userRoutes from "./routes/user.routes";

app.use("/users", userRoutes);

/**
 * Built-in middleware
 * Parses incoming JSON requests
 */
app.use(express.json());

/**
 * Health check route
 * Used in production to verify server status
 */
app.get("/health", (req: Request, res: Response) => {
    res.status(200).json({status: "ok", message: "Server is healthy"});
});     

export default app;