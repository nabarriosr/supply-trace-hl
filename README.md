# Supply Trace HL

Trazabilidad de lotes en cadena de suministro usando un chaincode estilo Hyperledger Fabric. En un engagement real levantamos Fabric completo; este repo conserva la **lógica de negocio del chaincode** más un adaptador Node para integrarlo con ERPs legacy.

## Flujo

1. Productor registra lote (`registerBatch`)
2. Cada transferencia agrega un evento inmutable (`transfer`)
3. Retail consulta historial (`getHistory`)

## Stack

Node.js · TypeScript · Hyperledger Fabric chaincode pattern

## Correr (modo simulado)

```bash
npm install
npm run dev
```

El servidor expone la misma interfaz que invocaría el peer, con persistencia en JSON local para demo sin levantar toda la red Fabric.

## Industria

Cadena de suministro / agro / pharma. USP: modelo de datos pensado para auditorías (quién, cuándo, temperatura opcional) — no solo hash en blockchain.

---

Nestor Barrios
