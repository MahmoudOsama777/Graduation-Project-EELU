# Student House Recommender (pure Python, from scratch)

No third-party dependencies (pytest only for tests). Python 3.10+.

    python demo.py
    python -m pytest -q tests

## How it works (maps to the SRS)

| Step | Where | SRS |
|---|---|---|
| Drop Unavailable / full listings, wrong-gender listings, far-over-budget listings | `engine.is_eligible` | BR-24, FR-05 |
| Score 7 criteria in [0,1]: budget, distance, internet, transport, room type, rating, access | `scoring.py` | FR-20 |
| Weighted sum -> 0-100 score, sorted best-first | `engine.recommend` | FR-21 |
| Natural-language reason built only from stored fields | `explain.py` | FR-22, BR-25 |
| "Does this new listing match the student?" for notifications | `engine.matches_preferences` | FR-52 |
| Learn weights from booking history (logistic regression by hand) | `learning.py` | improves FR-20 over time |

## Using it in your backend

```python
from recommender import HousingRecommender, StudentProfile, Listing
rec = HousingRecommender()
results = rec.recommend(student_profile, all_listings, top_n=10)
for r in results: print(r.score, r.explanation)
```

Build `StudentProfile` / `Listing` from your database rows. `occupied_places` must count
Pending + Accepted + Confirmed bookings (reserved places, FR-37), so `places_left` is correct.

## Learning from data

Once you have real bookings, call `samples_from_bookings(...)` then `learn_weights(samples)`
and pass the result as `HousingRecommender(weights=...)`. With fewer than 50 samples it
returns the defaults, so day one works with no data.

## Assumptions to confirm
- The SRS profile has no "transportation needs" or "minimum internet" field, but FR-20 lists
  them as criteria, so both are optional fields on `StudentProfile`. Add them to the profile form.
- "Over budget" is allowed up to 15% (scored low); beyond that the listing is excluded.
- Roommate matching is out of scope in the SRS, so it is not included.
