const express = require("express");
const app = express();
const expressProxy = require("express-http-proxy");

app.use("/captain", expressProxy("http://localhost:3001"));
app.use("/user", expressProxy("http://localhost:3002"));

app.listen(3000, () => {
    console.log("Proxy Server start at 3000");
});
