const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const dotenv = require("dotenv");
const app = express();
const path = require("path");
dotenv.config(); // ✅ dotenv initialize correctly

const PORT = process.env.PORT || 8070;

app.use(cors());
app.use(bodyParser.json());

const URL = process.env.MONGODB_URL ;

app.use("/uploads",express.static(path.join(__dirname,"./uploads")));

// ✅ Removed unsupported options
mongoose.connect(URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const connection = mongoose.connection;
connection.once("open", () => {
    console.log("MongoDB Connection Success!");
});

const commiRouter =require("./routes/commis.js");
app.use("/commi",commiRouter);



app.listen(PORT, () => {
    console.log(`Server is up and running on port number: ${PORT}`);
});











