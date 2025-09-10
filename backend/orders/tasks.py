from celery import shared_task
from django.core.mail import send_mail
from .models import Order

@shared_task
def send_confirmation_email(order_id, user_email):
    order = Order.objects.get(id=order_id)
    subject = 'Order Confirmation'
    message = f'Your order {order.pk} has been placed. Total: ${order.total_price}'
    send_mail(subject, message, 'your-email@gmail.com', [user_email])