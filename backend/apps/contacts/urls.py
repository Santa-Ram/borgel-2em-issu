from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ContactViewSet

router = DefaultRouter()
router.register(r'contacts', ContactViewSet, basename='contact')
router.register(r'admin/contacts', ContactViewSet, basename='admin-contact')

urlpatterns = [
    path('', include(router.urls)),
]
