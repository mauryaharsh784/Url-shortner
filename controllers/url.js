const { nanoid } = require("nanoid");
const URL = require("../model/url");

async function handleGenerateNewShorURL(req, res) {
    console.log("Headers:", req.headers);
    console.log("Body:", req.body);

    if (!req.body) {
        return res.status(400).json({
            error: "Request body is missing",
        });
    }

    const { url } = req.body;

    if (!url) {
        return res.status(400).json({
            error: "URL is required",
        });
    }

    const shortID = nanoid(8);

    await URL.create({
        shortId: shortID,
        redirectURL: url,
        visitHistory: [],
    });

    return res.render("home",{
        id:shortID,
    })

    return res.json({ id: shortID,

    });
}

 async function handleGetAnalytics(req,res){
   const shortId=req.params.shortId;
   const result=await URL.findOne({shortId});
   return res.json({totalclick:result.visitHistory.length,
    analytics:result.visitHistory,
  })

 }
module.exports = {
    handleGenerateNewShorURL,
    handleGetAnalytics,
};