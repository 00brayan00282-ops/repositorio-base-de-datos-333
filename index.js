import { RecordRepository } from './src/recordRepository.js';

const OPERATION = 'query'; // Cambia esta palabra: 'insert', 'query', 'update', 'delete'
const TABLE_NAME = 'solicitudes';

async function executeCrudOperation(operation) {
  const repository = new RecordRepository(TABLE_NAME);

  switch (operation) {
    case 'insert': {
      // Inserta usando las columnas reales: servicio, fecha, estado
      const newRecord = {
        servicio: 'servicio_principal',
        fecha: new Date().toISOString(),
        estado: 'pendiente'
      };
      const insertedRecords = await repository.insertRecord(newRecord);
      console.log('Registro insertado:', insertedRecords);
      break;
    }

    case 'query': {
      const consultedRecords = await repository.getRecords('*', 100);
      console.log('Registros consultados:', consultedRecords);
      break;
    }

    case 'update': {
      const records = await repository.getRecords('*', 1);
      if (records.length === 0) {
        console.log('No hay registros para actualizar. Primero realiza una inserción.');
        break;
      }

      const updatedRecords = await repository.updateRecord(records[0].id, {
          estado: 'completado'
      });
      console.log('Registro actualizado:', updatedRecords);
      break;
    }

    case 'delete': {
      const records = await repository.getRecords('*', 1);
      if (records.length === 0) {
        console.log('No hay registros para eliminar. Primero realiza una inserción.');
        break;
      }

      const deletedRecords = await repository.deleteRecord(records[0].id);
      console.log('Registro eliminado:', deletedRecords);
      break;
    }

    default:
      throw new Error(`Operación inválida: ${operation}`);
  }
}

async function main() {
  console.log('Conectando a Supabase...');

  try {
    await executeCrudOperation(OPERATION);
  } catch (error) {
    console.error('Error en operaciones CRUD:', error.message || error);
  }
}

main();
