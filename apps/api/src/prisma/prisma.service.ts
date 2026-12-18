import { Injectable, OnModuleDestroy } from "@nestjs/common";
import { db } from "./db.js";

@Injectable()
export class PrismaService implements OnModuleDestroy {
  readonly orm = db.orm;
  readonly sql = db.sql;
  readonly db = db;

  async onModuleDestroy() {
    await db.close();
  }
}
