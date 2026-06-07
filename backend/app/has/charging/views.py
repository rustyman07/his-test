from rest_framework import generics
from rest_framework.permissions import IsAuthenticated,AllowAny
from .models import Sale, SaleDetail
from .serializers import SaleSerializer, SaleDetailSerializer


class SaleListCreateView(generics.ListCreateAPIView):
    queryset = Sale.objects.all()
    serializer_class = SaleSerializer
    #permission_classes = [IsAuthenticated]
    permission_classes = [AllowAny]


    def perform_create(self, serializer):
        user = self.request.user

        if user.is_authenticated:
            serializer.save(created_by=user)
        else:
            serializer.save(created_by=None)




class SaleDetailView(generics.RetrieveAPIView):
    queryset = Sale.objects.all()
    serializer_class = SaleSerializer

class SaleDetailListCreateView(generics.ListCreateAPIView):
    queryset = SaleDetail.objects.all()
    serializer_class = SaleDetailSerializer
    #permission_classes = [IsAuthenticated]
    permission_classes = [AllowAny]


    
  
   
      
