from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import *

router = DefaultRouter()

router.register("timetable", TimeTableViewSet)
router.register("day", DayViewSet)
router.register("hour", HourViewSet)

urlpatterns = router.urls