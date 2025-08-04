import readline from 'readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const rl = readline.createInterface({ input, output });

console.log("=== Consulta de Pokémon ===");

while (true) {
  const nombre = await rl.question("\nNombre del Pokémon (o 'salir'): ");
  if (nombre.toLowerCase() === 'salir') break;

  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`);
    if (!response.ok) throw new Error("Pokémon no encontrado");

    const data = await response.json();
    const tipos = data.types.map(t => t.type.name).join(', ');

    console.log(`\nNombre: ${data.name}`);
    console.log(`Tipo: ${tipos}`);
    console.log(`Altura: ${data.height}`);
  } catch {
    console.log(`\n❌ No se encontró "${nombre}".`);
  }
}

rl.close();
