

import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import propertyRoutes from './routes/propertyRoutes.js';
import fs from 'fs';


const app = express();
const PORT = 3001;
const DATA_FILE = './properties.json';

// Garante que o arquivo de banco existe
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, '[]');
}

app.use(cors());
app.use(bodyParser.json());

app.use('/properties', propertyRoutes);

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
