import swaggerJsdoc from "swagger-jsdoc";

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "LPPM Cakrawala University API",
            version: "1.0.0",
            description:
                "Dokumentasi API Backend untuk LPPM Cakrawala University (Auth, Penelitian, Publikasi, dll)",
        },
        servers: [
            {
                url: "http://localhost:5000",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
        security: [
            {
                bearerAuth: [],
            },
        ],
    },
    apis: ["./src/routes/*.ts"], // Baca semua definisi Swagger dari file route
};

const swaggerSpec = swaggerJsdoc(options);
export default swaggerSpec;
