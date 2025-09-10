from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from products.views import ProductViewSet, CategoryViewSet
from users.views import RegisterView, LoginView
from carts.views import CartView
from orders.views import OrderView, OrderHistoryView, OrderReceiptPDFView

router = DefaultRouter()
router.register(r'products', ProductViewSet)
router.register(r'categories', CategoryViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/register/', RegisterView.as_view(), name='register'),
    path('api/login/', LoginView.as_view(), name='login'),
    path('api/cart/', CartView.as_view(), name='cart'),
    path('api/order/', OrderView.as_view(), name='order'),
    path('api/orders/', OrderHistoryView.as_view(), name='order-history'),
    path('api/order/receipt/<int:order_id>/', OrderReceiptPDFView.as_view(), name='order-receipt'),
    path('api/', include(router.urls)),
]