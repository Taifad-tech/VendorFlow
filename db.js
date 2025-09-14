const moongose = require('mongoose');
const connectDB = async () => {
    try{
        const connectInstance  = await moongose.connect(process.env.MONGOOSE_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log(connectInstance.connection.host);
    }catch(error){
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
}
module.exports = connectDB;




