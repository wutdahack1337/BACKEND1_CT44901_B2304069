import app from "./src/app.js";
import config from "./src/config/index.js";

const PORT = config.app.port;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}...`);
});
