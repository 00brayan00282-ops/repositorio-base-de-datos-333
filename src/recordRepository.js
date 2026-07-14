import { supabaseClient } from './supabaseClient.js';

export class RecordRepository {
  constructor(tableName = 'solicitudes') {
    this.tableName = tableName;
  }

  async insertRecord(recordData) {
    const { data, error } = await supabaseClient
      .from(this.tableName)
      .insert(recordData)
      .select();

    if (error) {
      throw error;
    }

    return data;
  }

  async getRecords(columns = '*', limit = 50) {
    const { data, error } = await supabaseClient
      .from(this.tableName)
      .select(columns)
      .limit(limit);

    if (error) {
      throw error;
    }

    return data;
  }

  async updateRecord(recordId, updateData) {
    if (!recordId) {
      throw new Error('recordId is required for updateRecord');
    }

    const { data, error } = await supabaseClient
      .from(this.tableName)
      .update(updateData)
      .eq('id', recordId)
      .select();

    if (error) {
      throw error;
    }

    return data;
  }

  async deleteRecord(recordId) {
    if (!recordId) {
      throw new Error('recordId is required for deleteRecord');
    }

    const { data, error } = await supabaseClient
      .from(this.tableName)
      .delete()
      .eq('id', recordId)
      .select();

    if (error) {
      throw error;
    }

    return data;
  }
}
