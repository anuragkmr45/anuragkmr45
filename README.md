<p>
<picture>
  <source media="(max-width: 740px)" srcset="assets/anurag-kumar-mobile.png">
  <img width="100%" src="assets/anurag-kumar.png" alt="Anurag Kumar, Software Engineer at Hexmon Technology">
</picture>
</p>

I build **private cloud infrastructure and distributed systems** for teams that keep their data on site. At **Hexmon Technology** in Hyderabad, I work on backend services, network security and deployments in air-gapped environments.

I use **Go, TypeScript and Python** alongside Linux, Kubernetes (RKE2), KVM and Ceph. I also work on **post-quantum cryptography (PQC)** for access control and build tools for coding agents.

**Hiring or planning a project?** [Email me](mailto:anurag45kmr@gmail.com) or [connect on LinkedIn](https://www.linkedin.com/in/anuragkmr45/).

[Network access](#secure-transmission) · [Live streaming](#darshan) · [Video monitoring](#sightline) · [Coding agents](#sobiv) · [Application security](#fixcerta)

## [Secure Transmission](https://github.com/anuragkmr45/secure-transmission)

**A finance employee needs ERP access. What else should their VPN expose?** I integrated a Zero Trust access broker with strongSwan and Linux nftables to allow only the ERP endpoint and its DNS relay. A single-use assertion binds the user, device and application to the tunnel. Operators can revoke ERP access while the VPN stays connected.

<p>
<picture>
  <source media="(max-width: 740px)" srcset="assets/secure-transmission-mobile.png">
  <img width="100%" src="assets/secure-transmission.png" alt="An IPsec tunnel from a managed laptop reaches the VPN gateway. Its firewall permits only a designated DNS relay and the Envoy listener that connects to ERP over mTLS.">
</picture>
</p>

In 100 local trials on an Apple M4, policy preparation took **9.116 ms at p95** for 300 synthetic tunnel addresses. Each trial signed, verified and compiled **900 permissions into 1,800 directional firewall permits**, excluding kernel installation and tunnel setup.

<details>
<summary><strong>How I checked DNS, gateway identity and post-quantum signatures</strong></summary>

[HexDNS](https://github.com/anuragkmr45/HexDNS) independently reads back the published address. [HexShield](https://github.com/anuragkmr45/HexShield) tracks Envoy route acknowledgements, certificate delivery, backend mTLS and an independent HTTPS probe. The broker checks that the signed observations are fresh and refer to the same deployment.

I tested a tunnel assertion verifier that required **both Ed25519 and ML-DSA-65 signatures**. It rejected **11 invalid inputs**, including expired assertions and changed device bindings. Dual signing increased the serialized assertion from 1,156 to 7,700 bytes, a practical constraint for gateway request limits.

</details>

[Engineering case study](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/CASE_STUDY.md) · [Benchmark data](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/portfolio/measurements.json)

## [DARSHAN](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/tree/release-02)

**Keep screens playing when a live broadcast drops.** I built scheduling and playback for a digital signage system on private networks. The Electron player shows approved backup media until it decodes the first LiveKit WebRTC frame. If the stream fails, it can restore that backup.

<p>
<picture>
  <source media="(max-width: 740px)" srcset="assets/darshan-mobile.png">
  <img width="100%" src="assets/darshan.png" alt="Valkey and secure WebSockets notify the Electron player of schedule changes. It fetches FFmpeg-processed media over HTTPS and receives live WebRTC video from LiveKit.">
</picture>
</p>

In a **15 min 29.5 s retest on one Windows player**, all **348 authorization renewals** succeeded with zero timeouts and no unexpected switches to backup.

<details>
<summary><strong>How a player recovers a missed schedule update</strong></summary>

I used a PostgreSQL **transactional outbox** so the Fastify API commits the schedule and notification together. Valkey Pub/Sub routes WebSocket notifications across API instances. After a missed notification, the player can fetch the current schedule over HTTPS.

The **10 GiB LRU cache** combines duplicate downloads, checks file sizes and SHA-256 digests, and protects active media from eviction. Earlier renewal failures remain under investigation, and multi-screen capacity still needs validation.

</details>

[Real-time architecture](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/docs/architecture/enterprise-realtime-sync.md) · [Playback tests](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/README.md#engineering-results)

## [Sightline](https://github.com/anuragkmr45/sightline)

**Trace a safety alert back to the camera, time and image.** I separated live video from detection in this self-hosted monitoring preview. A Go relay streams through Pion WebRTC. A TypeScript scheduler sends sampled frames to Python workers and can discard stale jobs before downloading the images.

<p>
<picture>
  <source media="(max-width: 740px)" srcset="assets/sightline-mobile.png">
  <img width="100%" src="assets/sightline.png" alt="A Go relay splits an RTSP feed into live browser video through Pion WebRTC and sampled JPEG frames through FFmpeg for Python detection workers.">
</picture>
</p>

On **20,000 synthetic sightings**, I compared a SQLite index on `(global_person_id, created_at DESC)` with a forced scan. Both returned the same 20 most recent IDs for one person. The indexed query had a **97.3% lower median** on warm reads, 30.3 µs versus 1,136.7 µs.

[Dashboard walkthrough](https://github.com/anuragkmr45/sightline#product-tour) · [Query plans and benchmarks](https://github.com/anuragkmr45/sightline/blob/main/docs/benchmarks/README.md)

## [Sobiv](https://github.com/anuragkmr45/Sobiv)

**Find the rule behind a bug before changing code.** I wrote **seven standalone skills** for coding agents, from exploring a repository and tracing a failure to reviewing a patch and verifying its behavior.

<p>
<picture>
  <source media="(max-width: 740px)" srcset="assets/sobiv-mobile.png">
  <img width="100%" src="assets/sobiv.png" alt="In the example, addItem calls validateUnits. Five units produce a new cart. Six raise a RangeError and leave the caller’s cart unchanged.">
</picture>
</p>

The checkout example traces a rejected order from `receipt` through `addItem` and `validateUnits` to a limit in `limits.json`. Three tests cover the quantity boundary, the caller’s unchanged cart after rejection and receipt generation.

[Skill handbook](https://github.com/anuragkmr45/Sobiv/blob/main/docs/HANDBOOK.md) · [Inspect the example tests](https://github.com/anuragkmr45/Sobiv/blob/main/examples/workspace/tests/orders.test.mjs)

## [Fixcerta](https://github.com/anuragkmr45/Fixcerta)

**Would you merge a security fix that locks managers out of billing?** In this **design study**, I proposed an AI-assisted review workflow that keeps approved behavior rules outside the patch author’s workspace. An independent verifier checks the proposed change before human review.

<p>
<picture>
  <source media="(max-width: 740px)" srcset="assets/fixcerta-mobile.png">
  <img width="100%" src="assets/fixcerta.png" alt="Proposed architecture. An isolated patch author and a policy owner supply separate inputs to a protected verifier. A reviewer decides whether to merge.">
</picture>
</p>

A paper review of **six invoice-access cases** exposed two regressions. An owner-only patch would block cross-company reads, but managers would lose team access and finance staff could no longer review company-wide billing.

[Invoice review](https://github.com/anuragkmr45/Fixcerta/blob/master/docs/invoice-review.md) · [Proposed architecture](https://github.com/anuragkmr45/Fixcerta#architecture)

## More work

- **[LinkPulse](https://github.com/anuragkmr45/LinkPulse)** measures recovery between a C++17 probe and a Java 21 host over mutual TLS 1.3. The probe recovered from all 30 host restarts in a macOS loopback test.
- **[Hawkaii HRMS](https://github.com/anuragkmr45/HRMS)** combines a React application with Fastify, PostgreSQL and background workers for attendance, leave and employee administration.
- **[Kestrel](https://github.com/anuragkmr45/Kestrel)** is an engineering plan for on-premises conversational analytics, including how to recover a database query when the response is lost.

---

**Have a system to build or troubleshoot?** [Write to me](mailto:anurag45kmr@gmail.com) with the problem, where the software needs to run and which failures matter most.
