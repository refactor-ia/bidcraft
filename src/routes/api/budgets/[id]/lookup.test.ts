import { describe, expect, it } from 'vitest';
import { GET } from './+server';

/**
 * Public contract for GET /api/budgets/[id] when the budget is missing:
 * 404 with the dedicated BUDGET_NOT_FOUND code, never the client-data
 * validation message. WU1/T2 decision (odd/tasks/wu1-del-sintoma-al-contrato.md,
 * Log L4): the lookup path must not reuse EXPORT_CLIENT_INVALID.
 */

describe('GET /api/budgets/[id] missing budget', () => {
	it('returns 404 BUDGET_NOT_FOUND for a nonexistent id', async () => {
		const response = await GET({
			// SvelteKit event narrowed to what this handler reads.
			params: { id: '9999999' }
		} as never);

		expect(response.status).toBe(404);
		const body = (await response.json()) as { code?: string; message?: string };
		expect(body.code).toBe('BUDGET_NOT_FOUND');
		expect(body.message).toBe('El presupuesto 9999999 no existe o fue eliminado.');
	});

	it('returns the same contract for a non-numeric id', async () => {
		const response = await GET({ params: { id: 'not-a-number' } } as never);

		expect(response.status).toBe(404);
		const body = (await response.json()) as { code?: string; message?: string };
		expect(body.code).toBe('BUDGET_NOT_FOUND');
		expect(body.message).toBe('El presupuesto not-a-number no existe o fue eliminado.');
	});
});
