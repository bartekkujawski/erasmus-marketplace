import mongoose from 'mongoose';
import { createApp } from './app.ts';
import { config } from './config.ts';

await mongoose.connect(config.mongoUri);
console.log('Connected to MongoDB');

const app = createApp();
app.listen(config.port, () => {
  console.log(`API listening on port ${config.port}`);
});
