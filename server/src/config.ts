export const config = {
  port: Number(process.env.PORT ?? 3000),
  mongoUri: process.env.MONGO_URI ?? 'mongodb://localhost:27017/erasmus-marketplace',
  jwtSecret: process.env.JWT_SECRET ?? 'dev-secret',
  uploadDir: process.env.UPLOAD_DIR ?? 'uploads',
};
