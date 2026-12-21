
from rest_framework.routers import DefaultRouter
from .views import *
from .models import Products


router = DefaultRouter()
router.register(
    r"products",
    ProductViewSet,
    basename="products"
)



router.register(
    r"order",
    OrderViewSet,
    basename="Order"
)


router.register(
    r"orderitem",
    OrderitemViewSet,
    basename="orderitem"
)


router.register(
    r"Register",
    RegisterViewSet,
    basename="register"
)



urlpatterns = router.urls