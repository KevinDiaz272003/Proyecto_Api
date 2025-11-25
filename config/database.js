const mongoose = require ("mongoose");

const conectarBD = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("conectado a MongoDB Atlas");
    } catch(error){
        console.error("Error al conectar a MongoPN:", error);
        process.exit(1);
    }
}

module.exports = conectarBD;