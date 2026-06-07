from rest_framework import serializers
from .models import Sale,SaleDetail
from app.has.items.serializers import ItemSerializer


class SaleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Sale
        fields = '__all__'
        read_only_fields = ['amount', 'created_by', 'created_at']



class SaleDetailSerializer(serializers.ModelSerializer):
    item = ItemSerializer(read_only=True)
    class Meta:
        model = SaleDetail
        fields = ['item']
        read_only_fields = ['total']