// const mongoose=require("mongoose")
// function mongodbConnection(){

//         mongoose.connect(process.env.MONGODB_URL).then(()=>console.log("database connected!")

// )
// }
// module.exports=mongodbConnection

// const mongoose = require("mongoose");

// let connectionPromise = null;

// async function mongodbConnection() {
//   if (mongoose.connection.readyState === 1) {
//     return;
//   }

//   if (!connectionPromise) {
//     connectionPromise = mongoose
//       .connect(process.env.MONGODB_URL)
//       .catch((error) => {
//         connectionPromise = null;
//         throw error;
//       });
//   }

//   return connectionPromise;
// }

// module.exports = mongodbConnection;


// const mongoose = require("mongoose");

// let connectionPromise = null;

// async function mongodbConnection() {
//   try {
//     if (mongoose.connection.readyState === 1) {
//       return;
//     }

//     if (!connectionPromise) {
//       connectionPromise = mongoose.connect(process.env.MONGODB_URL);
//     }

//     await connectionPromise;

//     console.log("Database connected successfully!");
//   } catch (error) {
//     connectionPromise = null;
//     console.error("MongoDB connection failed:", error.message);
//     throw error;
//   }
// }

// module.exports = mongodbConnection;


const mongoose = require("mongoose");

let connectionPromise = null;
let hasLoggedConnected = false;

async function mongodbConnection() {
  if (mongoose.connection.readyState === 1) {
    if (!hasLoggedConnected) {
      console.log("Database is already connected (cached)!");
      hasLoggedConnected = true;
    }
    return;
  }

  if (!process.env.MONGODB_URL) {
    throw new Error("MONGODB_URL is not set in environment variables");
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(process.env.MONGODB_URL, {
        serverSelectionTimeoutMS: 10000,
      })
      .then((conn) => {
        console.log("Database connected successfully!");
        hasLoggedConnected = true;
        return conn;
      })
      .catch((error) => {
        connectionPromise = null;
        hasLoggedConnected = false;
        console.error("MongoDB connection failed:", error.message);
        throw error;
      });
  }

  await connectionPromise;
}

module.exports = mongodbConnection;