// Tipos mínimos para node:sqlite (no incluidos en @types/node 20).
// API documentada de DatabaseSync/StatementSync en Node.js 22+.
declare module "node:sqlite" {
  export interface StatementSyncRunResult {
    changes: number | bigint;
    lastInsertRowid: number | bigint;
  }

  export class StatementSync {
    get(...params: unknown[]): any;
    all(...params: unknown[]): any[];
    run(...params: unknown[]): StatementSyncRunResult;
  }

  export class DatabaseSync {
    constructor(path: string, options?: { readOnly?: boolean });
    exec(sql: string): void;
    prepare(sql: string): StatementSync;
    close(): void;
  }
}
