

import mongoose from "mongoose";

mongoose
  .connect(
    "mongodb+srv://EnergyticAi:9rkiLH7D4GkhtOvN@cluster0.xoqmggx.mongodb.net/?appName=Cluster0"
  )
  .then(() => {
  // console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });
