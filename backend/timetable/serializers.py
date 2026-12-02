from rest_framework import serializers
from .models import *

class DayBasicSerializer(serializers.ModelSerializer):
    class Meta:
        model = Day
        fields = "__all__"


class HourSerializer(serializers.ModelSerializer):
    days = DayBasicSerializer(many=True, read_only=True)

    class Meta:
        model = Hour
        fields = "__all__"


class DaySerializer(serializers.ModelSerializer):
    hours = HourSerializer(many=True, read_only=True)

    class Meta:
        model = Day
        fields = "__all__"


class TimeTableSerializer(serializers.ModelSerializer):
    days = DaySerializer(many=True, read_only=True)

    class Meta:
        model = TimeTable
        fields = ["id", "name", "days"]