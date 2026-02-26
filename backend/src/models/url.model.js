import mongoose, { mongo } from "mongoose";

const uriSchema = new mongoose.Schema(
  {
    originalURI: { type: String, required: true },
    shortURI: { type: String, required: true, unique: true },
    clicks: { type: Number, default: 0 },
  },
  { timestamps: true },
);


const Url=new mongoose.model("Url",uriSchema);


export default Url;