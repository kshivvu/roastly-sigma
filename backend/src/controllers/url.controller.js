import Url from "../models/url.model.js"
import crypto from "crypto"
import { resolveSoa } from "dns";
import dotenv from "dotenv";
import generateSarcasticSlug from "../utils/sarasticSlugGenerator.js"
dotenv.config();

export const urlController = async (req, res) => {
  try {
    const { originalUrl } = req.body;
    if (!originalUrl)
      return res.status(400).json({ message: "url is required" });

    let shortCode;
    let exists = true;

    while (exists) {
      shortCode = await generateSarcasticSlug(originalUrl);

      if (!shortCode) {
        shortCode = crypto.randomBytes(3).toString("hex");
      }

      const checkUrl = await Url.findOne({ shortURI: shortCode });

      if (!checkUrl) exists = false;
    }

    const newUrl = await Url.create({
      originalURI: originalUrl,
      shortURI: shortCode,
    });

    const uri = `${process.env.BASE_URL}/${shortCode}`;

    res.status(201).json({
      shortUrl: uri,
    });
  } catch (error) {
    res.status(500).json({ message: `error: ${error.message}` });
  }
};









export  const createOwnSlug= async(req, res)=>{
    try {
        const {originalUrl , slug}=req.body;
        if(!originalUrl || !slug)return res.status(400).json({message: "orignal url or your own url is missing"});
        const uri=`http://localhost:${process.env.PORT}/${slug}`
        const checkUrl=await Url.findOne({
            shortURI:uri
        })
        if(checkUrl)return res.status(400).json({message:"this url is already present , please choose another custom url"});
        const newUrl=await Url.create({
            originalURI: originalUrl,
            shortURI:uri
        })
        if(!newUrl)return res.status(500).json({message:"issue creating another url"});
        res.status(201).json({
            shortURI:uri
        })
    } catch (error) {
        res.status(400).json({message: `error ho gya ${error.message}`})
    }
}













export const redirectToOriginalUrl=async (req, res)=>{
    try {
        const {shortCode}=req.params;
        // const shortURI=`${process.env.NEXT_PUBLIC_API_URL}/${shortCode}`;
        const uri=await Url.findOne({
            shortURI:shortCode
        })
        if(!uri)return res.status(400).json({message:"url not found"});

        uri.clicks+=1;
        await uri.save();
        res.redirect(uri.originalURI);
        // res.status(201).json(uri);

    } catch (error) {
        res.status(400).json({message:error.message});
    }
}


