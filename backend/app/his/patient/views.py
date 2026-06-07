from django.shortcuts import render

from rest_framework import generics
from .models import Patient

from .serializers import PatientSerializer



class PatientListCreateView(generics.ListCreateAPIView):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer    

    def perform_create(self, serializer):
        if self.request.user.is_authenticated:  
            serializer.save(created_by=self.request.user)
        else:
            serializer.save()

# Create your views here.



