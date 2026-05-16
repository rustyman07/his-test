from django.shortcuts import render

# Create your views here.
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from .models import HospitalRecord
from .serializers import HospitalRecordSerializer


class HospitalRecordListCreateView(generics.ListCreateAPIView):
    queryset = HospitalRecord.objects.all()
    serializer_class = HospitalRecordSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)


class HospitalRecordDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = HospitalRecord.objects.all()
    serializer_class = HospitalRecordSerializer
    permission_classes = [IsAuthenticated]

    def perform_update(self, serializer):
        serializer.save(updated_by=self.request.user)