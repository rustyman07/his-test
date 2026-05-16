from django.contrib import admin
from django.urls import path, include

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from .views import RegisterView

urlpatterns = [
    path('admin/', admin.site.urls),

    # 🔐 LOGIN (JWT)
    path('api/auth/login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/auth/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # 🔐 REGISTER (NO APP FOLDER, direct view import)
    path('api/auth/register/', RegisterView.as_view(), name='register'),

    # 🏥 MODULES
    path('api/', include('app.his.patient.urls')),
    path('api/', include('app.his.admission.urls')),
    path('api/', include('app.his.items.urls')),
    path('api/', include('app.his.charging.urls')),
]