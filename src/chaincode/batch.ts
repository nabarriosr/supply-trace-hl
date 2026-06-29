import fs from 'node:fs';
import path from 'node:path';

export type BatchEvent = {
  action: 'register' | 'transfer';
  actor: string;
  location: string;
  at: string;
  meta?: Record<string, string>;
};

export type Batch = {
  id: string;
  product: string;
  qty: number;
  events: BatchEvent[];
};

const STORE = path.join(process.cwd(), 'data', 'ledger.json');

function load(): Record<string, Batch> {
  if (!fs.existsSync(STORE)) return {};
  return JSON.parse(fs.readFileSync(STORE, 'utf8'));
}

function save(data: Record<string, Batch>) {
  fs.mkdirSync(path.dirname(STORE), { recursive: true });
  fs.writeFileSync(STORE, JSON.stringify(data, null, 2));
}

export function registerBatch(id: string, product: string, qty: number, actor: string, location: string) {
  const ledger = load();
  if (ledger[id]) throw new Error('batch exists');
  ledger[id] = {
    id,
    product,
    qty,
    events: [{ action: 'register', actor, location, at: new Date().toISOString() }],
  };
  save(ledger);
  return ledger[id];
}

export function transferBatch(id: string, actor: string, location: string, meta?: Record<string, string>) {
  const ledger = load();
  const batch = ledger[id];
  if (!batch) throw new Error('batch not found');
  batch.events.push({ action: 'transfer', actor, location, at: new Date().toISOString(), meta });
  save(ledger);
  return batch;
}

export function getHistory(id: string) {
  const batch = load()[id];
  if (!batch) throw new Error('batch not found');
  return batch;
}
