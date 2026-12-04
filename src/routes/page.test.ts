import { describe, expect, it } from 'vitest';
import { formAfterDelete, nextAddDialogOpen, type FormSnapshot } from './+page.svelte';

/**
 * WU2 (odd/tasks/wu2-form-after-delete.md, S2/S3): deleting the budget that is
 * loaded in the form resets the ENTIRE form to empty, including savedBudgetId
 * (the row no longer exists, so the stale id would silently update a ghost).
 * Deleting any other budget must leave the form untouched — same object, no
 * field, item or key changed.
 *
 * The page component owns this decision and reset; the exported functions are
 * the ones the delete handler calls, so these cases pin the real behavior.
 */

/** A form holding client data, two items and a loaded budget id. */
function loadedForm(): FormSnapshot {
	return {
		clientName: 'Ada Lovelace',
		clientEmail: 'ada@example.com',
		clientAddress: 'Calle Falsa 123',
		clientRut: '12345678-9',
		items: [
			{ description: 'Consultoría', quantity: 2, unitPriceCents: 15000 },
			{ description: 'Diseño', quantity: 1, unitPriceCents: 9000 }
		],
		rowKeys: [1, 2],
		savedBudgetId: 7
	};
}

describe('form after deleting the loaded budget', () => {
	it('resets every client field, item, row key and the saved budget id', () => {
		const next = formAfterDelete(loadedForm(), 7);

		expect(next.clientName).toBe('');
		expect(next.clientEmail).toBe('');
		expect(next.clientAddress).toBe('');
		expect(next.clientRut).toBe('');
		expect(next.items).toEqual([]);
		expect(next.rowKeys).toEqual([]);
		expect(next.savedBudgetId).toBeNull();
	});

	it('leaves the form untouched when a different budget is deleted', () => {
		const form = loadedForm();

		const next = formAfterDelete(form, 8);

		expect(next).toBe(form);
		expect(next.clientName).toBe('Ada Lovelace');
		expect(next.items).toHaveLength(2);
		expect(next.savedBudgetId).toBe(7);
	});

	it('leaves the form untouched when no budget is loaded', () => {
		const form: FormSnapshot = { ...loadedForm(), savedBudgetId: null };

		const next = formAfterDelete(form, 7);

		expect(next).toBe(form);
		expect(next.clientName).toBe('Ada Lovelace');
		expect(next.items).toHaveLength(2);
	});
});

/**
 * WU3 (odd/tasks/wu3-add-item-ux.md, S2/S3): the add-item form lives in a
 * dialog opened from a floating button. The dialog's open/close logic is a
 * page-owned decision: it opens from the floating button, closes on explicit
 * dismissal, closes only after a VALID submission appended an item, and stays
 * open on an invalid submission so the inline field errors stay visible.
 */
describe('add-item dialog open state', () => {
	it('opens on the floating button and closes on explicit dismissal', () => {
		expect(nextAddDialogOpen(false, 'open', false)).toBe(true);
		expect(nextAddDialogOpen(true, 'close', false)).toBe(false);
	});

	it('closes after a valid submission appended the item', () => {
		expect(nextAddDialogOpen(true, 'submit', true)).toBe(false);
	});

	it('stays open after an invalid submission so field errors remain visible', () => {
		expect(nextAddDialogOpen(true, 'submit', false)).toBe(true);
	});
});
