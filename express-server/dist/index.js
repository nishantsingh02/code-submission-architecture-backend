import express from "express";
import { createClient } from "redis";
const client = createClient();
client.connect();
const app = express();
app.use(express.json());
app.post("/submit", function (req, res) {
    const { problemId, userId, code, language } = req.body;
    //push this to a db prisma.submit.create()
    try {
        client.LPUSH("submission", JSON.stringify({ problemId, userId, code, language }));
        res.json({
            msg: "Submission received!"
        });
    }
    catch (error) {
        res.json({
            msg: "submission failed :(",
            error
        });
    }
});
app.get("/test", function (req, res) {
    res.json({
        msg: "hello!! server is working fine"
    });
});
app.post;
app.listen(3000);
//# sourceMappingURL=index.js.map