from django.db import models


class HousingListing(models.Model):
    ROOM_TYPES = [
        ("SINGLE", "Single Room"),
        ("SHARED", "Shared Seat"),
        ("SUBLET", "Bachelor Sublet"),
    ]

    title = models.CharField(max_length=150)
    area = models.CharField(
        max_length=100,
        help_text="e.g., Merul Badda, Aftabnagar, Mohakhali, Niketon",
    )
    rent_bdt = models.PositiveIntegerField()
    room_type = models.CharField(max_length=10, choices=ROOM_TYPES, default="SHARED")
    bachelor_friendly = models.BooleanField(default=True)
    is_verified = models.BooleanField(default=False)
    authority_notified = models.BooleanField(default=False)
    owner_contact = models.CharField(max_length=30)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} - {self.area} ({self.rent_bdt} BDT)"


class RoommateMatch(models.Model):
    student_name = models.CharField(max_length=100)
    student_id = models.CharField(max_length=20)
    preferred_area = models.CharField(max_length=100)
    max_budget_bdt = models.PositiveIntegerField()
    matched_listing = models.ForeignKey(
        HousingListing,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="matches",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.student_name} ({self.student_id})"
