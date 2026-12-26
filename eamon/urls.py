from django.urls import include, re_path
from django.contrib import admin

from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    re_path(r'^admin/', admin.site.urls),

    re_path('api/token/$', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    re_path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    re_path(r'^', include('adventure.urls')),
    re_path(r'^', include('designer.urls')),
]
