#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/38a0e1235e1066bfbc80950955ef10f38899e2ef20f53edd16f56dec4a4dc9e9/contract';
import endContract from '../../snapshots/38a0e1235e1066bfbc80950955ef10f38899e2ef20f53edd16f56dec4a4dc9e9/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/ec37b57b50b07f95c763e979a3fcd22fb3dceee2b51ff5a02213a5a6f00e2f69/contract';
import startContract from '../../snapshots/ec37b57b50b07f95c763e979a3fcd22fb3dceee2b51ff5a02213a5a6f00e2f69/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'user',
        column: 'password',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
