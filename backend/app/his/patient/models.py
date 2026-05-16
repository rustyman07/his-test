from django.db import models
from django.contrib.auth.models import User
from .utils import generate_pid


class Patient(models.Model):
    pid = models.CharField(max_length=20, unique=True, blank=True)
    first_name = models.CharField(max_length=50)
    last_name = models.CharField(max_length=50)
    date_of_birth = models.DateField()

    created_at = models.DateTimeField(auto_now_add=True)

    created_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True
    )

    class Meta:
        db_table = 'patient'
        ordering = ['pid']
        indexes = [
            models.Index(fields=['pid', 'last_name']),
        ]

    def __str__(self):
        return f"{self.pid} - {self.first_name} {self.last_name}"

    def save(self, *args, **kwargs):
        if not self.pid:
            self.pid = generate_pid(
                model=Patient,
                field='pid',
                prefix='PID',
                pad=4
            )
        super().save(*args, **kwargs)