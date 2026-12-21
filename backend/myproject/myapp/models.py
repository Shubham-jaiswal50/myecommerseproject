from django.db import models
from django.contrib.auth.models import User

class Products(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    image = models.ImageField(upload_to='products/')
    category = models.CharField(max_length=100)

    


class Order(models.Model):

    user = models.ForeignKey(User,on_delete=models.CASCADE,related_name="orders")

    total_amount = models.DecimalField(max_digits=10, decimal_places=2 )

    order_status = models.CharField(max_length=30,default="Pending")
    payment_status = models.CharField(max_length=30,default="Pending")

    payment_id = models.CharField(max_length=200,blank=True,null=True)

    order_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order {self.id} - {self.user.username}"


class OrderItem(models.Model):

    order = models.ForeignKey(Order,on_delete=models.CASCADE,related_name="items")

    product = models.ForeignKey(Products,on_delete=models.CASCADE)

    quantity = models.PositiveIntegerField(default=1)

    price = models.DecimalField(max_digits=10,decimal_places=2)
    