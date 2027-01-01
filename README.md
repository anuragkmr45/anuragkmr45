<p>
<a href="https://anuragkmr45.github.io/anuragkmr45/"><picture>
  <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/showcase/intro-phone.svg">
  <source media="(max-width: 1023px)" srcset="assets/showcase/intro-phone-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/showcase/intro.svg">
  <img width="100%" src="assets/showcase/intro-light.svg" alt="Anurag Kumar, Software Engineer at Hexmon Technology in Hyderabad, India. Private cloud, network security and post-quantum cryptography. Open my portfolio.">
</picture></a>
</p>

<p align="center">
  <a href="https://anuragkmr45.github.io/anuragkmr45/"><strong>Portfolio</strong></a> ·
  <a href="./engineering-notes.md">Notes</a> ·
  <a href="https://www.linkedin.com/in/anuragkmr45/">LinkedIn</a> ·
  <a href="mailto:anurag45kmr@gmail.com">Email</a>
</p>

I build and deploy **distributed systems for private networks** using Go and TypeScript. My video players switch to a verified backup when a WebRTC stream drops. My gateways can block access to one app while the VPN stays connected.

<p>
<a href="https://anuragkmr45.github.io/anuragkmr45/#test-playback"><picture>
  <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/showcase/highlights-phone.svg">
  <source media="(max-width: 1023px)" srcset="assets/showcase/highlights-phone-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/showcase/highlights.svg">
  <img width="100%" src="assets/showcase/highlights-light.svg" alt="Local tests. One Windows player completed 348 of 348 renewals. Policy preparation for 900 permissions took 9.116 ms at p95. The strict verifier rejected 11 of 11 invalid grants. Open the benchmarks.">
</picture></a>
</p>

<details>
<summary><strong>Eight tests and source data</strong></summary>

<p>
<a href="https://anuragkmr45.github.io/anuragkmr45/#benchmarks"><picture>
  <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/showcase/measurements-phone.svg">
  <source media="(max-width: 1023px)" srcset="assets/showcase/measurements-phone-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/showcase/measurements.svg">
  <img width="100%" src="assets/showcase/measurements-light.svg" alt="Compare encoding time, policy preparation, rejected grants, signature size, live authorization, SQLite lookup, TLS replies and recovery after restarts.">
</picture></a>
</p>

