import express from "express"
import  {urlController,redirectToOriginalUrl,createOwnSlug} from "../controllers/url.controller.js"

const UrlRouter=express.Router();


UrlRouter.post("/shorten",urlController);
UrlRouter.get("/:shortCode",redirectToOriginalUrl)
UrlRouter.post("/custom",createOwnSlug)


export default UrlRouter;