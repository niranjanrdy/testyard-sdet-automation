import { randomUUID } from 'node:crypto';

export type TestAccount = {
    name: string;
    email: string;
    password: string;
};
/**
 * Creates a unique account for each test execution.
 * Prevents duplicate-email conflicts across CI runs.
 */
export function createTestAccount(): TestAccount {
    return {
        name: 'SDET Resgistration User',
        email: 'sdet-${randomUUID()}@example.test',
        password: 'TestYard#12345',
    };
}
