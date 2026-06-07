from django.db import models
from django.contrib.auth.models import User

from app.his.admission.models import HospitalRecord
from app.has.items.models import Item


class Sale(models.Model):
    hospital_record = models.ForeignKey(
        HospitalRecord,
        on_delete=models.CASCADE,
        related_name='sales'
    )

    amount = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0
    )

    created_by = models.ForeignKey(
        User,
        related_name='sale_created_by',
        on_delete=models.SET_NULL,
        null=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'sales'
        ordering = ['-created_at']

    def update_total(self):
        total = sum(detail.total for detail in self.details.all())
        self.amount = total
        self.save(update_fields=['amount'])

    def __str__(self):
        return f"Sale #{self.id} - {self.amount}"

from django.db import models
from app.has.items.models import Item
from .models import Sale


class SaleDetail(models.Model):
    sale = models.ForeignKey(
        Sale,
        on_delete=models.CASCADE,
        related_name='details'
    )

    item = models.ForeignKey(
        Item,
        on_delete=models.CASCADE
    )

    quantity = models.PositiveIntegerField(default=1)

    cost = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        blank=True,
        null=True
    )

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        blank=True,
        null=True
    )

    total = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'sale_details'

    def save(self, *args, **kwargs):
        # 1. Auto-pull price from Item (prevents tampering)
        if self.item:
            self.price = self.item.unit_price
            self.cost = self.item.unit_price

        # 2. Calculate total per line
        self.total = self.quantity * self.price

        super().save(*args, **kwargs)

        # 3. Update parent Sale total
        self.sale.update_total()

    def __str__(self):
        return f"{self.item.item_name} x {self.quantity}"
    sale = models.ForeignKey(
        Sale,
        on_delete=models.CASCADE,
        related_name='details'
    )

    item = models.ForeignKey(
        Item,
        on_delete=models.CASCADE
    )

    quantity = models.PositiveIntegerField(default=1)

    cost = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    total = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'sale_details'

    def save(self, *args, **kwargs):
        self.total = self.quantity * self.price

        super().save(*args, **kwargs)

        # auto update parent sale amount
        self.sale.update_total()

    def __str__(self):
        return f"{self.item.item_name} x {self.quantity}"