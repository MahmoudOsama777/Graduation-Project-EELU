from __future__ import annotations

from typing import Iterable

from .explain import explain
from .models import Listing, Recommendation, StudentProfile
from .scoring import DEFAULT_WEIGHTS, criterion_scores, effective_weights


class HousingRecommender:
    def __init__(self, weights: dict[str, float] | None = None, max_over_budget: float = 0.15):
        self.weights = dict(weights or DEFAULT_WEIGHTS)
        self.max_over_budget = max_over_budget

    def is_eligible(self, s: StudentProfile, l: Listing) -> bool:
        if not l.is_available:                                  
            return False
        if l.gender_preference not in ("Any", s.gender):       
            return False
        if l.price > s.budget * (1 + self.max_over_budget):      
            return False
        return True

    def score(self, s: StudentProfile, l: Listing) -> tuple[float, dict[str, float]]:
        b = criterion_scores(s, l)
        w = effective_weights(s, self.weights)
        return 100 * sum(w[k] * b[k] for k in w), b

    def recommend(self, student: StudentProfile, listings: Iterable[Listing],
                  top_n: int = 10) -> list[Recommendation]:
        results = []
        for l in listings:
            if not self.is_eligible(student, l):
                continue
            score, breakdown = self.score(student, l)
            results.append(Recommendation(l, round(score, 1), breakdown,
                                          explain(student, l, breakdown, score)))
        # ties: closer, then cheaper, then id -> deterministic output
        results.sort(key=lambda r: (-r.score, r.listing.distance_km, r.listing.price, r.listing.listing_id))
        return results[:top_n]

    def matches_preferences(self, student: StudentProfile, listing: Listing,
                            threshold: float = 65.0) -> bool:
        return self.is_eligible(student, listing) and self.score(student, listing)[0] >= threshold
