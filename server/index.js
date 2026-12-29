import app from './src/app.js';
import { initializeAdminCredentials } from './src/utils/adminCredentials.js';

const port = Number(process.env.PORT || 5000);

await initializeAdminCredentials();
app.listen(port, () => {
  console.log(`LexAI server running on port ${port}`);
});
