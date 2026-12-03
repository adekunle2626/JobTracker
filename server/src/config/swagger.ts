import swaggerAutogen from "swagger-autogen";

const doc = {
  info: {
    title: "Job Tracker API",
    description: "API documentation for Job Tracker",
  },

  // to make swagger work both locally and in production
  host: process.env.RENDER_EXTERNAL_HOSTNAME || "localhost:5000",

  schemes: process.env.RENDER_EXTERNAL_HOSTNAME ? ["https"] : ["http"],

  basePath: "/api",

  tags: [
    {
      name: "Authentication",
      description: "User registration and login",
    },
    {
      name: "Applications",
      description: "Manage job applications",
    },
  ],

  securityDefinitions: {
    bearerAuth: {
      type: "apiKey",
      name: "Authorization",
      in: "header",
      description: "Enter: Bearer <your JWT token>",
    },
  },

  definitions: {
    UserApplicationUpdate: {
      location: "Lagos",
      jobType: "Full-time",
      company: "Google",
      position: "Backend Developer",
      description: "Backend development role",
    },

    AdminApplicationUpdate: {
      status: "applied",
    },
  },
};

const outputFile = "./swagger-output.json";

const endpointsFiles = [
  "./src/routes/authRoutes.ts",
  "./src/routes/applicationRoutes.ts",
  "./src/routes/dashboardRoutes.ts",
];

swaggerAutogen()(outputFile, endpointsFiles, doc);
