<script module lang="ts">
	// Aliased: the instance script imports the same type in its own scope.
	import type { Budget as BudgetRow } from '$lib/client/api';

	/** WU2/S2: hard warning shown BEFORE deleting the budget that is loaded in
	 *  the form. It names the consequence — everything the user built is lost —
	 *  instead of only confirming the row, because the deletion cannot be
	 *  undone. Voice matches the rest of the UI (voseo). */
	export const DELETE_LOADED_BUDGET_CONFIRM =
		'Si lo borrás, se te va todo lo que está cargado en el formulario: cliente, ítems y totales. Esta acción no se puede deshacer.';

	/** Confirmation text for a delete of `budget`. The hard warning is reserved
	 *  for the budget the form currently holds (WU2/S2); deleting any other row
	 *  keeps the generic confirmation that names number and client (S3). */
	export function deleteConfirmMessageFor(budget: BudgetRow, loadedId: number | null): string {
		const row = `¿Eliminar el presupuesto ${budget.number} de ${budget.clientName}?`;
		return loadedId !== null && budget.id === loadedId
			? `${row} ${DELETE_LOADED_BUDGET_CONFIRM}`
			: `${row} Esta acción no se puede deshacer.`;
	}
</script>

<script lang="ts">
	import { onMount } from 'svelte';
	import { ApiError, deleteBudget, listBudgets, type Budget } from '$lib/client/api';
	import { motionDuration } from '$lib/motion';
	import { fly } from 'svelte/transition';

	interface Props {
		/** Called with the chosen budget when the user presses Cargar. */
		onload: (budget: Budget) => void;
		/** Called after a successful delete so the parent can give feedback and,
		 *  when the row was the loaded one, reset the form. */
		ondelete?: (budget: Budget) => void;
		/** Id of the budget currently loaded in the parent form (null when the
		 *  form is not backed by a saved row). Drives the harder pre-delete
		 *  confirmation. */
		loadedId?: number | null;
	}

	let { onload, ondelete, loadedId = null }: Props = $props();

	let budgets = $state<Budget[]>([]);
	let selectedId = $state('');
	let listError = $state<string | null>(null);
	let deleting = $state(false);
	/** True while a list request is in flight; focus re-fetches are skipped
	 *  instead of queued so returning to the tab never piles up requests. */
	let refreshing = $state(false);

	const selected = $derived(budgets.find((budget) => String(budget.id) === selectedId) ?? null);

	// Short numeric date (no Intl dependency, matching the date module's stance).
	function shortDate(iso: string): string {
		const date = new Date(iso);
		if (Number.isNaN(date.getTime())) return '';
		return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
	}

	function optionLabel(budget: Budget): string {
		const date = shortDate(budget.createdAt);
		return date === '' ? `${budget.number} · ${budget.clientName}` : `${budget.number} · ${budget.clientName} · ${date}`;
	}

	async function refreshAsync(): Promise<void> {
		if (refreshing) return; // a refresh is already in flight: its result is fresh enough
		refreshing = true;
		try {
			budgets = await listBudgets();
			listError = null;
			// Keep the selection only when it still points at a real budget.
			if (!budgets.some((budget) => String(budget.id) === selectedId)) {
				selectedId = '';
			}
		} catch {
			listError = 'No se pudo cargar la lista de presupuestos guardados.';
		} finally {
			refreshing = false;
		}
	}

	/** Re-fetch the list; the page calls this after every successful save. */
	export function refresh(): void {
		void refreshAsync();
	}

	async function handleDelete(): Promise<void> {
		const budget = selected;
		if (budget === null || deleting) return;
		// Destructive action: explicit confirmation with number and client, so
		// a mis-selected row is recoverable before the data is gone. When the
		// row is the one loaded in the form the text also warns that the whole
		// form goes with it (WU2/S2).
		const confirmed = confirm(deleteConfirmMessageFor(budget, loadedId));
		if (!confirmed) return;
		deleting = true;
		try {
			await deleteBudget(budget.id);
			await refreshAsync();
			ondelete?.(budget);
		} catch (error) {
			// 404 means another session (or tab) deleted it first: say so instead
			// of the generic failure, then refresh to drop the stale option.
			listError =
				error instanceof ApiError && error.status === 404
					? 'Ese presupuesto ya no existe.'
					: 'No se pudo eliminar el presupuesto seleccionado.';
			if (error instanceof ApiError && error.status === 404) void refreshAsync();
		} finally {
			deleting = false;
		}
	}

	function handleLoad(): void {
		if (selected !== null) onload(selected);
	}

	onMount(() => {
		void refreshAsync();
		// The picker goes stale while the tab is in the background (another tab
		// or session can save/delete). Re-fetch when the window regains focus;
		// refreshAsync's in-flight guard debounces rapid focus events.
		const handleFocus = (): void => {
			void refreshAsync();
		};
		window.addEventListener('focus', handleFocus);
		return () => window.removeEventListener('focus', handleFocus);
	});
</script>

<div class="space-y-4">
	<div class="flex flex-col">
		<label class="field-label" for="saved-budgets">Presupuestos guardados</label>
		<select
			id="saved-budgets"
			bind:value={selectedId}
			class="field-input"
			aria-describedby={listError !== null ? 'saved-budgets-error' : undefined}
		>
			<option value="" disabled>Elegí un presupuesto…</option>
			{#each budgets as budget (budget.id)}
				<option value={String(budget.id)}>{optionLabel(budget)}</option>
			{/each}
		</select>
	</div>
	<!-- Reserved slot: the error never shifts the buttons below. -->
	<div class="min-h-5">
		{#if listError !== null}
			<p
				id="saved-budgets-error"
				class="text-sm text-danger"
				role="alert"
				in:fly={{ y: 4, duration: motionDuration(200) }}
			>
				{listError}
			</p>
		{/if}
	</div>
	<div class="flex gap-2">
		<button type="button" class="btn btn-primary flex-1" onclick={handleLoad} disabled={selected === null}>
			Cargar
		</button>
		<button
			type="button"
			class="btn btn-secondary flex-1"
			onclick={handleDelete}
			disabled={selected === null || deleting}
			aria-busy={deleting}
		>
			{deleting ? 'Eliminando…' : 'Eliminar'}
		</button>
	</div>
</div>
