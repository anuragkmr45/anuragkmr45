<p>
<a href="https://anuragkmr45.github.io/anuragkmr45/"><picture>
  <source media="(max-width: 740px)" srcset="assets/showcase/intro-phone.svg">
  <img width="100%" src="assets/showcase/intro.svg" alt="Anurag Kumar, Software Engineer at Hexmon Technology in Hyderabad. Private cloud design covering hardware, compute, orchestration, identity and application access. Open my portfolio.">
</picture></a>
</p>

<p align="center">
  <a href="https://anuragkmr45.github.io/anuragkmr45/"><strong>Interactive portfolio ↗</strong></a> &nbsp;·&nbsp;
  <a href="./engineering-notes.md">Engineering notes</a> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/anuragkmr45/">LinkedIn</a> &nbsp;·&nbsp;
  <a href="mailto:anurag45kmr@gmail.com">Email</a>
</p>

I build distributed systems for private networks at **Hexmon Technology**. My work spans on-site deployment, secure application access and media delivery. The [five-layer cloud](./engineering-notes.md#private-cloud) is my design for bringing those pieces together.

## Systems in action

Select an illustration to run its simulation.

<p>
<a href="https://anuragkmr45.github.io/anuragkmr45/#streaming"><picture>
  <source media="(max-width: 740px)" srcset="assets/showcase/streaming-phone.svg">
  <img width="100%" src="assets/showcase/streaming.svg" alt="DARSHAN · Drop a LiveKit WebRTC stream and watch the Electron player switch to a verified backup in its 10 GiB cache.">
</picture></a>
</p>

<p>
<a href="https://anuragkmr45.github.io/anuragkmr45/#access"><picture>
  <source media="(max-width: 740px)" srcset="assets/showcase/access-phone.svg">
  <img width="100%" src="assets/showcase/access.svg" alt="Secure Transmission · Revoke access to ERP while the IPsec VPN remains connected. Linux nftables blocks the route to Envoy.">
</picture></a>
</p>

<p>
<a href="https://anuragkmr45.github.io/anuragkmr45/#signatures"><picture>
  <source media="(max-width: 740px)" srcset="assets/showcase/signatures-phone.svg">
  <img width="100%" src="assets/showcase/signatures.svg" alt="Post-quantum signatures · Remove either Ed25519 or ML-DSA-65 and see the strict assertion verifier reject the grant.">
</picture></a>
</p>

<p>
<a href="https://anuragkmr45.github.io/anuragkmr45/#agents"><picture>
  <source media="(max-width: 740px)" srcset="assets/showcase/agents-phone.svg">
  <img width="100%" src="assets/showcase/agents.svg" alt="Coding agents · Trace a bug with Sobiv and review an invoice patch against six cases from the proposed Fixcerta workflow.">
</picture></a>
</p>

[Playback](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/tree/release-02) · [Zero Trust](https://github.com/anuragkmr45/secure-transmission) · [Signature tests](./engineering-notes.md#post-quantum-signatures) · [Agent skills](https://github.com/anuragkmr45/Sobiv) · [Invoice review](https://github.com/anuragkmr45/Fixcerta/blob/master/docs/invoice-review.md) · [Review checklist](./engineering-notes.md#code-review)

## Inside the stack

<p>
<a href="https://anuragkmr45.github.io/anuragkmr45/#stack"><picture>
  <source media="(max-width: 740px)" srcset="assets/showcase/stack-phone.svg">
  <img width="100%" src="assets/showcase/stack.svg" alt="Explore my tools by role. TypeScript, React and Next.js for apps. Go, Fastify, Python and WebRTC for services. PostgreSQL, Valkey and MinIO for data. Linux, Docker, Envoy and IPsec for infrastructure. Prometheus, Grafana and OpenTelemetry for monitoring.">
</picture></a>
</p>

## Measured locally

<p>
<a href="https://anuragkmr45.github.io/anuragkmr45/#benchmarks"><picture>
  <source media="(max-width: 740px)" srcset="assets/showcase/measurements-phone.svg">
  <img width="100%" src="assets/showcase/measurements.svg" alt="Open eight local experiments. FFmpeg took 69% less time on one clip. Policy preparation took 9.116 ms at p95. The verifier rejected 11 invalid grants. The dual assertion was 7,700 bytes. All 348 playback renewals succeeded. SQLite lookup took 30.3 microseconds with the existing index. 297 of 300 local replies arrived under two milliseconds. The probe recovered from 30 service restarts.">
</picture></a>
</p>

<details>
<summary><strong>Test conditions and original data</strong></summary>

- [FFmpeg](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/README.md#encoding-trade-offs) · On one 1080p motion clip, Medium took 2.10 s versus 6.79 s for High. High remains the default.
- [Policy preparation](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/portfolio/measurements.json) · 300 synthetic tunnel addresses, 900 permissions and 1,800 directional permits. Excludes tunnel setup and kernel installation.
- [Strict verification](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/CASE_STUDY.md#signature-migration-cost-in-bytes) · Changed bindings, missing signatures, expiry and legacy inputs all failed the strict policy.
- [Signature overhead](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/portfolio/measurements.json) · Complete serialized assertions grew from 1,156 to 7,700 bytes.
- [Live playback](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/README.md#engineering-results) · 15 min 29.5 s on one Windows player with 348 renewals and zero timeouts in the retest.
- [SQLite lookup](https://github.com/anuragkmr45/sightline/blob/main/docs/benchmarks/README.md#timeline-lookup) · The existing index and forced scan returned the same 20 IDs from 20,000 synthetic records.
- [Mutual TLS](https://github.com/anuragkmr45/LinkPulse/blob/master/docs/measurements.md#established-round-trips) · A C++17 client exchanged 64-byte requests with a Java 21 service over established TLS 1.3 connections on loopback.
- [Recovery](https://github.com/anuragkmr45/LinkPulse/blob/master/docs/measurements.md#recovery-after-a-restart) · 30 service restarts on loopback. The [median time from detection to the first verified reply](https://github.com/anuragkmr45/LinkPulse/blob/master/docs/measurements.md#reading-the-timeline) was 1,062 ms.

</details>

## Experience

<p>
<a href="https://anuragkmr45.github.io/anuragkmr45/#experience"><picture>
  <source media="(max-width: 740px)" srcset="assets/showcase/career-phone.svg">
  <img width="100%" src="assets/showcase/career.svg" alt="UDBHA, Full-Stack Mobile App Developer. CARS24, Software Developer Intern. Hexmon Technology, Software Engineer working on distributed systems and forward deployment.">
</picture></a>
</p>

[Explore my experience](https://anuragkmr45.github.io/anuragkmr45/#experience) · [Discuss a project](mailto:anurag45kmr@gmail.com)
