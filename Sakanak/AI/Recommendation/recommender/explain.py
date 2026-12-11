from __future__ import annotations

from .models import Listing, StudentProfile


def _strengths_and_cautions(s: StudentProfile, l: Listing, b: dict[str, float]):
    good: list[tuple[float, str]] = []
    warn: list[tuple[float, str]] = []

    # budget
    if l.price <= s.budget:
        saved = s.budget - l.price
        txt = f"costs {l.price:,.0f} EGP/month, within your {s.budget:,.0f} EGP budget"
        if saved >= 0.1 * s.budget:
            txt += f" (saves you {saved:,.0f} EGP)"
        good.append((2 + b["budget"], txt))  # pinned: always shown
    else:
        warn.append((1 - b["budget"], f"is {l.price - s.budget:,.0f} EGP above your budget"))

    # distance
    if l.distance_km <= s.max_distance_km:
        good.append((2 + b["distance"], f"is {l.distance_km:g} km from your university "
                                        f"(your limit is {s.max_distance_km:g} km)"))  # pinned
    else:
        warn.append((1 - b["distance"], f"is {l.distance_km:g} km away, beyond your "
                                        f"{s.max_distance_km:g} km limit"))

    # internet
    if l.internet_mbps >= 50:
        good.append((b["internet"], f"has fast internet ({l.internet_mbps:g} Mbps)"))
    elif s.min_internet_mbps and l.internet_mbps < s.min_internet_mbps:
        warn.append((1 - b["internet"], f"internet is {l.internet_mbps:g} Mbps, below your "
                                        f"{s.min_internet_mbps:g} Mbps minimum"))

    # transport
    if s.transport_needs:
        have = sorted(s.transport_needs & l.transport)
        miss = sorted(s.transport_needs - l.transport)
        if have:
            good.append((b["transport"], "offers the transport you need (" + ", ".join(have) + ")"))
        if miss:
            warn.append((1 - b["transport"], "lacks " + ", ".join(miss) + " access"))

    # room type
    if s.preferred_room_type:
        if l.room_capacity == s.preferred_capacity:
            good.append((b["room_type"], f"has {s.preferred_room_type.lower()} rooms, as you prefer"))
        else:
            warn.append((1 - b["room_type"], f"has {l.room_type.lower()} rooms rather than "
                                             f"{s.preferred_room_type.lower()}"))

    # rating
    if l.avg_rating is not None and l.rating_count >= 3 and l.avg_rating >= 4:
        good.append((b["rating"], f"is rated {l.avg_rating:.1f}/5 by {l.rating_count} students"))
    elif l.rating_count == 0:
        warn.append((0.2, "has no ratings yet"))

    # access
    if l.floor > 2 and not l.has_elevator:
        warn.append((1 - b["access"], f"is on floor {l.floor} with no elevator"))

    good.sort(key=lambda t: -t[0])
    warn.sort(key=lambda t: -t[0])
    return [t for _, t in good], [t for _, t in warn]


def _join(parts: list[str]) -> str:
    if len(parts) <= 1:
        return "".join(parts)
    return ", ".join(parts[:-1]) + " and " + parts[-1]


def explain(s: StudentProfile, l: Listing, breakdown: dict[str, float], score: float) -> str:
    good, warn = _strengths_and_cautions(s, l, breakdown)
    label = "an excellent" if score >= 80 else "a good" if score >= 65 else "a fair"
    text = f"{l.title} in {l.location} is {label} match ({score:.0f}/100)."
    if good:
        text += " It " + _join(good[:4]) + "."
    if warn:
        text += " Keep in mind that it " + _join(warn[:2]) + "."
    text += f" {l.places_left} place{'s' if l.places_left != 1 else ''} left."
    return text
