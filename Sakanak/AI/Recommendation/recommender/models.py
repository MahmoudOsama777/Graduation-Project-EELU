from __future__ import annotations

from dataclasses import dataclass, field

ROOM_TYPES = {"Single": 1, "Double": 2, "Triple": 3}  # BR-23


@dataclass
class StudentProfile:
    student_id: int
    gender: str                       
    budget: float                     
    max_distance_km: float            
    preferred_room_type: str | None = None   
    transport_needs: set[str] = field(default_factory=set)  
    min_internet_mbps: float | None = None 

    def __post_init__(self):
        if not (0 < self.budget <= 10_000):
            raise ValueError("budget must be > 0 and <= 10,000 EGP (BR-20)")
        if self.max_distance_km <= 0:
            raise ValueError("max_distance_km must be positive")
        if self.preferred_room_type not in (None, *ROOM_TYPES):
            raise ValueError(f"room type must be one of {list(ROOM_TYPES)}")

    @property
    def preferred_capacity(self) -> int | None:
        return ROOM_TYPES.get(self.preferred_room_type)


@dataclass
class Listing:
    listing_id: int
    title: str
    location: str
    price: float                      
    distance_km: float                
    transport: set[str]               
    rooms: int                        
    room_capacity: int                
    internet_mbps: float             
    gender_preference: str = "Any"   
    floor: int = 1                    
    has_elevator: bool = False
    facilities: set[str] = field(default_factory=set)
    avg_rating: float | None = None  
    rating_count: int = 0
    occupied_places: int = 0         

    @property
    def capacity(self) -> int:       
        return self.rooms * self.room_capacity

    @property
    def places_left(self) -> int:
        return max(self.capacity - self.occupied_places, 0)

    @property
    def is_available(self) -> bool: 
        return self.places_left > 0

    @property
    def room_type(self) -> str:
        return {v: k for k, v in ROOM_TYPES.items()}[self.room_capacity]


@dataclass
class Recommendation:
    listing: Listing
    score: float                     
    breakdown: dict[str, float]      
    explanation: str                  
