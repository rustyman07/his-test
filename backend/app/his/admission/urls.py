from django.urls import path
from .views import HospitalRecordListCreateView, HospitalRecordDetailView

urlpatterns = [
    path('admissions/', HospitalRecordListCreateView.as_view(), name='hospitalrecord-list-create'),
    path('admissions/<int:pk>/', HospitalRecordDetailView.as_view(), name='hospitalrecord-detail'),
]