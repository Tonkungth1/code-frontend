import "dotenv/config";
import express, {} from "express";
const app = express();
const port = process.env.PORT || 3000;
app.get("/", (req, res) => {
    res.send("Hello world");
});
app.get("/:id", (req, res) => {
    let id = req.params.id;
    console.log(`Your ${id}`);
    res.send(`Hello World ${id}`);
});
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
//# sourceMappingURL=main.js.map