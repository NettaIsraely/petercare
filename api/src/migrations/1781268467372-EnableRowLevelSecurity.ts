import { MigrationInterface, QueryRunner } from 'typeorm';

const RLS_TABLES = [
  'users',
  'horses',
  'rides',
  'feedings',
  'tasks',
  'treatments',
  'role_requests',
  'ride_horses',
  'ride_additional_riders',
  'treatment_horses',
  'migrations',
] as const;

export class EnableRowLevelSecurity1781268467372 implements MigrationInterface {
  name = 'EnableRowLevelSecurity1781268467372';

  public async up(queryRunner: QueryRunner): Promise<void> {
    for (const table of RLS_TABLES) {
      await queryRunner.query(
        `ALTER TABLE public."${table}" ENABLE ROW LEVEL SECURITY`,
      );
    }

    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN
          REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon, authenticated;
          REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM anon, authenticated;
        END IF;
      END $$;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    for (const table of RLS_TABLES) {
      await queryRunner.query(
        `ALTER TABLE public."${table}" DISABLE ROW LEVEL SECURITY`,
      );
    }
  }
}
