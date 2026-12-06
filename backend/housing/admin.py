from django.contrib import admin
from .models import HousingListing, RoommateMatch


@admin.register(HousingListing)
class HousingListingAdmin(admin.ModelAdmin):
    list_display = ("title", "area", "room_type", "rent_bdt", "is_verified", "authority_notified")
    list_filter = ("room_type", "is_verified", "authority_notified", "area")
    search_fields = ("title", "area", "owner_contact")


@admin.register(RoommateMatch)
class RoommateMatchAdmin(admin.ModelAdmin):
    list_display = ("student_name", "student_id", "preferred_area", "max_budget_bdt", "matched_listing")
    search_fields = ("student_name", "student_id", "preferred_area")
