const express= require("express");
const {connectToMongoDB}=require("./connect");
const urlRoute=require('./routes/url');
const URL=require("./model/url")
const app=express();
const PORT=8000;

connectToMongoDB("mongodb://127.0.0.1:27017/short-url")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

  //middleware:
app.use(express.json());
app.use("/url",urlRoute);

app.get("/:shortId", async (req, res) => {
    const shortId = req.params.shortId;

    const entry = await URL.findOneAndUpdate(
        {
            shortId: shortId,
        },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now(),
                },
            },
        }
    );

    if (!entry) {
        return res.status(404).send("Short URL not found");
    }

    res.redirect(entry.redirectURL);
});


app.listen(PORT,() => 
  console.log(`Server started are PORT:${PORT}`));