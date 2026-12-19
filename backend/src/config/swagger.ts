
import swaggerJsdoc from "swagger-jsdoc"

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Eventful API",
      version: "1.0.0",
      description: "API documentation for the Eventful event management platform"
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Local development server"
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Enter your JWT token"
        }
      }
    }
  },
  apis: ["./src/routes/*.ts"]
}

const swaggerSpec = swaggerJsdoc(options)

export default swaggerSpec
