const express = require("express");
const app = express();

app.use(express.json());

// POST method
app.post("/square", (req, res) => {
    let { a, b, c } = req.body;
    let result;

    if (a == b || b == c || a == c) {
        result = "Mass Maha Rajano";
    } else {
        result = "Not a Mass Maha Rajano";
    }

    res.send(result);
});

app.listen(3000, () => {
    console.log("Server successfully running at port number 3000");
});