- [Live playback](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/README.md#engineering-results) · One Windows player completed **348 of 348 authorization renewals** in a 15 min 29.5 s retest. Earlier renewal failures remain unexplained.
- [VPN policy preparation](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/portfolio/measurements.json) · Signing, verifying and compiling 900 permissions into 1,800 firewall permits took **9.116 ms at p95** across 100 local runs on an Apple M4. This excludes tunnel setup and kernel installation.
- [Post-quantum signatures](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/CASE_STUDY.md#signature-migration-cost-in-bytes) · The strict verifier rejected **11 of 11 invalid grants**, including changed bindings, missing signatures, expiry and legacy inputs.
- [Signature overhead](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/portfolio/measurements.json) · Adding ML-DSA-65 alongside Ed25519 increased the serialized assertion from 1,156 to 7,700 bytes.
- [FFmpeg encoding](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/README.md#encoding-trade-offs) · On one 1080p motion clip, Medium took 2.10 s versus 6.79 s for High. High remains the default.
- [SQLite lookup](https://github.com/anuragkmr45/sightline/blob/main/docs/benchmarks/README.md#timeline-lookup) · On 20,000 synthetic records, the existing index returned the same 20 IDs as a forced scan. Median lookup time fell from 1,136.7 to 30.3 µs.
- [Mutual TLS](https://github.com/anuragkmr45/LinkPulse/blob/master/docs/measurements.md#established-round-trips) · A C++17 client and Java 21 service exchanged 64-byte requests on established TLS 1.3 connections. On loopback, 297 of 300 replies arrived in under 2 ms.
- [Restart recovery](https://github.com/anuragkmr45/LinkPulse/blob/master/docs/measurements.md#recovery-after-a-restart) · After 30 of 30 local service restarts, the client reconnected. The [median time from detection to the first verified reply](https://github.com/anuragkmr45/LinkPulse/blob/master/docs/measurements.md#reading-the-timeline) was 1,062 ms.

</details>

## Try the simulations

<p>
<a href="https://anuragkmr45.github.io/anuragkmr45/#streaming"><picture>
  <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/showcase/streaming-phone.svg">
  <source media="(max-width: 1023px)" srcset="assets/showcase/streaming-phone-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/showcase/streaming.svg">
  <img width="100%" src="assets/showcase/streaming-light.svg" alt="Drop a LiveKit WebRTC stream and watch the Electron player switch to a verified local backup.">
</picture></a>
</p>

<p>
<a href="https://anuragkmr45.github.io/anuragkmr45/#access"><picture>
  <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/showcase/access-phone.svg">
  <source media="(max-width: 1023px)" srcset="assets/showcase/access-phone-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/showcase/access.svg">
  <img width="100%" src="assets/showcase/access-light.svg" alt="Revoke access to the ERP application. The IPsec VPN stays connected while nftables blocks the application route.">
</picture></a>
</p>

<details>
<summary><strong>PQC and coding agent demos</strong></summary>

<p>
<a href="https://anuragkmr45.github.io/anuragkmr45/#signatures"><picture>
  <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/showcase/signatures-phone.svg">
  <source media="(max-width: 1023px)" srcset="assets/showcase/signatures-phone-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/showcase/signatures.svg">
  <img width="100%" src="assets/showcase/signatures-light.svg" alt="Remove either Ed25519 or ML-DSA-65 and see the verifier reject the grant.">
</picture></a>
</p>

**Post-quantum cryptography (PQC).** I tested a policy that requires both Ed25519 and ML-DSA-65 signatures on the same access grant. [Read the signature tests](./engineering-notes.md#post-quantum-signatures).

<p>
<a href="https://anuragkmr45.github.io/anuragkmr45/#agents"><picture>
  <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/showcase/agents-phone.svg">
  <source media="(max-width: 1023px)" srcset="assets/showcase/agents-phone-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/showcase/agents.svg">
  <img width="100%" src="assets/showcase/agents-light.svg" alt="Review an invoice patch against six billing cases in a coding agent design exercise.">
</picture></a>
</p>

**Agentic AI and code review.** I wrote [seven coding agent skills](https://github.com/anuragkmr45/Sobiv) for tracing bugs and verifying fixes. In this [invoice review design](https://github.com/anuragkmr45/Fixcerta/blob/master/docs/invoice-review.md), a proposed fix blocks cross-company access but also locks out two authorized roles.

</details>

<details>
<summary><strong>Architecture diagrams and notes</strong></summary>

### Private cloud design

I’m designing a self-hosted platform for sites that operate without public internet access. Each layer would keep its approved configuration during an outage and let temporary grants expire on schedule. [See the design and implementation status](./engineering-notes.md#private-cloud).

<p>
  <picture>
    <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/architecture/cloud-phone-dark.svg">
    <source media="(max-width: 1023px)" srcset="assets/architecture/cloud-phone-light.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/architecture/cloud-dark.svg">
    <img src="assets/architecture/cloud-light.svg" width="100%" alt="Proposed private cloud. A controller reconciles five site layers with Git, asks for approval before widening access and checks drift after reconnection. Timed grants expire locally.">
  </picture>
</p>

### Live video and schedule recovery

I use a PostgreSQL transactional outbox to keep schedule updates and notifications consistent. Valkey and WebSockets deliver changes. After a missed notification, the player retrieves the current schedule over HTTPS. [Explore the playback architecture](./engineering-notes.md#darshan) · [View the code](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/tree/release-02)

<p>
  <picture>
    <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/architecture/sync-phone-dark.svg">
    <source media="(max-width: 1023px)" srcset="assets/architecture/sync-phone-light.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/architecture/sync-dark.svg">
    <img src="assets/architecture/sync-light.svg" width="100%" alt="A PostgreSQL transaction records the update and outbox entry. The player can recover over HTTPS if a WebSocket notification goes missing and use a verified media backup if live video drops.">
  </picture>
</p>

### Network security and Zero Trust access

I integrated strongSwan, Linux nftables and Envoy to limit an IPsec tunnel to approved applications. The broker checks DNS and gateway evidence before granting access. [Explore the access policy](./engineering-notes.md#secure-transmission) · [View the code](https://github.com/anuragkmr45/secure-transmission)

<p>
  <picture>
    <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/architecture/access-phone-dark.svg">
    <source media="(max-width: 1023px)" srcset="assets/architecture/access-phone-light.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/architecture/access-dark.svg">
    <img src="assets/architecture/access-light.svg" width="100%" alt="The IPsec gateway permits DNS over TCP and UDP and the ERP listener on TCP 443. The file server and direct ERP origin stay outside the grant.">
  </picture>
</p>

</details>

## Tools and experience

<p>
<a href="https://anuragkmr45.github.io/anuragkmr45/#stack"><picture>
  <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/showcase/stack-phone.svg">
  <source media="(max-width: 1023px)" srcset="assets/showcase/stack-phone-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/showcase/stack.svg">
  <img width="100%" src="assets/showcase/stack-light.svg" alt="Explore my stack. TypeScript, React and Next.js for applications. Go, Fastify, Python and WebRTC for services. PostgreSQL, Valkey and MinIO for data. Linux, Docker, Envoy and IPsec for infrastructure. Prometheus, Grafana and OpenTelemetry for observability.">
</picture></a>
</p>

<p>
<a href="https://anuragkmr45.github.io/anuragkmr45/#experience"><picture>
  <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/showcase/career-phone.svg">
  <source media="(max-width: 1023px)" srcset="assets/showcase/career-phone-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="assets/showcase/career.svg">
  <img width="100%" src="assets/showcase/career-light.svg" alt="UDBHA, Mobile App Developer. CARS24, Software Developer. Hexmon Technology, Software Engineer. Open the experience timeline.">
</picture></a>
</p>

<p align="center">
  <a href="https://anuragkmr45.github.io/anuragkmr45/#experience">Experience</a> ·
  <a href="mailto:anurag45kmr@gmail.com"><strong>Discuss a project</strong></a>
</p>
