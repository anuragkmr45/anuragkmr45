[Anurag Kumar](https://github.com/anuragkmr45) / Engineering notes

# Engineering notes

Five decisions about access, playback, retrieval and verification. Each note links to the implementation or design and explains what I could test.

[Network access](#secure-transmission) · [Live streaming](#darshan) · [Video monitoring](#sightline) · [Coding agents](#sobiv) · [Application security](#fixcerta)

## [Secure Transmission](https://github.com/anuragkmr45/secure-transmission)

**A finance employee needs ERP access. Which other network destinations should that grant allow?** I integrated a Zero Trust access broker with strongSwan and Linux nftables to allow only the ERP endpoint and its DNS relay. A single-use assertion binds the user, device and application to the tunnel. Operators can revoke ERP access while the VPN stays connected.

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

**What should a display show when the live broadcast drops?** I built scheduling and playback for a digital signage system on private networks. The Electron player shows approved backup media until it decodes the first LiveKit WebRTC frame. If the stream fails, it can restore that backup.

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

**How do you find the last 20 sightings of a person without scanning the whole timeline?** I separated live video from detection in this self-hosted monitoring preview. A Go relay streams through Pion WebRTC. A TypeScript scheduler sends sampled frames to Python workers and can discard stale jobs before downloading the images.

<p>
<picture>
  <source media="(max-width: 740px)" srcset="assets/sightline-mobile.png">
  <img width="100%" src="assets/sightline.png" alt="A Go relay splits an RTSP feed into live browser video through Pion WebRTC and sampled JPEG frames through FFmpeg for Python detection workers.">
</picture>
</p>

On **20,000 synthetic sightings**, I compared a SQLite index on `(global_person_id, created_at DESC)` with a forced scan. Both returned the same 20 most recent IDs for one person. The indexed query had a **97.3% lower median** on warm reads, 30.3 µs versus 1,136.7 µs.

[Dashboard walkthrough](https://github.com/anuragkmr45/sightline#product-tour) · [Query plans and benchmarks](https://github.com/anuragkmr45/sightline/blob/main/docs/benchmarks/README.md)

## [Sobiv](https://github.com/anuragkmr45/Sobiv)

**Why does a cart accept five units and reject six?** I wrote **seven standalone skills** for coding agents, from exploring a repository and tracing a failure to reviewing a patch and verifying its behavior.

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

---

[Back to my profile](https://github.com/anuragkmr45) · [Discuss an engineering problem](mailto:anurag45kmr@gmail.com)
