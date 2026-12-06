from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import HousingListing, RoommateMatch
from .serializers import HousingListingSerializer, RoommateMatchSerializer


class HousingListingViewSet(viewsets.ModelViewSet):
    serializer_class = HousingListingSerializer

    def get_queryset(self):
        queryset = HousingListing.objects.all().order_by("-created_at")
        area = self.request.query_params.get("area")
        verified_only = self.request.query_params.get("verified")
        if area:
            queryset = queryset.filter(area__icontains=area)
        if verified_only == "true":
            queryset = queryset.filter(is_verified=True)
        return queryset

    @action(detail=True, methods=["post"])
    def verify_and_notify(self, request, pk=None):
        """Marks a private listing as verified and logs university authority notification."""
        listing = self.get_object()
        listing.is_verified = True
        listing.authority_notified = True
        listing.save()
        return Response(
            {
                "status": "Listing verified and university authority notified.",
                "listing": HousingListingSerializer(listing).data,
            },
            status=status.HTTP_200_OK,
        )


class RoommateMatchViewSet(viewsets.ModelViewSet):
    queryset = RoommateMatch.objects.all().order_by("-created_at")
    serializer_class = RoommateMatchSerializer

    def perform_create(self, serializer):
        preferred_area = serializer.validated_data.get("preferred_area", "")
        max_budget = serializer.validated_data.get("max_budget_bdt", 0)
        match = (
            HousingListing.objects.filter(
                area__icontains=preferred_area,
                rent_bdt__lte=max_budget,
                is_verified=True,
            )
            .order_by("rent_bdt")
            .first()
        )
        serializer.save(matched_listing=match)
