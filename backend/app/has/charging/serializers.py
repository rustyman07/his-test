from rest_framework import serializers
from .models import Sale,SaleDetail



class SaleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Sale
        fields = '__all__'
        read_only_fields = ['amount', 'created_by', 'created_at']



class SaleDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = SaleDetail
        fields = '__all__'
        read_only_fields = ['total']