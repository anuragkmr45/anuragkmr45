[Anurag Kumar](https://github.com/anuragkmr45) / Engineering notes

# What happens when the connection drops?

A site loses its controller. A laptop keeps its VPN tunnel after an employee loses access. A display misses an update. Each failure asks a different question about which state is still safe to use.

[Private cloud](#private-cloud) · [VPN access](#secure-transmission) · [Playback](#darshan) · [Signatures](#post-quantum-signatures) · [Coding agents](#sobiv) · [Review](#code-review) · [Benchmarks](#measurement-notes)

**Reading the drawings.** Design marks a proposal. Local tests cover specific components in a development environment. Partial means working tools support one part of a larger proposal. The checklist describes how I review a change.

## Private cloud

**My design goal is a site an operator can understand after an outage.** Today the access broker, DNS service and application gateway each know a different part of the answer. A change can look complete in one service while another is still waiting for a certificate or serving an earlier configuration.

<p>
  <picture>
    <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/architecture/cloud-phone-dark.svg">
    <source media="(max-width: 1023px)" srcset="assets/architecture/cloud-phone-light.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/architecture/cloud-dark.svg">
    <img src="assets/architecture/cloud-light.svg" width="100%" alt="Proposed private cloud. A controller reconciles five site layers with Git, asks for approval before widening access and checks drift after reconnection. Timed grants expire locally.">
  </picture>
</p>

I’d store the approved configuration in Git. Each layer would expose two small operations, one to report what it observes and another to apply an approved change. An operator could review the difference and approve anything that widens access. Each layer would own its data, so replacing a storage provider wouldn’t require a rewrite of the identity service.

**An outage I’d test.** Disconnect the controller just before an application grant expires. The site should retain its last approved configuration and expire the grant on schedule. After reconnection, I’d compare observed state with the approved revision before applying any changes. A reconnect must never renew an old permission.

**What exists.** I’ve worked on the [VPN broker](https://github.com/anuragkmr45/secure-transmission), [HexDNS](https://github.com/anuragkmr45/HexDNS) and [HexShield](https://github.com/anuragkmr45/HexShield) locally. HexPulse, HexStorage and HexFlow are at the specification or scaffolding stage. The integrated controller, bare-metal layout, KVM, Proxmox, RKE2 and Ceph in the drawing describe my target environment.

[Existing component boundaries](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/ARCHITECTURE.md) · [What the local checks cover](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/VERIFICATION.md)

## Secure Transmission

**A finance employee needs ERP. Why would their laptop also need a route to the file server?** I built the integration between an access broker, strongSwan, the Linux firewall and two independent services that report what is running.

<p>
  <picture>
    <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/architecture/access-phone-dark.svg">
    <source media="(max-width: 1023px)" srcset="assets/architecture/access-phone-light.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/architecture/access-dark.svg">
    <img src="assets/architecture/access-light.svg" width="100%" alt="The IPsec gateway permits DNS over TCP and UDP and the ERP listener on TCP 443. The file server and direct ERP origin stay outside the grant.">
  </picture>
</p>

- **Name resolution.** HexDNS reads the published record back independently. The name should resolve to the gateway. The application origin stays behind a separate firewall.
- **Application identity.** HexShield checks the Envoy route acknowledgement through xDS and certificate delivery through SDS separately. The backend identity must match over mutual TLS. An independent HTTPS probe checks the serving path.
- **Enforcement.** The broker binds the user, enrolled device, application and intended tunnel to a single-use assertion. The gateway checks for exactly three permissions in the ERP case, TCP and UDP to the resolver on port 53 and TCP to the listener on port 443. An extra permission fails the check.

**What a repeated poll can’t do.** An observation that was already two seconds old when received has 118 seconds left under a 120-second freshness policy. Reading it again must leave the original deadline intact. If the observation expires, access must be withdrawn.

**What a rekey can’t do.** A replacement IPsec `CHILD_SA` can come up before the old one goes down. I used strongSwan VICI events to track the replacement separately from the grant lifetime. A delayed event for the old association should neither close a valid replacement nor extend the grant. After restart, the gateway rechecks the associations it owns.

A site test still needs to correlate Linux XFRM state, the exact firewall acknowledgement, the DNS answer and a verified ERP response. I’d also test direct access to the origin separately. A successful request through Envoy tells me nothing about whether someone can bypass it.

[Case study](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/CASE_STUDY.md) · [Lifecycle tests](https://github.com/anuragkmr45/secure-transmission/blob/main/platform/vpn/gateway-agent/test/strongswan-adapter.test.mjs) · [Expiry and denial tests](https://github.com/anuragkmr45/secure-transmission/blob/main/tests/active-interop.test.mjs)

## DARSHAN

**A schedule was saved just before a player disconnected. What should it show when it comes back?** I treat notifications as a reminder to check the current schedule. PostgreSQL holds the durable record.

<p>
  <picture>
    <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/architecture/sync-phone-dark.svg">
    <source media="(max-width: 1023px)" srcset="assets/architecture/sync-phone-light.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/architecture/sync-dark.svg">
    <img src="assets/architecture/sync-light.svg" width="100%" alt="A PostgreSQL transaction records the update and outbox entry. The player can recover over HTTPS if a WebSocket notification goes missing and use a verified media backup if live video drops.">
  </picture>
</p>

**Control traffic.** The Fastify API commits the state change and the outbox entry together. A dispatcher claims pending rows and can reclaim an abandoned dispatch after its lease expires. Valkey routes small notifications across API instances. They carry no video. A player that reconnects compares versions over HTTPS and fetches what changed. A repeated command should have one effect for the same command ID and delivery token.

**Video traffic.** FFmpeg prepares a playback copy in MinIO. The Electron player combines duplicate requests, checks byte count and SHA-256, and evicts the least recently used eligible files first. It keeps active and pinned media. For a broadcast, the switch from standby to LiveKit happens on the first decoded frame. A successful connection by itself is too early.

**Where continuity ends.** The site can operate without public internet. Losing contact with its own authenticated backend is different. In secure production mode the player locks playback and purges the cache 120 seconds after the last authenticated response.

The Windows retest recorded 1,834 healthy samples and 348 successful renewals over 15 min 29.5 s. It leaves the earlier renewal failures unexplained. Multi-screen capacity and physical display continuity still need testing.

[Outbox dispatcher](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/darshan-server/src/services/outbox-dispatcher.ts) · [State reconciliation](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/docs/architecture/enterprise-realtime-sync.md#desired-state-reconciliation) · [Playback limits](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/README.md#recorded-video) · [Test results](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/README.md#engineering-results)

## Post-quantum signatures

**Can I change the signature policy without changing the tunnel protocol?** I tested a verifier with ephemeral keys using the Node.js cryptographic provider. The strict policy requires both Ed25519 and ML-DSA-65 signatures on the same assertion.

<p>
  <picture>
    <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/architecture/signatures-phone-dark.svg">
    <source media="(max-width: 1023px)" srcset="assets/architecture/signatures-phone-light.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/architecture/signatures-dark.svg">
    <img src="assets/architecture/signatures-light.svg" width="100%" alt="The strict verifier requires both Ed25519 and ML-DSA-65 signatures on the same assertion, checks bindings and expiry, and rejects a missing signature. The envelope grows from 1,156 to 7,700 bytes.">
  </picture>
</p>

The test rejected seven changed bindings, two missing-signature cases, an expired assertion and a legacy assertion. The two raw signatures occupy 64 bytes and 3,309 bytes. The complete message includes metadata, encoding and framing, which explains why the serialized envelope reaches 7,700 bytes.

Before enabling the policy I’d send the full request through the gateway and check the audit path. This experiment covers the assertion verifier only. The IKEv2 key exchange and ESP protection stay with strongSwan.

[Signature measurements](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/CASE_STUDY.md#signature-migration-cost-in-bytes) · [Benchmark JSON](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/portfolio/measurements.json)

## Sobiv

**Where does the sixth item in a cart get rejected?** I wrote seven independent coding-agent skills for understanding a repository, exploring code, tracing behavior, planning, reviewing, verifying and refreshing project context. A developer can choose just the skill the question needs.

The example follows `receipt` → `addItem` → `validateUnits` → `limits.json`. Five units produce a receipt. Six throw a `RangeError`. The example tests also check that the original cart remains unchanged after rejection. The release candidate is for local use. I haven’t established a reliable task success rate or token savings.

[Skill handbook](https://github.com/anuragkmr45/Sobiv/blob/main/docs/HANDBOOK.md) · [Three checkout tests](https://github.com/anuragkmr45/Sobiv/blob/main/examples/workspace/tests/orders.test.mjs) · [Example walkthrough](https://github.com/anuragkmr45/Sobiv#choose-a-skill)

## Fixcerta

**Should an agent be able to change the test that approves its own patch?** I’m designing a review process that gives patch authors an isolated workspace and keeps the approved business rules with the product owner. An independent verifier would compare the change with both permitted and forbidden actions. A person would decide whether to merge.

<p>
  <picture>
    <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/architecture/review-phone-dark.svg">
    <source media="(max-width: 1023px)" srcset="assets/architecture/review-phone-light.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/architecture/review-dark.svg">
    <img src="assets/architecture/review-light.svg" width="100%" alt="Local skills support tracing, review and verification. In the proposed workflow an independent verifier checks a patch against protected rules before a human decides.">
  </picture>
</p>

My invoice example is a paper exercise. An owner-only filter passes the cross-company denial case. Of six cases, it fails two valid workflows, team access for managers and company-wide access for finance staff. I’d return the patch with those two cases.

For a self-hosted version, I’d limit the agent to the current tenant’s permitted context. A local inference service and the independent verification platform are proposals.

[Six invoice cases](https://github.com/anuragkmr45/Fixcerta/blob/master/docs/invoice-review.md) · [Proposed architecture](https://github.com/anuragkmr45/Fixcerta#architecture)

## Code review

I want a reviewer to be able to reproduce a failure, identify the policy owner and explain which observation would change the decision.

<p>
  <picture>
    <source media="(max-width: 1023px) and (prefers-color-scheme: dark)" srcset="assets/architecture/gates-phone-dark.svg">
    <source media="(max-width: 1023px)" srcset="assets/architecture/gates-phone-light.svg">
    <source media="(prefers-color-scheme: dark)" srcset="assets/architecture/gates-dark.svg">
    <img src="assets/architecture/gates-light.svg" width="100%" alt="Seven review questions cover missing updates, trust boundaries, duplicate commands, live probes, equivalent query results, signature requirements and the tests still needed.">
  </picture>
</p>

For example, a certificate delivery failure should block a new grant even if the route is ready. A green route check and a failing HTTPS probe describe different parts of the system. I’d keep both results in the review.

[Route and certificate handling](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/CASE_STUDY.md#treat-route-acceptance-and-certificate-delivery-as-different-events) · [Duplicate command behavior](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/docs/architecture/enterprise-realtime-sync.md#command-idempotency)

## Measurement notes

### Policy preparation

After 15 warm-ups, 100 samples on an Apple M4 measured the work to sign, verify and compile a policy. For 300 synthetic addresses and 900 allowed flows, the compiler produced 1,800 directional permits. Median time was **8.111 ms** and p95 was **9.116 ms**. Tunnel setup, kernel installation and cleanup need their own measurements.

[Workload matrix](https://github.com/anuragkmr45/secure-transmission/blob/main/docs/portfolio/measurements.json)

### Encoding

I compared five options on three clips with three trials per combination, using FFmpeg 7.1 on an Apple M4. On the 10-second 1080p high-motion sample, Medium reduced the median encode time from **6.79 s to 2.10 s** and the file size from **9.93 MB to 7.06 MB**. The default stays High. I’d check text legibility on the target displays before changing it.

[All encoding profiles](https://github.com/anuragkmr45/DARSHAN-SIGNAGE/blob/release-02/README.md#encoding-trade-offs)

### Sightline

A Go relay serves live video through Pion WebRTC. A TypeScript scheduler sends sampled frames to Python workers. To isolate one part of incident review, I measured how quickly SQLite could return one person’s 20 most recent sightings.

On 20,000 synthetic records, the existing `(global_person_id, created_at DESC)` index produced the same ordered IDs as a forced scan. The median warm read was **30.3 µs versus 1,136.7 µs**, a 97.3% difference for that query. The test excludes the HTTP API, live camera input and detection time.

[Query plans](https://github.com/anuragkmr45/sightline/blob/main/docs/benchmarks/README.md#timeline-lookup) · [Product tour](https://github.com/anuragkmr45/sightline#product-tour)

### LinkPulse

I separated established connections from recovery. A C++17 client sent 64-byte requests to a Java 21 service over mutual TLS 1.3 on macOS loopback. After warm-up, **297 of 300** round trips across three runs took less than 2 ms. The slowest sample in run three took 5.330 ms.

In a separate set of **30 service restarts**, the median time from the last verified response to detecting a disconnect was 393 ms. From detection to a new verified reply, the median was 1,062 ms. I measured the entire gap per trial before taking the median, which was 1,482 ms. One trial needed a second retry. These were software restarts on one machine.

[Round trips](https://github.com/anuragkmr45/LinkPulse/blob/master/docs/measurements.md#established-round-trips) · [Recovery timeline](https://github.com/anuragkmr45/LinkPulse/blob/master/docs/measurements.md#reading-the-timeline) · [Raw trials](https://github.com/anuragkmr45/LinkPulse/blob/master/docs/evidence/restart-trials.csv)

---

[Back to my profile](https://github.com/anuragkmr45) · [Discuss an engineering problem](mailto:anurag45kmr@gmail.com)
