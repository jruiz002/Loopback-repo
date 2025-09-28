import {juggler} from '@loopback/repository';
import {lifeCycleObserver, LifeCycleObserver} from '@loopback/core';

const config = {
  name: 'db',
  connector: 'memory',
};

@lifeCycleObserver('datasource')
export class DbDataSource extends juggler.DataSource implements LifeCycleObserver {
  static dataSourceName = 'db';
  constructor() {
    super(config);
  }
}