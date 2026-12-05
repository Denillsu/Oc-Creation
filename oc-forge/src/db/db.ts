import Dexie, { type Table } from 'dexie';
import type { OCAttributeValue } from '../types';

export interface SavedOC {
  id: string;
  name: string;
  description: string;
  avatar: string;
  avatarImage?: string;
  ageGroup: 'crianca' | 'adolescente' | 'jovem-adulto' | 'adulto' | 'idoso';
  anatomy: {
    breasts: boolean;
    penis: boolean;
    vulva: boolean;
  };
  attributes: Record<string, OCAttributeValue>;
  createdAt: number;
  updatedAt: number;
}

class OCForgeDatabase extends Dexie {
  ocs!: Table<SavedOC, string>;

  constructor() {
    super('OCForgeDB');
    this.version(1).stores({
      ocs: 'id, name, ageGroup, createdAt, updatedAt'
    });
  }
}

export const db = new OCForgeDatabase();
