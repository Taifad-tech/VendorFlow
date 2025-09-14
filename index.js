const http = require("http")
const connectDB = require('./db');
const app = require('./app');
const dotenv = require('dotenv');
const { initSocket } = require("./src/socket/socket");
dotenv.config({ path: '.env' });


const server = http.createServer(app);
// initSocket(server)

connectDB().then(() => {
  server.listen(process.env.PORT || 3001, '0.0.0.0', () => {
    console.log(`Server is running at: http://0.0.0.0:${process.env.PORT || 3001}`);
});
}).catch((err) => {
    log("MongDB Connection Failed !!!", err);
    process.exit(1);
})