import { describe, expect, it } from 'vitest';
import type { Budget } from '$lib/client/api';
import {
	deleteConfirmMessageFor,
	deleteNoticeFor,
	DELETE_LOADED_BUDGET_CONFIRM
} from './BudgetPicker.svelte';

/**
 * WU2 (odd/tasks/wu2-form-after-delete.md, S1/S2/S3): before deleting the
 * budget loaded in the form the user gets a hard confirmation that names the
 * consequence — the form contents are lost. Deleting any other budget keeps the
 * existing generic confirmation (number + client + irreversibility).
 */

const loaded: Budget = {
	id: 7,
	number: 'PRES-000007',
	clientName: 'Ada Lovelace',
	email: 'ada@example.com',
	address: 'Calle Falsa 123',
	rut: '12345678-9',
	items: [{ description: 'Consultoría', quantity: 2, unitPriceCents: 15000 }],
	createdAt: '2026-11-06T12:00:00.000Z',
	updatedAt: '2026-11-06T12:00:00.000Z'
};

describe('delete confirmation for the loaded budget', () => {
	it('warns that the form contents are lost, before deleting', () => {
		const message = deleteConfirmMessageFor(loaded, loaded.id);

		expect(message).toBe(
			`¿Eliminar el presupuesto PRES-000007 de Ada Lovelace? ${DELETE_LOADED_BUDGET_CONFIRM}`
		);
		expect(message).toContain('formulario');
		expect(message).toContain('PRES-000007');
		expect(message).toContain('Si lo borrás');
		expect(message).toContain('no se puede deshacer');
	});

	it('keeps the generic confirmation for any other budget', () => {
		const other: Budget = { ...loaded, id: 8, number: 'PRES-000008' };

		const message = deleteConfirmMessageFor(other, loaded.id);

		expect(message).toBe(
			'¿Eliminar el presupuesto PRES-000008 de Ada Lovelace? Esta acción no se puede deshacer.'
		);
		expect(message).not.toContain('Si lo borrás');
	});

	it('keeps the generic confirmation when no budget is loaded', () => {
		const message = deleteConfirmMessageFor(loaded, null);

		expect(message).toBe(
			'¿Eliminar el presupuesto PRES-000007 de Ada Lovelace? Esta acción no se puede deshacer.'
		);
		expect(message).not.toContain('Si lo borrás');
	});
});

/**
 * WU2/S6 (L4, maintainer option 1): a confirmed deletion is announced in the
 * picker naming the budget that no longer exists. A list that only refreshes
 * silently reads as if the row never existed.
 */
describe('post-delete notice', () => {
	it('names the deleted budget once the deletion is confirmed', () => {
		const notice = deleteNoticeFor(loaded);

		expect(notice).toBe('Presupuesto PRES-000007 eliminado.');
		expect(notice).toContain('PRES-000007');
	});

	it('shows no notice when the confirmation is cancelled', () => {
		// A cancelled confirmation deletes nothing, so there is nothing to
		// announce.
		expect(deleteNoticeFor(null)).toBeNull();
	});
});
