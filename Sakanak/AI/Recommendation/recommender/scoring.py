from __future__ import annotations

import math

from .models import Listing, StudentProfile

CRITERIA = ["budget", "distance", "internet", "transport", "room_type", "rating", "access"]

DEFAULT_WEIGHTS = {
    "budget": 0.28,
    "distance": 0.24,
    "internet": 0.12,
    "transport": 0.10,
    "room_type": 0.10,
    "rating": 0.10,
    "access": 0.06,
}

RATING_PRIOR_MEAN = 3.5
RATING_PRIOR_STRENGTH = 5


def _clip(x: float) -> float:
    return max(0.0, min(1.0, x))


def budget_score(s: StudentProfile, l: Listing) -> float:
    if l.price <= s.budget:
        return 1.0 - 0.3 * (l.price / s.budget)
    over = (l.price - s.budget) / s.budget
    return _clip(0.7 * (1 - over / 0.15))


def distance_score(s: StudentProfile, l: Listing) -> float:
    if l.distance_km <= s.max_distance_km:
        return 1.0 - 0.3 * (l.distance_km / s.max_distance_km)
    over = (l.distance_km - s.max_distance_km) / s.max_distance_km
    return _clip(0.7 * (1 - over))


def internet_score(s: StudentProfile, l: Listing) -> float:
    base = _clip(math.log1p(l.internet_mbps) / math.log1p(100))
    if s.min_internet_mbps and l.internet_mbps < s.min_internet_mbps:
        base *= l.internet_mbps / s.min_internet_mbps * 0.5
    return base


def transport_score(s: StudentProfile, l: Listing) -> float:
    if s.transport_needs:
        return len(s.transport_needs & l.transport) / len(s.transport_needs)
    return 0.6 if l.transport else 0.3


def room_type_score(s: StudentProfile, l: Listing) -> float:
    want = s.preferred_capacity
    if want is None:
        return 0.5
    return {0: 1.0, 1: 0.5}.get(abs(want - l.room_capacity), 0.1)


def rating_score(s: StudentProfile, l: Listing) -> float:
    n = l.rating_count if l.avg_rating is not None else 0
    total = (l.avg_rating or 0) * n
    bayes = (RATING_PRIOR_STRENGTH * RATING_PRIOR_MEAN + total) / (RATING_PRIOR_STRENGTH + n)
    return _clip((bayes - 1) / 4)


def access_score(s: StudentProfile, l: Listing) -> float:
    if l.has_elevator or l.floor <= 2:
        return 1.0
    return _clip(1.0 - 0.2 * (l.floor - 2))


SCORERS = {
    "budget": budget_score,
    "distance": distance_score,
    "internet": internet_score,
    "transport": transport_score,
    "room_type": room_type_score,
    "rating": rating_score,
    "access": access_score,
}


def effective_weights(s: StudentProfile, base: dict[str, float]) -> dict[str, float]:
    w = dict(base)
    if not s.transport_needs:
        w["transport"] *= 0.3
    if s.preferred_room_type is None:
        w["room_type"] *= 0.2
    total = sum(w.values())
    return {k: v / total for k, v in w.items()}


def criterion_scores(s: StudentProfile, l: Listing) -> dict[str, float]:
    return {name: fn(s, l) for name, fn in SCORERS.items()}
