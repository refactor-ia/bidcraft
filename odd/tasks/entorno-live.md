# Live environment: innit-test through SSH

Decision recorded for the next live: run BidCraft on `innit-test` and access it
through local SSH forwarding. This is a plan, not an executed deployment.

## Specs

- S1: “no, deja. Vamos a hacerlo directo a innit-test y levantamos el tunel ssh”.
- S2: “eso mismo. Pero ta vayamos planificando y documentando esto eh porque para el viernes nos vamos a olvidar”.
- S3: Application work happens during lives only. Documentation now does not authorize a host connection, deployment, application check or provider call outside the live.

## Tasks

- P1 [S1–S3] — planning only: record access decision, unknowns and next-live checklist; status: done; commit: not requested.
- L1 [S1, S3] — live environment reconciliation: identify actual version, process, listener, ports, data and ownership on innit-test before changes; status: pending; commit: none.
- L2 [S1, S3] — live preparation: agree the exact remote change, preserve any existing service/data, and identify recovery before deployment if needed; status: pending; commit: none.
- L3 [S1, S3] — live access verification: start the bounded SSH tunnel and verify localhost access; status: pending; commit: none.
- L4 [S1, S3] — live audio verification: agree bounded NaN calls, test microphone/transcription/playback with invented content, and record results and limits; status: pending; commit: none.

## Agreed topology

```text
Browser on Juan's computer: http://localhost:<local-port>
                   |
        SSH tunnel (local loopback only)
                   |
innit-test: HTTP app at 127.0.0.1:<remote-port>
                   |
       NaN calls from the remote backend
```

- The application runs on innit-test, not Juan's computer. SSH forwarding is the local access mechanism.
- No new public app exposure, DNS, certificate or Nginx Proxy Manager configuration is part of this plan.
- The browser treats localhost as a potentially trustworthy origin for microphone capture. SSH does not turn HTTP into HTTPS; it carries the traffic securely to the remote host.
- Microphone permission is still required. Recording support and audio playback must be checked in the actual browser; the topology alone does not prove them.
- Bind a new application listener to remote loopback where possible. Inspect the existing listener first; do not silently change a shared service. A tunnel by itself does not close an already exposed remote port.

## Access recipe — illustrative, not executed

Confirm the SSH alias and both ports before using this template on Juan's computer:

```bash
ssh -N -o ExitOnForwardFailure=yes \
  -L 127.0.0.1:3100:127.0.0.1:3100 innit-test
```

Then open `http://localhost:3100`. Port 3100 is an example based on historical records, not a verified current assignment. The local and remote ports may differ. Do not use a LAN IP in the browser and assume it gets localhost's microphone exception.

Keep the tunnel in a dedicated terminal. Stop that tunnel with Ctrl-C when finished; this does not stop the remote application. Do not print credentials or private SSH configuration on stream.

## Unknown until the live

| Question | Current evidence |
|---|---|
| Does the SSH alias resolve and connect from the presenting computer? | Not checked |
| Which version and service currently run on innit-test? | Historical records only |
| Which port and interface does the app listen on? | Not checked; 3100 is historical |
| Is Node compatible with node:sqlite on the remote host? | Current source uses Node 24; remote runtime unverified |
| Does the existing SQLite file contain anything to preserve? | Not inspected; do not assume disposable ownership |
| Is the app already exposed through another route? | Not checked; no public exposure claim |
| Are NaN credentials configured privately on the remote process? | Not inspected; never copy or display secrets |
| Can the presenting browser record and play the chosen format? | Not checked |

## Checklist for the next live

- [ ] Open this plan and the [learning roadmap](roadmap-corrida-didactica.md); state that no deployment was performed during planning.
- [ ] Reconcile remote state without exposing secrets; record version and relevant non-secret settings.
- [ ] Decide whether an existing app is sufficient or a bounded deployment is needed. Do not overwrite unrelated services, data or edits.
- [ ] For any deployment, agree scope and recovery; preserve existing data and verify the identified build rather than assuming historical success.
- [ ] Select disposable fictional budgets and confirm the database target before writing anything.
- [ ] Confirm listener isolation and port assignments; start the tunnel and open the local URL.
- [ ] Verify page access and browser microphone permission.
- [ ] Before real provider calls, delimit the audio sample and requests; Whisper/Kokoro calls may consume quota even with invented content. Do not send mail as part of this check.
- [ ] Record transcription and audio playback results separately. Surface permission, autoplay, codec or provider failures rather than calling the whole flow successful.
- [ ] Continue with [WU1](wu1-del-sintoma-al-contrato.md) if the environment is sufficient. Audio is an environment exercise, not an artificial prerequisite for WU1's HTTP error case.
- [ ] Close with evidence and limits, stop the local tunnel, and state whether the remote service remains running. If leaving it running, explicitly decide access and lifecycle; do not silently stop or replace another service.

## Log

- L1: User selected innit-test plus SSH forwarding after considering and rejecting public access and additional HTTPS/proxy setup for this scenario.
- L2: User requested written continuity for Friday. Only documentation was prepared; no SSH connection, deployment, app check, integration call or remote-state inspection was performed.
- L3: Preparation can be complete while L1–L4 execution tasks remain pending for the live. This does not claim the environment is ready or the remote service private.
