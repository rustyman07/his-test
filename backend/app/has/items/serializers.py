from rest_framework import serializers
from .models import Item
from django.contrib.auth.models import User
from backend.serializers import UserSerializer

class ItemSerializer(serializers.ModelSerializer):
    created_by = UserSerializer()

    class Meta:
        model = Item
        fields = '__all__'
        read_only_fields = [
            'total_price',
            'created_by',
            'updated_by',
            'created_at',
            'updated_at'
        ]