from django.urls import path
from .views import HospitalRecordListCreateView, HospitalRecordDetailView

urlpatterns = [
    path('hospital-records/', HospitalRecordListCreateView.as_view(), name='hospitalrecord-list-create'),
    path('hospital-records/<int:pk>/', HospitalRecordDetailView.as_view(), name='hospitalrecord-detail'),
]