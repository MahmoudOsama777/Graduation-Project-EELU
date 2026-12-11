import random

from recommender import HousingRecommender, Listing, StudentProfile
from recommender.learning import learn_weights
from recommender.scoring import criterion_scores

LISTINGS = [
    Listing(1, "Nile View Flat", "Dokki", 2800, 1.2, {"Bus", "Metro"}, 3, 2, 80, "Any", 2, False, {"WiFi", "Kitchen"}, 4.6, 12, 2),
    Listing(2, "Campus Corner", "Maadi", 2200, 0.6, {"Bus"}, 2, 2, 50, "Male", 1, False, {"WiFi"}, 4.1, 7, 1),
    Listing(3, "Budget Rooms", "Shubra", 1700, 6.5, {"Bus"}, 4, 3, 20, "Any", 5, False, {"Kitchen"}, 3.4, 4, 3),
    Listing(4, "Skyline Residence", "Nasr City", 4200, 2.0, {"Bus", "Metro", "Tram"}, 2, 1, 200, "Any", 6, True, {"WiFi", "Gym"}, 4.9, 20, 0),
    Listing(5, "Girls Residence", "Dokki", 2500, 0.9, {"Bus", "Metro"}, 3, 2, 60, "Female", 3, True, {"WiFi"}, 4.4, 9, 3),
    Listing(6, "Full House", "Giza", 2000, 0.5, {"Bus"}, 2, 2, 100, "Any", 1, False, set(), 4.8, 15, 4),  # no places left
    Listing(7, "New Listing", "Dokki", 2600, 1.0, {"Bus", "Metro"}, 2, 2, 100, "Any", 2, False, {"WiFi"}, None, 0, 0),
]

student = StudentProfile(
    student_id=1, gender="Female", budget=3000, max_distance_km=2.0,
    preferred_room_type="Double", transport_needs={"Metro"}, min_internet_mbps=30,
)

rec = HousingRecommender()
print(f"Student: budget {student.budget:,.0f} EGP, <= {student.max_distance_km} km, "
      f"{student.preferred_room_type} room, needs {sorted(student.transport_needs)}\n")
for rank, r in enumerate(rec.recommend(student, LISTINGS, top_n=5), 1):
    print(f"#{rank}  [{r.score:5.1f}]  {r.explanation}\n")

rng = random.Random(42)
samples = []
for sid in range(300):
    s = StudentProfile(sid, rng.choice(["Male", "Female"]), rng.randint(1800, 6000),
                       rng.uniform(1, 5), rng.choice(["Single", "Double", "Triple", None]))
    l = rng.choice(LISTINGS)
    b = criterion_scores(s, l)
    p = 0.05 + 0.85 * b["distance"] ** 3        
    samples.append((s, l, int(rng.random() < p)))

print("Learned weights vs defaults:")
learned = learn_weights(samples)
from recommender.scoring import DEFAULT_WEIGHTS
for k in DEFAULT_WEIGHTS:
    print(f"  {k:10s} default {DEFAULT_WEIGHTS[k]:.2f}  ->  learned {learned[k]:.2f}")
