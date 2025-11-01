import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger";

import authRoutes from "./routes/authRoutes";
import researchRoutes from "./routes/researchRoutes";
import publicRoutes from "./routes/publicRoutes";

import penelitianRoutes from "./routes/penelitianRoutes";
import publikasiRoutes from "./routes/publikasiRoutes";

const app = express();
app.use(cors());
app.use(express.json());

// Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/research", researchRoutes);
app.use("/api/public", publicRoutes);


app.use("/api/penelitian", penelitianRoutes);
app.use("/api/publikasi", publikasiRoutes);

export default app;
