// Escribe el SQL que crea (o actualiza) al administrador local del pulso.
// En producción, quien registra sistemas y emite llaves es un administrador del Observatorio, con usuario en la base de la
// plataforma. Aquí ese papel lo cumple un usuario local cuya contraseña se genera al primer arranque y vive solo en el
// volumen del pulso. El hash es bcrypt, como en producción (api/scripts/plataforma_usuario.py).
import fs from "node:fs";
import { createRequire } from "node:module";
const bcrypt = createRequire(import.meta.url)("./api/node_modules/bcryptjs");

const [, , archivoClave, usuario = "observatorio-local"] = process.argv;
const hash = bcrypt.hashSync(fs.readFileSync(archivoClave, "utf8").trim(), 12);
const ahora = new Date().toISOString().replace("T", " ").replace("Z", "000");
process.stdout.write(`CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL,
  hashed_password TEXT NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 1,
  is_admin INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);
INSERT INTO users (username, email, hashed_password, is_active, is_admin, created_at)
VALUES ('${usuario}', 'pulso-local@localhost', '${hash}', 1, 1, '${ahora}')
ON CONFLICT(username) DO UPDATE SET hashed_password = excluded.hashed_password, is_admin = 1, is_active = 1;
`);
