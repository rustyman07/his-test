from django.db import models
from django.contrib.auth.models import User
from .utils import generate_pid


class Patient(models.Model):
    pid = models.CharField(max_length=20, unique=True, blank=True)

    # Personal Information
    first_name = models.CharField(max_length=50)
    middle_name = models.CharField(max_length=50, blank=True, null=True)
    last_name = models.CharField(max_length=50)
    suffix = models.CharField(max_length=10, blank=True, null=True)

    GENDER_CHOICES = [
        ('Male', 'Male'),
        ('Female', 'Female'),
        ('Other', 'Other'),
    ]

    gender = models.CharField(
        max_length=10,
        choices=GENDER_CHOICES,
        null=True
    )

    date_of_birth = models.DateField()

    CIVIL_STATUS_CHOICES = [
        ('Single', 'Single'),
        ('Married', 'Married'),
        ('Widowed', 'Widowed'),
        ('Divorced', 'Divorced'),
    ]
    civil_status = models.CharField(
        max_length=20,
        choices=CIVIL_STATUS_CHOICES,
        default="Single"
    )

    # Contact Information
    mobile_number = models.CharField(max_length=20,blank=True, null=True)
    email = models.EmailField(blank=True, null=True)
    address = models.TextField(null=True)

    # Emergency Contact
    emergency_contact_person = models.CharField(
        max_length=100,
        blank=True,
        null=True
    )

    emergency_contact_relationship = models.CharField(
        max_length=50,
        blank=True,
        null=True
    )

    emergency_contact_number = models.CharField(
        max_length=20,
        blank=True,
        null=True
    )

    # Audit Fields
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    created_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        related_name='patients_created'
    )
    blood_type = models.CharField(max_length=5, blank=True, null=True)
    nationality = models.CharField(max_length=50, blank=True, null=True)
    religion = models.CharField(max_length=50, blank=True, null=True)
    occupation = models.CharField(max_length=100, blank=True, null=True)

    place_of_birth = models.CharField(max_length=100, blank=True, null=True)

    philhealth_no = models.CharField(max_length=30, blank=True, null=True)
    sss_no = models.CharField(max_length=30, blank=True, null=True)

    height_cm = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        blank=True,
        null=True
    )

    weight_kg = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        blank=True,
        null=True
    )

    allergies = models.TextField(blank=True, null=True)
    remarks = models.TextField(blank=True, null=True)

    

    class Meta:
        db_table = 'patient'
        ordering = ['pid']
        indexes = [
            models.Index(fields=['pid']),
            models.Index(fields=['last_name']),
            models.Index(fields=['first_name']),
            models.Index(fields=['mobile_number']),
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