<p align="center">
  <picture>
    <source media="(max-width: 740px)" srcset="assets/profile/cover-mobile.svg?v=f8217dd">
    <img src="assets/profile/cover.svg?v=f8217dd" width="100%" alt="Anurag Kumar, Software Engineer at Hexmon Technology in Hyderabad, India. Private cloud, network security and post-quantum cryptography.">
  </picture>
</p>

<p align="center">
  <a href="mailto:anurag45kmr@gmail.com"><strong>Email</strong></a>
  &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/anuragkmr45/"><strong>LinkedIn</strong></a>
  &nbsp;·&nbsp;
  <a href="./engineering-notes.md"><strong>Engineering notes</strong></a>
</p>

I build **distributed systems for private networks** at **Hexmon Technology** in Hyderabad. I work on both the software and its deployment, including sites that operate without public internet access.

**When a connection drops, what should keep running?** For a campus display, I want the player to switch to a verified local video. For access to a finance system, I want the gateway to enforce the original expiry even if it can’t reach the server.

## My vision for a private cloud

I’m designing a way for operators to compare what they approved in Git with what each site is running, including changes made while the site was offline.

<p>
  <picture>
    <source media="(max-width: 740px) and (prefers-color-scheme: dark)" srcset="assets/architecture/cloud-phone-dark.svg">
    <source media="(max-width: 740px)" srcset="assets/architecture/cloud-phone-light.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/architecture/cloud-dark.svg">
    <img src="assets/architecture/cloud-light.svg" width="100%" alt="Proposed private cloud. A controller reconciles five site layers with Git, asks for approval before widening access and checks drift after reconnection. Timed grants expire locally.">
  </picture>
</p>

