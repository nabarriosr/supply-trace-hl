import express from 'express';
import { getHistory, registerBatch, transferBatch } from './chaincode/batch.js';

const app = express();
app.use(express.json());

app.post('/batches', (req, res) => {
  try {
    const b = registerBatch(req.body.id, req.body.product, req.body.qty, req.body.actor, req.body.location);
    res.status(201).json(b);
  } catch (e) {
    res.status(400).json({ error: (e as Error).message });
  }
});

app.post('/batches/:id/transfer', (req, res) => {
  try {
    const b = transferBatch(req.params.id, req.body.actor, req.body.location, req.body.meta);
    res.json(b);
  } catch (e) {
    res.status(400).json({ error: (e as Error).message });
  }
});

app.get('/batches/:id', (req, res) => {
  try {
    res.json(getHistory(req.params.id));
  } catch (e) {
    res.status(404).json({ error: (e as Error).message });
  }
});

app.listen(4100, () => console.log('supply-trace-hl :4100'));
