import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))

import pytest
from recommender import HousingRecommender, Listing, StudentProfile
from recommender.learning import learn_weights
from recommender.scoring import DEFAULT_WEIGHTS


def mk(i, **kw):
    base = dict(listing_id=i, title=f"L{i}", location="Dokki", price=2500, distance_km=1.0,
                transport={"Bus"}, rooms=2, room_capacity=2, internet_mbps=50)
    base.update(kw)
    return Listing(**base)


S = StudentProfile(1, "Female", 3000, 2.0, "Double", {"Bus"})


def test_unavailable_excluded():                     
    full = mk(1, occupied_places=4)
    assert HousingRecommender().recommend(S, [full]) == []


def test_gender_restriction():
    assert HousingRecommender().recommend(S, [mk(1, gender_preference="Male")]) == []
    assert len(HousingRecommender().recommend(S, [mk(1, gender_preference="Female")])) == 1


def test_far_over_budget_excluded():
    assert HousingRecommender().recommend(S, [mk(1, price=4000)]) == []


def test_closer_and_cheaper_ranks_higher():
    near, far = mk(1, distance_km=0.5, price=2000), mk(2, distance_km=1.9, price=2900)
    out = HousingRecommender().recommend(S, [far, near])
    assert [r.listing.listing_id for r in out] == [1, 2]


def test_scores_bounded_and_sorted():
    out = HousingRecommender().recommend(S, [mk(i, price=1500 + 100 * i, distance_km=0.2 * i) for i in range(1, 9)])
    scores = [r.score for r in out]
    assert scores == sorted(scores, reverse=True)
    assert all(0 <= x <= 100 for x in scores)


def test_explanation_uses_real_numbers():
    r = HousingRecommender().recommend(S, [mk(1, price=2500, distance_km=1.0)])[0]
    assert "2,500 EGP" in r.explanation and "1 km" in r.explanation


def test_few_ratings_dont_beat_many_good_ratings():
    one = mk(1, avg_rating=5.0, rating_count=1)
    many = mk(2, avg_rating=4.6, rating_count=30)
    out = HousingRecommender().recommend(S, [one, many])
    assert out[0].listing.listing_id == 2


def test_invalid_budget_rejected():                   
    with pytest.raises(ValueError):
        StudentProfile(1, "Male", 12_000, 2.0)


def test_cold_start_returns_defaults():
    assert learn_weights([]) == DEFAULT_WEIGHTS


def test_learned_weights_sum_to_one():
    import random
    rng = random.Random(1)
    samples = []
    for i in range(120):
        s = StudentProfile(i, "Male", rng.randint(2000, 6000), 3.0)
        l = mk(i, distance_km=rng.uniform(0.2, 5), price=rng.randint(1500, 6000))
        samples.append((s, l, int(l.distance_km < 2)))
    w = learn_weights(samples)
    assert abs(sum(w.values()) - 1) < 1e-9
    assert w["distance"] > DEFAULT_WEIGHTS["distance"]
