/**
 * HTTP helpers for the budgets API routes: uniform `{ code, message }` error
 * bodies resolved through messages.ts (one code = one message) and JSON body
 * parsing.
 *
 * The domain ErrorCode union has no dedicated codes for malformed JSON, so
 * badRequestResponse shares the generic client-data fallback below
 * (documented deviation). Missing budgets report their dedicated
 * BUDGET_NOT_FOUND code (WU1 decision, Log L4).
 */

import { json } from '@sveltejs/kit';
import { messageFor } from '$lib/domain/messages';
import type { ErrorCode } from '$lib/domain/validate';

export const GENERIC_ERROR_CODE: ErrorCode = 'EXPORT_CLIENT_INVALID';

export function errorResponse(code: ErrorCode, status: number): Response {
	return json({ code, message: messageFor(code) }, { status });
}

/** 422: the body parsed as JSON but failed domain validation. */
export function invalidInputResponse(code: ErrorCode): Response {
	return errorResponse(code, 422);
}

/** 404: no budget for the requested id; dedicated code, never client-data wording.
 *  The identifier (the requested id, when the caller knows it) is interpolated
 *  so the client can tell which lookup failed (WU1 finding R3-001). */
export function notFoundResponse(identifier?: string | number): Response {
	const message =
		identifier === undefined
			? messageFor('BUDGET_NOT_FOUND')
			: `El presupuesto ${identifier} no existe o fue eliminado.`;
	return json({ code: 'BUDGET_NOT_FOUND', message }, { status: 404 });
}

/** 400: the request body is not valid JSON. */
export function badRequestResponse(): Response {
	return errorResponse(GENERIC_ERROR_CODE, 400);
}

export type JsonBodyResult = { ok: true; body: unknown } | { ok: false };

/** Parse the request body as JSON; reports failure instead of throwing so routes can answer 400. */
export async function parseJsonBody(request: Request): Promise<JsonBodyResult> {
	try {
		return { ok: true, body: await request.json() };
	} catch {
		return { ok: false };
	}
}
