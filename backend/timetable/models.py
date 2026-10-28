from django.db import models

# Create your models here.
class TimeTable(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class Day(models.Model):
    timetable = models.ForeignKey(TimeTable, on_delete=models.RESTRICT, related_name='days')
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class Hour(models.Model):
    hour = models.TimeField()
    text = models.CharField(max_length=100) 
    days = models.ManyToManyField(Day, related_name="hours")

    def __str__(self):
        return self.text