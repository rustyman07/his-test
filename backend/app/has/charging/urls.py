from django.urls import path
from .views import (
    SaleListCreateView,
    SaleDetailView,
    SaleDetailListCreateView
)

urlpatterns = [
    path('sales/', SaleListCreateView.as_view(), name='sales'),
    path('sales/<int:pk>/', SaleDetailView.as_view(), name='sale-detail'),

    path('sale-details/', SaleDetailListCreateView.as_view(), name='sale-details'),
]