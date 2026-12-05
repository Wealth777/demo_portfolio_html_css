require('dotenv').config();
const app = require('./app');
const connectDatabase = require('./config/database');
const PORT = process.env.PORT || 5000;
async function start(){
  try {
    await connectDatabase();
    app.listen(PORT,()=>console.log(`Portfolio API listening on port ${PORT}`));
  } catch(error) {
    console.error('API startup failed:',error.message);
    process.exit(1);
  }
}
start();