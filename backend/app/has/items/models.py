from django.db import models
from django.contrib.auth.models import User
from app.his.admission.models import HospitalRecord


class Item(models.Model):
    hospital_record = models.ForeignKey(
        HospitalRecord,
        on_delete=models.CASCADE,
        related_name='items'
    )

    item_name = models.CharField(max_length=100)
    description = models.TextField(blank=True, null=True)

    quantity = models.PositiveIntegerField(default=1)
    unit_price = models.DecimalField(max_digits=10, decimal_places=2)

    total_price = models.DecimalField(max_digits=12, decimal_places=2, blank=True)

    cancelled = models.BooleanField(default=False)

    created_by = models.ForeignKey(
        User,
        related_name='item_created_by',
        on_delete=models.SET_NULL,
        null=True
    )

    updated_by = models.ForeignKey(
        User,
        related_name='item_updated_by',
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = 'items'
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        self.total_price = self.quantity * self.unit_price
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.item_name} ({self.quantity})"