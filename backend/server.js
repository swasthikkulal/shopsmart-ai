const express = require("express");
const cors = require("cors");
const connectToDb = require("./config/database")
const productRoute = require("./route/ProductRoute")
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json())
connectToDb()


app.use("/api/category", require("./route/CategoryRoutes"))
app.use("/api/product", require("./route/ProductRoute"))


app.listen(PORT, () => {
  console.log(`🛍️ ShopSmart Backend running on http://localhost:${PORT}`);
 
});