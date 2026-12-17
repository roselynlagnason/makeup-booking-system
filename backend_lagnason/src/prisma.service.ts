import { INestApplication, Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '@prisma/client';

function createPrismaAdapter() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error('DATABASE_URL is required to initialize Prisma.');
  }

  const parsedUrl = new URL(databaseUrl);
  const database = decodeURIComponent(parsedUrl.pathname.replace(/^\//, ''));

  if (parsedUrl.protocol !== 'mysql:') {
    throw new Error(
      `Unsupported DATABASE_URL protocol "${parsedUrl.protocol}". Expected "mysql:".`,
    );
  }

  if (!database) {
    throw new Error('DATABASE_URL must include a database name.');
  }

  return new PrismaMariaDb({
    host: parsedUrl.hostname,
    port: parsedUrl.port ? Number.parseInt(parsedUrl.port, 10) : 3306,
    user: decodeURIComponent(parsedUrl.username),
    password: decodeURIComponent(parsedUrl.password),
    database,
    // Hosted databases often require SSL: put their CA certificate in DATABASE_CA.
    ssl: process.env.DATABASE_CA ? { ca: process.env.DATABASE_CA } : undefined,
  });
}

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor() {
    super({ adapter: createPrismaAdapter() });
  }

  async onModuleInit() {
    await this.$connect();
  }

  async enableShutdownHooks(app: INestApplication) {
    process.on('beforeExit', async () => {
      await app.close();
    });
  }
}
