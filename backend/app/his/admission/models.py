from django.db import models
from django.contrib.auth.models import User
from app.his.patient.models import Patient


class HospitalRecord(models.Model):
    patregid = models.ForeignKey(
        Patient,
        to_field='pid',
        db_column='patregid',
        on_delete=models.CASCADE
    )

    firstname = models.CharField(max_length=50)
    lastname = models.CharField(max_length=50)

    admission_date = models.DateTimeField(auto_now_add=True)
    discharge_date = models.DateTimeField(null=True, blank=True)

    cancelled = models.BooleanField(default=False)

    created_by = models.ForeignKey(
        User,
        related_name='hospitalrecord_created_by',
        on_delete=models.SET_NULL,
        null=True
    )

    updated_by = models.ForeignKey(
        User,
        related_name='hospitalrecord_updated_by',
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'hospitalrecord'
        ordering = ['-admission_date']

    def __str__(self):
        return f"{self.firstname} {self.lastname} - {self.patregid}"