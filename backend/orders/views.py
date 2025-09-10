from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, viewsets
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from .models import Order, OrderItem
from .serializers import OrderSerializer
from carts.models import CartItem
from io import BytesIO
from reportlab.pdfgen import canvas
from django.http import HttpResponse
from .tasks import send_confirmation_email


class OrderView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        # Mock payment
        payment_success = True
        if not payment_success:
            return Response({'error': 'Payment failed'}, status=status.HTTP_400_BAD_REQUEST)

        cart_items = CartItem.objects.filter(user=request.user)
        if not cart_items:
            return Response({'error': 'Cart is empty'}, status=status.HTTP_400_BAD_REQUEST)

        total_price = sum(item.product.price * item.quantity for item in cart_items)
        order = Order.objects.create(user=request.user, total_price=total_price)
        for item in cart_items:
            OrderItem.objects.create(order=order, product=item.product, quantity=item.quantity)
        cart_items.delete()

        send_confirmation_email.delay(order.id, request.user.email)

        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


class OrderHistoryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        orders = Order.objects.filter(user=request.user)
        serializer = OrderSerializer(orders, many=True)
        return Response(serializer.data)


class OrderReceiptPDFView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, order_id):
        order = Order.objects.get(id=order_id, user=request.user)
        buffer = BytesIO()
        p = canvas.Canvas(buffer)
        p.drawString(100, 800, f"Order ID: {order.id}")
        p.drawString(100, 780, f"Total: ${order.total_price}")
        p.save()
        buffer.seek(0)
        return HttpResponse(buffer, content_type='application/pdf')


class AdminOrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [IsAdminUser]
