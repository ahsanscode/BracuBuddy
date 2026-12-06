from rest_framework import serializers
from .models import HousingListing, RoommateMatch


class HousingListingSerializer(serializers.ModelSerializer):
    class Meta:
        model = HousingListing
        fields = "__all__"


class RoommateMatchSerializer(serializers.ModelSerializer):
    matched_listing_detail = HousingListingSerializer(source="matched_listing", read_only=True)

    class Meta:
        model = RoommateMatch
        fields = "__all__"
