import {Entity, model, property} from '@loopback/repository';

@model({settings: {strict: true}})
export class User extends Entity {
  @property({type: 'string', id: true, generated: true})
  id?: string;

  @property({type: 'string', required: true, jsonSchema: {format: 'email'}})
  email: string;

  @property({type: 'string', required: true})
  passwordHashed: string;

  @property({type: 'string'})
  name?: string;

  @property({type: 'date', defaultFn: 'now'})
  createdAt?: string;

  @property({type: 'date', defaultFn: 'now'})
  updatedAt?: string;

  constructor(data?: Partial<User>) {
    super(data);
  }
}

export interface UserRelations {}

export type UserWithRelations = User & UserRelations;