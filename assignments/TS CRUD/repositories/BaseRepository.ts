import { IRepository } from "./IRepository";

type IDType = { id: string };
export class BaseRepository<T extends IDType> implements IRepository<T> {
  //T now should be User, Course, Booking etc. with an id property
  protected items: T[];

  constructor(initialData: T[]) {//array of users or courses or bookings
    this.items = initialData;
  }

  async getAll(): Promise<T[]> {
    return this.items;
  }

  async getById(id: string): Promise<T | undefined> {
    return this.items.find(item => item.id === id);
  }

  async create(item: T): Promise<T> {
    this.items.push(item);
    return item;
  }

  async update(id: string, updates: Partial<T>): Promise<T | undefined> {
    const index = this.items.findIndex(item => item.id === id);
    if (index === -1) return undefined;
    this.items[index] = { ...this.items[index], ...updates };
    return this.items[index];
  }

  async delete(id: string): Promise<boolean> {
    const index = this.items.findIndex(item => item.id === id);
    if (index === -1) return false;
    this.items.splice(index, 1);
    return true;
  }

  async findBy(filter: Partial<T>): Promise<T[]> {
    return this.items.filter(item =>
      Object.entries(filter).every(([key, value]) =>
        item[key as keyof T] === value
      )
    );
  }
}
