from __future__ import annotations

import math
import random
from typing import Sequence

from .models import Listing, StudentProfile
from .scoring import CRITERIA, DEFAULT_WEIGHTS, criterion_scores

Sample = tuple[StudentProfile, Listing, int]  


def _sigmoid(z: float) -> float:
    if z >= 0:
        return 1 / (1 + math.exp(-z))
    e = math.exp(z)
    return e / (1 + e)


def fit_logistic(X: Sequence[Sequence[float]], y: Sequence[int], lr: float = 0.5,
                 epochs: int = 800, l2: float = 0.01) -> tuple[list[float], float]:
    n, d = len(X), len(X[0])
    w, b = [0.0] * d, 0.0
    for _ in range(epochs):
        gw, gb = [0.0] * d, 0.0
        for xi, yi in zip(X, y):
            err = _sigmoid(sum(wj * xj for wj, xj in zip(w, xi)) + b) - yi
            for j in range(d):
                gw[j] += err * xi[j]
            gb += err
        for j in range(d):
            w[j] -= lr * (gw[j] / n + l2 * w[j])
        b -= lr * gb / n
    return w, b


def learn_weights(samples: Sequence[Sample], min_samples: int = 50,
                  blend: float = 0.7) -> dict[str, float]:
    """Return weights learned from `samples`, blended with the defaults.

    - Fewer than `min_samples` or only one class -> defaults (cold start).
    - Negative coefficients are clipped to 0 (a criterion should never count against a listing).
    - `blend` = share of learned weights; the rest stays on defaults for stability.
    """
    labels = [y for _, _, y in samples]
    if len(samples) < min_samples or len(set(labels)) < 2:
        return dict(DEFAULT_WEIGHTS)

    X = [[criterion_scores(s, l)[c] for c in CRITERIA] for s, l, _ in samples]
    coef, _ = fit_logistic(X, labels)
    pos = [max(c, 0.0) for c in coef]
    total = sum(pos)
    if total == 0:
        return dict(DEFAULT_WEIGHTS)
    learned = {c: p / total for c, p in zip(CRITERIA, pos)}
    mixed = {c: blend * learned[c] + (1 - blend) * DEFAULT_WEIGHTS[c] for c in CRITERIA}
    norm = sum(mixed.values())
    return {c: v / norm for c, v in mixed.items()}


def samples_from_bookings(bookings: Sequence[dict], students: dict[int, StudentProfile],
                          listings: dict[int, Listing], negatives_per_positive: int = 3,
                          seed: int = 0) -> list[Sample]:
    """Turn booking rows into training samples.

    Positive  = booking with status Confirmed or Completed.
    Negative  = Rejected/Expired/Cancelled bookings, plus random listings the
                student never booked (sampled, so classes stay balanced).
    Each booking dict needs: student_id, listing_id, status.
    """
    rng = random.Random(seed)
    good, bad = {"Confirmed", "Completed"}, {"Rejected", "Expired", "Cancelled"}
    out: list[Sample] = []
    booked: dict[int, set[int]] = {}
    for b in bookings:
        s, l = students.get(b["student_id"]), listings.get(b["listing_id"])
        if not s or not l:
            continue
        booked.setdefault(s.student_id, set()).add(l.listing_id)
        if b["status"] in good:
            out.append((s, l, 1))
        elif b["status"] in bad:
            out.append((s, l, 0))
    pool = list(listings.values())
    for b in bookings:
        if b["status"] in good and b["student_id"] in students:
            s = students[b["student_id"]]
            for _ in range(negatives_per_positive):
                l = rng.choice(pool)
                if l.listing_id not in booked[s.student_id]:
                    out.append((s, l, 0))
    return out
