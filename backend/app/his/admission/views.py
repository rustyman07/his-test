from django.shortcuts import render

# Create your views here.
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated,AllowAny
from .models import HospitalRecord
from .serializers import HospitalRecordSerializer


class HospitalRecordListCreateView(generics.ListCreateAPIView):
    queryset = HospitalRecord.objects.all()
    serializer_class = HospitalRecordSerializer
    #permission_classes = [IsAuthenticated]
    permission_classes = [AllowAny]


    def perform_create(self, serializer):
        user = self.request.user

        if user.is_authenticated:
            serializer.save(created_by=user)
        else:
            serializer.save(created_by=None)



        


class HospitalRecordDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = HospitalRecord.objects.all()
    serializer_class = HospitalRecordSerializer
    permission_classes = [IsAuthenticated]

    def perform_update(self, serializer):
        serializer.save(updated_by=self.request.user)