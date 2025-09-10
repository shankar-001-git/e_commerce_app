from django.test import TestCase
from .models import Product, Category
from users.models import User

class ProductTestCase(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(username='test', password='test')
        self.category = Category.objects.create(name='Test Cat')

    def test_product_creation(self):
        product = Product.objects.create(
            name='Test Product',
            description='Test Description',
            price=10.00,
            category=self.category,
            created_by=self.user
        )
        self.assertEqual(product.name, 'Test Product')