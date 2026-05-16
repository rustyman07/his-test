from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from .models import Sale, SaleDetail
from .serializers import SaleSerializer, SaleDetailSerializer


class SaleListCreateView(generics.ListCreateAPIView):
    queryset = Sale.objects.all()
    serializer_class = SaleSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)


class SaleDetailView(generics.RetrieveAPIView):
    queryset = Sale.objects.all()
    serializer_class = SaleSerializer

class SaleDetailListCreateView(generics.ListCreateAPIView):
    queryset = SaleDetail.objects.all()
    serializer_class = SaleDetailSerializer
    permission_classes = [IsAuthenticated]