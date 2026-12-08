#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const pkgRoot = path.resolve(__dirname, '..');
const cwd = process.cwd();
const registryPath = path.join(pkgRoot, 'registry.json');
const registry = JSON.parse(fs.readFileSync(registryPath, 'utf8'));

const args = process.argv.slice(2);
const command = args[0];

function copyFileRelative(relPath, outDir) {
  const src = path.join(pkgRoot, registry.baseUrl, relPath);
  const dest = path.join(outDir, relPath);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
  console.log(`  + ${path.relative(cwd, dest)}`);
}

if (!command || command === 'help' || command === '--help') {
  console.log('Uso:');
  console.log('  npx ucam init');
  console.log('  npx ucam list');
  console.log('  npx ucam add <componente...> [--out <diretorio>]');
  process.exit(0);
}

if (command === 'init') {
  const target = path.join(cwd, 'components.json');
  if (fs.existsSync(target)) {
    console.log('components.json já existe neste diretório.');
    process.exit(0);
  }
  fs.copyFileSync(path.join(pkgRoot, 'components.json'), target);
  console.log('components.json criado com sucesso!');
  console.log('Instale as dependências base: npm i class-variance-authority clsx tailwind-merge tailwindcss');
  process.exit(0);
}

if (command === 'list') {
  console.log('Componentes disponíveis no registry:');
  for (const [name, meta] of Object.entries(registry.components)) {
    console.log(`  - ${name} (${meta.type})`);
  }
  process.exit(0);
}

if (command === 'add') {
  const outIndex = args.indexOf('--out');
  const outDir = outIndex !== -1 && args[outIndex + 1]
    ? path.resolve(cwd, args[outIndex + 1])
    : path.resolve(cwd, 'src/app/shared/ucam');

  const names = args.slice(1).filter((arg, idx) => {
    if (arg === '--out') return false;
    if (outIndex !== -1 && idx + 1 === outIndex + 1) return false;
    return true;
  });

  if (names.length === 0) {
    console.error('Erro: informe ao menos um componente. Ex: add button badge');
    process.exit(1);
  }

  console.log(`Copiando base (utils e styles) para ${path.relative(cwd, outDir)}:`);
  for (const file of [...registry.utils, ...registry.styles]) {
    copyFileRelative(file, outDir);
  }

  for (const name of names) {
    const entry = registry.components[name];
    if (!entry) {
      console.error(`Componente não encontrado no registry: ${name}`);
      process.exitCode = 1;
      continue;
    }
    console.log(`Copiando ${name}:`);
    for (const file of entry.files) {
      copyFileRelative(file, outDir);
    }
  }
  process.exit(process.exitCode || 0);
}

console.error(`Comando desconhecido: ${command}`);
process.exit(1);
