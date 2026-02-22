import "dotenv/config";
import app from "./app";
import config from "./config";


app.listen(config.port, () => {
    console.log(`Server is running on the port ${config.port}`);
})