**Where this stands.** I’ve tested the [access broker](https://github.com/anuragkmr45/secure-transmission), [DNS service](https://github.com/anuragkmr45/HexDNS) and [application gateway](https://github.com/anuragkmr45/HexShield) locally. The unified cloud is my design. I’d give each layer a small API and its own state, with a person approving any change that widens access.

[Read the design and outage scenario](./engineering-notes.md#private-cloud)

## Engineering decisions

<details>
<summary><strong>Zero Trust networking</strong> &nbsp;·&nbsp; Give Finance access to ERP without opening the office network</summary>

In my ERP test case, a managed laptop needs exactly three permissions. I tied each grant to the user, device, tunnel and application. The Linux gateway checks for the exact set of allowed flows, so even one extra permission fails the check.

<p>
  <picture>
    <source media="(max-width: 740px) and (prefers-color-scheme: dark)" srcset="assets/architecture/access-phone-dark.svg">
    <source media="(max-width: 740px)" srcset="assets/architecture/access-phone-light.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/architecture/access-dark.svg">
    <img src="assets/architecture/access-light.svg" width="100%" alt="The IPsec gateway permits DNS over TCP and UDP and the ERP listener on TCP 443. The file server and direct ERP origin stay outside the grant.">
  </picture>
</p>

I integrated **strongSwan, nftables and Envoy** with independent DNS and certificate checks. If the route is ready but the certificate has no acknowledgement, the broker withholds the grant. The local tests cover policy and control logic. End-to-end isolation still needs a live network test.

[Access path](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/ARCHITECTURE.md) · [Denial tests](https://github.com/anuragkmr45/secure-transmission/blob/main/tests/active-interop.test.mjs) · [Verification record](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/VERIFICATION.md)

</details>

<details>
<summary><strong>Distributed playback</strong> &nbsp;·&nbsp; Recover a missed schedule and a dropped live stream</summary>

I used a **PostgreSQL transactional outbox** to record notification work with the change. Valkey Pub/Sub and secure WebSockets tell the player when to check for updates. After a missed signal, the player compares versions over HTTPS and fetches the current state.

<p>
  <picture>
    <source media="(max-width: 740px) and (prefers-color-scheme: dark)" srcset="assets/architecture/sync-phone-dark.svg">
    <source media="(max-width: 740px)" srcset="assets/architecture/sync-phone-light.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/architecture/sync-dark.svg">
    <img src="assets/architecture/sync-light.svg" width="100%" alt="A PostgreSQL transaction records the update and outbox entry. The player can recover over HTTPS if a WebSocket notification goes missing and use a verified media backup if live video drops.">
  </picture>
</p>

I kept video off the notification channel. The Electron player combines duplicate downloads, verifies SHA-256 hashes and protects active files in a **10 GiB LRU cache**. It keeps the approved backup on screen until it decodes a LiveKit WebRTC frame.

[Delivery and recovery](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/docs/architecture/enterprise-realtime-sync.md) · [Cache implementation](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/darshan-player/src/main/services/cache/cache-manager.ts) · [Playback results](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/README.md#engineering-results)

</details>

<details>
<summary><strong>Post-quantum cryptography</strong> &nbsp;·&nbsp; Require two signatures on one access grant</summary>

I tested a strict verifier that requires **Ed25519 and ML-DSA-65** over the same assertion. Removing either signature or changing the device binding makes the assertion invalid.

<p>
  <picture>
    <source media="(max-width: 740px) and (prefers-color-scheme: dark)" srcset="assets/architecture/signatures-phone-dark.svg">
    <source media="(max-width: 740px)" srcset="assets/architecture/signatures-phone-light.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/architecture/signatures-dark.svg">
    <img src="assets/architecture/signatures-light.svg" width="100%" alt="The strict verifier requires both Ed25519 and ML-DSA-65 signatures on the same assertion, checks bindings and expiry, and rejects a missing signature. The envelope grows from 1,156 to 7,700 bytes.">
  </picture>
</p>

The larger envelope matters at the gateway. I’d check the entire serialized request against proxy and audit storage limits before rollout. This experiment covers signatures. The IKEv2 exchange and IPsec transport remain unchanged.

[Signature experiment](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/CASE_STUDY.md#signature-migration-cost-in-bytes) · [Raw measurements](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/portfolio/measurements.json)

</details>

<details>
<summary><strong>Coding agents</strong> &nbsp;·&nbsp; Catch a security fix that would break billing</summary>

I wrote **seven standalone skills** for coding agents to explore a repository, trace behavior, plan a change and check the result. The agent should show where a rule lives and which cases remain untested.

<p>
  <picture>
    <source media="(max-width: 740px) and (prefers-color-scheme: dark)" srcset="assets/architecture/review-phone-dark.svg">
    <source media="(max-width: 740px)" srcset="assets/architecture/review-phone-light.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/architecture/review-dark.svg">
    <img src="assets/architecture/review-light.svg" width="100%" alt="Local skills support tracing, review and verification. In the proposed workflow an independent verifier checks a patch against protected rules before a human decides.">
  </picture>
</p>

I’m designing a separate review process in which a patch author cannot change the rules used to judge the patch. In a six-case paper review, a rule that limits invoices to their owners blocked cross-company reads but also denied legitimate access to managers and finance staff. I’d return that patch.

[Skill handbook](https://github.com/anuragkmr45/Sobiv/blob/main/docs/HANDBOOK.md) · [Example tests](https://github.com/anuragkmr45/Sobiv/blob/main/examples/workspace/tests/orders.test.mjs) · [Invoice review](https://github.com/anuragkmr45/Fixcerta/blob/master/docs/invoice-review.md)

</details>

<details>
<summary><strong>Code review</strong> &nbsp;·&nbsp; Seven questions I ask before merging</summary>

I start with a failure I can reproduce. For a retry, I want to see what happens the second time the same command arrives. For a performance change, I want to see both queries return the same rows in the same order.

<p>
  <picture>
    <source media="(max-width: 740px) and (prefers-color-scheme: dark)" srcset="assets/architecture/gates-phone-dark.svg">
    <source media="(max-width: 740px)" srcset="assets/architecture/gates-phone-light.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/architecture/gates-dark.svg">
    <img src="assets/architecture/gates-light.svg" width="100%" alt="Seven review questions cover missing updates, trust boundaries, duplicate commands, live probes, equivalent query results, signature requirements and the tests still needed.">
  </picture>
</p>

This is my review checklist. Each system needs its own tests and a clear account of what remains unverified.

[Command idempotency](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/docs/architecture/enterprise-realtime-sync.md#command-idempotency) · [Query comparison](https://github.com/anuragkmr45/sightline/blob/main/docs/benchmarks/README.md#timeline-lookup)

</details>

## Measurements from my work

I measured each result locally. Follow the experiment links for test conditions and data.

| Experiment | Result and scope |
| :-- | :-- |
| [Policy preparation](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/portfolio/measurements.json) | **8.111 ms median · 9.116 ms p95** to sign, verify and compile 900 permissions into 1,800 directional permits for 300 synthetic addresses. Excludes tunnel setup and kernel installation. |
| [Invalid grants](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/CASE_STUDY.md#signature-migration-cost-in-bytes) | **11/11 rejected** under the strict policy, including changed bindings, missing signatures and expiry. |
| [Signature overhead](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/portfolio/measurements.json) | **1,156 → 7,700 bytes** for the complete serialized assertion after adding a second signature and its metadata. |
| [Live playback](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/README.md#engineering-results) | **348 renewals, zero timeouts** in a 15 min 29.5 s retest on one Windows player. No unexpected fallback. |
| [FFmpeg encoding](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/README.md#encoding-trade-offs) | **45 trials** across three clips and five options. On one 1080p motion clip, Medium took **69% less time** and produced a **28.9% smaller file** than High. High remains the default. |
| [SQLite lookup](https://github.com/anuragkmr45/sightline/blob/main/docs/benchmarks/README.md#timeline-lookup) | **30.3 µs vs 1,136.7 µs** median with the existing index versus a forced scan. Both returned the same 20 IDs from 20,000 synthetic sightings. |
| [Mutual TLS](https://github.com/anuragkmr45/LinkPulse/blob/master/docs/measurements.md#established-round-trips) | **297/300 round trips under 2 ms** from a C++ client to a Java service over established TLS 1.3 connections on loopback. |
| [Service recovery](https://github.com/anuragkmr45/LinkPulse/blob/master/docs/measurements.md#recovery-after-a-restart) | **30/30 service restarts** recovered on loopback. Median detection took 393 ms. The first verified reply took a median 1,062 ms after detection. |

## Experience

**Hexmon Technology · Software Engineer**<br>
I build backend services, access controls and real-time delivery systems. My forward deployment work includes configuring private networks, testing installations and writing recovery runbooks.

**CARS24 · Software Developer Intern**<br>
I built buying and selling workflows in React and Next.js for customers and CRM teams, and worked on dealer chat, wallet and notifications.

**UDBHA · Full-Stack Mobile App Developer**<br>
I built reusable React Native components, managed application state with Redux and integrated Firebase with in-app encryption.

## Tools and platforms

<p align="center">
  <picture>
    <source media="(max-width: 740px)" srcset="assets/profile/tools-mobile.svg">
    <img src="assets/profile/tools.svg" width="100%" alt="Applications, TypeScript, React, Next.js, React Native and Node.js. Backend, Go, Python, Fastify, PostgreSQL, Redis and WebRTC. Platform, Linux, Docker, Kubernetes, Ceph, Envoy and Argo CD. Tooling, Git, Vitest, Prometheus, Grafana and OpenTelemetry.">
  </picture>
</p>

## Work with me

If you’re building a self-hosted platform, restricting access to private applications or debugging a distributed service, [email me](mailto:anurag45kmr@gmail.com) or [connect on LinkedIn](https://www.linkedin.com/in/anuragkmr45/). I’d like to hear what has to keep working when your network goes down.
