from rest_framework import serializers
from .models import Patient\


class PatientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Patient
        fields = ['pid', 'first_name', 'last_name', 'date_of_birth']