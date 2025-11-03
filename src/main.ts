// Sistema de Gestión de Vehículos Inteligentes
// ============================================================

// Parte 1: Estructuras base

enum TipoCombustible {
  Gasolina = "Gasolina",
  Diesel = "Diésel",
  Electrico = "Eléctrico"
}

interface DatosVehiculo {
  marca: string;
  modelo: string;
  año: number;
  tipoCombustible: TipoCombustible;
}

abstract class Vehiculo {
  protected datos: DatosVehiculo;
  protected kilometros: number = 0;

  constructor(datos: DatosVehiculo) {
    this.datos = datos;
  }

  abstract encender(): void;
  abstract apagar(): void;

  conducir(distancia: number): void {
    this.kilometros += distancia;
    console.log(`${this.datos.marca} ${this.datos.modelo} recorrió ${distancia} km. Total: ${this.kilometros} km.`);
  }

  obtenerInfo(): string {
    return `${this.datos.marca} ${this.datos.modelo} (${this.datos.año}) - Combustible: ${this.datos.tipoCombustible}`;
  }
}

// ============================================================
// Parte 2: Herencia y especialización

class Carro extends Vehiculo {
  encender(): void {
    console.log(`El carro ${this.datos.marca} ${this.datos.modelo} ha sido encendido.`);
  }

  apagar(): void {
    console.log(`El carro ${this.datos.marca} ${this.datos.modelo} ha sido apagado.`);
  }
}

class Camion extends Vehiculo {
  encender(): void {
    console.log(`El camión ${this.datos.marca} ${this.datos.modelo} ha sido encendido.`);
  }

  apagar(): void {
    console.log(`El camión ${this.datos.marca} ${this.datos.modelo} ha sido apagado.`);
  }

  cargarPeso(peso: number): void {
    console.log(`El camión ${this.datos.marca} ${this.datos.modelo} cargó ${peso} kg.`);
  }
}

// ============================================================
// Parte 3: Simulación asíncrona de viaje

async function simularViaje(vehiculo: Vehiculo, distancia: number, tiempo: number) {
  console.log(`\nIniciando viaje con ${vehiculo.obtenerInfo()}`);
  vehiculo.encender();

  // Espera simulada (promesa con timeout)
  await new Promise<void>((resolver) => setTimeout(resolver, tiempo));

  vehiculo.conducir(distancia);
  vehiculo.apagar();

  console.log(`El viaje con ${vehiculo.obtenerInfo()} finalizó tras ${distancia} km.\n`);
}

// ============================================================
// Parte 4: Pruebas

const carro = new Carro({
  marca: "Toyota",
  modelo: "Corolla",
  año: 2022,
  tipoCombustible: TipoCombustible.Gasolina
});

const camion = new Camion({
  marca: "Volvo",
  modelo: "FH16",
  año: 2023,
  tipoCombustible: TipoCombustible.Diesel
});

async function main() {
  console.log("=== Simulación de Vehículos Inteligentes ===");

  await simularViaje(carro, 80, 2000);
  camion.cargarPeso(5000);
  await simularViaje(camion, 150, 3000);

  console.log("Todos los recorridos han terminado correctamente.");
}

main();
