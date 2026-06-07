from rest_framework import serializers
from .models import HospitalRecord


class HospitalRecordSerializer(serializers.ModelSerializer):
    
    class Meta:
        model = HospitalRecord
        fields = '__all__'
        read_only_fields = [
            'created_by',
            'updated_by',
            'admission_date',
            'created_at',
            'updated_at'
        ]