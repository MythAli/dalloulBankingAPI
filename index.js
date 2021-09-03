const express = require('express');
const cors = require('cors');
const router = require('./routes');
require('dotenv').config();

const app = express();
const port = process.env.PORT;

app.use(cors());
app.use(express.json());
app.use('/api', router);

app.get('/', (req, res) => {
  res.json('Hello There, it worked again & again!');
});

app.listen(port, () => {
  console.log(`Server running at port http://localhost:${port}`);
});
