# Data Schema — Donor Records

This document describes where Hema's donor profiles come from, how
`src/context/DonorContext.jsx` maps them into the app's `Donor` records, and
what happens to a record over its lifetime in the session.

---

## Source endpoint

Donor profiles are fetched at app start from the mock user API:

```
GET https://jsonplaceholder.typicode.com/users
```

The request is issued inside a `useEffect` in `DonorProvider` with an
`AbortController`, so navigating away (or a fast unmount in React 19 strict
mode) cancels it instead of leaving a dangling promise. A failed fetch shows a
"Failed to load donors" toast; `AbortError` is treated as a normal
cancellation and stays silent.

## Mapping JSONPlaceholder users → Donor records

JSONPlaceholder returns plain user objects (name, email, address, phone,
company). Hema maps each one into a `Donor` record and layers
donation-specific fields on top — blood group, availability and donation
history are simulated client-side, since the mock API has no such data:

```js
{
  id: u.id,
  name: u.name,
  email: u.email,
  city: u.address.city,
  phone: u.phone,
  company: u.company.name,
  bloodGroup: BLOOD_GROUPS[Math.floor(Math.random() * BLOOD_GROUPS.length)],
  available: Math.random() > 0.3,
  requested: false,
  donationCount: Math.floor(Math.random() * 15) + 1,
  lastDonated: `${Math.floor(Math.random() * 11) + 1} months ago`,
}
```

## Donor object schema

| Field | Type | Source | Meaning |
|---|---|---|---|
| `id` | `number` | API (`u.id`) | Stable record id; also used by localStorage for saved donors and by `addDonor` as `Date.now()` for newly registered donors |
| `name` | `string` | API (`u.name`) | Display name; trimmed on manual registration |
| `email` | `string` | API (`u.email`) | Contact address; trimmed on manual registration |
| `city` | `string` | API (`u.address.city`) | City shown on the donor card |
| `phone` | `string` | API (`u.phone`) | Contact number; trimmed on manual registration |
| `company` | `string` | API (`u.company.name`) | Workplace; `"Community Volunteer"` for manually registered donors |
| `bloodGroup` | `string` | simulated | One of `A+, A-, B+, B-, AB+, AB-, O+, O-` |
| `available` | `boolean` | simulated | `true` for ~70% of donors; gates `requestDonor` |
| `requested` | `boolean` | session | Starts `false`; flipped by the request lifecycle below |
| `donationCount` | `number` | simulated | `1`–`15` for fetched donors; `0` for newly registered donors |
| `lastDonated` | `string` | simulated | Human string like `"7 months ago"`; `"New donor"` for manually registered donors |

## Example record

```json
{
  "id": 3,
  "name": "Clementine Bauch",
  "email": "Nathan@yesenia.net",
  "city": "McKenziehaven",
  "phone": "1-463-123-4447",
  "company": "Romaguera-Jacobson",
  "bloodGroup": "O-",
  "available": true,
  "requested": false,
  "donationCount": 9,
  "lastDonated": "4 months ago"
}
```

## In-memory request lifecycle

State lives in React context only — a refresh resets it (except the saved-donor
id list, see below).

1. **`requestDonor(id)`** — refuses unknown ids, unavailable donors, and
   already-requested ones. Otherwise it sets `requested: true` on that record
   in session memory and emits a success toast
   (`"Demonstration request to {name} recorded."`).
2. **`cancelRequest(id)`** — sets `requested: false` again and emits an info
   toast (`"Request to {name} withdrawn."`).
3. **`addDonor(data)`** — prepends a new record (see the registration path in
   the table above) without touching the API.

## Saved donors (the only persisted slice)

`toggleSaveDonor(id)` keeps an array of donor ids in
`localStorage["hema-saved-donors"]`. Only the **ids** are stored, so a saved
donor's details always come from the current in-memory list — stale saved ids
pointing at donors that are no longer loaded simply don't render.

---

*Source of truth: `src/context/DonorContext.jsx`. If the mapping above drifts
from the code, prefer the code and update this file.*
