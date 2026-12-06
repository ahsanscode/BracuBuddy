from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import HousingListingViewSet, RoommateMatchViewSet

router = DefaultRouter()
router.register(r"listings", HousingListingViewSet, basename="listing")
router.register(r"matches", RoommateMatchViewSet, basename="match")

urlpatterns = [
    path("", include(router.urls)),
]
