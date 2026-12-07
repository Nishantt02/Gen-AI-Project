import "dotenv/config";
import app from './src/app.js'
import connectDB from './src/config/database.js'
connectDB();
import dotenv from "dotenv"
dotenv.config()
const port = process.env.PORT || 3000;
app.get('/', (req, res) => {
    res.send('Hello, World!', `  and cors allowed origins are: ${process.env.VITE_BASE_URL}`);
  });

app.listen(port, () => {
    console.log(`server is running on port ${port}`, `  and cors allowed origins are: ${process.env.VITE_BASE_URL}`);
});
