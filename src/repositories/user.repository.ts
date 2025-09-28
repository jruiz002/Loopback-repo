import {DefaultCrudRepository} from '@loopback/repository';
import {User, UserRelations} from '../models/user.model';
import {inject} from '@loopback/core';
import { DbDataSource } from '../datasources/db.datasources';

export class UserRepository extends DefaultCrudRepository<
  User,
  typeof User.prototype.id,
  UserRelations
> {
  constructor(
    @inject('datasources.db') dataSource: DbDataSource,
  ) {
    super(User, dataSource);
  }
}