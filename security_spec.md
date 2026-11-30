# XERON Fitness Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Strict Ownership**: Every document in `/users/{userId}` and any subcollection `/users/{userId}/...` belongs solely to the authenticated user whose `request.auth.uid == userId`. No user can read, list, create, update, or delete another user's profile, biometrics, workouts, routines, quests, water logs, wearables, achievements, notifications, or XP logs.
2. **Verified or Guest Authentication Gate**: All writes require `request.auth != null` AND either `request.auth.token.email_verified == true` or `request.auth.token.firebase.sign_in_provider == 'anonymous'`. Unverified email/password accounts cannot write or read user data.
3. **Master Gate Relational Sync**: All subcollection writes under `/users/{userId}/...` verify that the parent `/users/{userId}` document exists (`exists(...) || existsAfter(...)`).
4. **Immutable Ownership & Timestamps**: `id`, `userId`, and `createdAt` cannot be modified after creation. Creation timestamps and update timestamps must equal `request.time`.
5. **Strict Key & Type Enforcement**: Every create and update enforces exact allowed keys (`hasAll` + `hasOnly` on create; `affectedKeys().hasOnly(...)` on update), string length bounds, ID regex `^[a-zA-Z0-9_\\-]+$`, bounded arrays, and numeric range bounds.
6. **PII Isolation**: `/users/{userId}` (which contains `email`, age, weight, height) and `/feedback/{feedbackId}` (which contains `userEmail`) strictly deny `list` across users and restrict `get` to `isOwner(userId)` / `existing().userId == request.auth.uid`.

## 2. The "Dirty Dozen" Adversarial Payloads (All Must Return PERMISSION_DENIED)
1. **Cross-User Profile Read**: User `uidA` attempts `get(/users/uidB)`.
2. **Cross-User Profile Write**: User `uidA` attempts `create/update` at `/users/uidB` with `id: "uidB"`.
3. **Identity Spoofing on Create**: User `uidA` attempts to create `/users/uidA/workouts/w1` with `userId: "uidB"`.
4. **Unverified Email Write**: Newly registered user with `email_verified: false` (non-anonymous) attempts to write `/users/uidA`.
5. **Shadow / Ghost Field Injection**: User `uidA` includes an unknown field `isAdmin: true` or `role: "admin"` when creating or updating `/users/uidA`.
6. **Immutable Field Mutation**: User `uidA` attempts to change `createdAt` or `id` on an existing `/users/uidA` document.
7. **Timestamp Forgery**: User `uidA` attempts to create `/users/uidA` with a backdated `createdAt` instead of `serverTimestamp()` (`request.time`).
8. **ID Poisoning**: User `uidA` attempts to write `/users/uidA/routines/<1500-char-junk-id>`.
9. **Value / Type Poisoning**: User `uidA` attempts to update `age` on `/users/uidA` to `"twenty"` (wrong type) or `playerName` to a 500-character string.
10. **Array Overflow (Denial of Wallet)**: User `uidA` attempts to write 100 entries into `fitnessGoals` on `/users/uidA`.
11. **Unauthenticated Feedback Injection / Cross-User Feedback Read**: Unauthenticated client writes to `/feedback/f1`, or `uidA` reads `/feedback/f_belonging_to_uidB`.
12. **Blanket Collection Listing**: User `uidA` attempts `list` on `/users` or `/feedback` without `resource.data.userId == request.auth.uid`.
