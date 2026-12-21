import { useDispatch, useSelector } from "react-redux";
import { Card, Button, Container, Row, Col } from "react-bootstrap";
import "../css/cart.css";
import { addtowislist, removefromcart,increment,decrement } from "../createslice";
import { FaPlus } from "react-icons/fa";
import { FaMinus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


const Cart = () => {


    const checklogin=()=>{

      sessionStorage.getItem("accsess")

    }
    const navigate=useNavigate()

    const cartdata = useSelector(
        state => state.mywislist.cart
    );
    const Quantity = useSelector(
        state => state.mywislist.qty
    );
    const dispatch=useDispatch()

    // Total price
    const total = cartdata.reduce(
        (sum, item) => sum + Number(item.price),
        0
    );



    return (
        <Container className="cart-page">

            {/* ================= TOP STEPS ================= */}

            <div className="cart-steps">

                <span className="active">
                    MY BAG
                </span>

                <span>----------</span>

                <span>
                    ADDRESS
                </span>

                <span>----------</span>

                <span>
                    PAYMENT
                </span>

            </div>


            <Row>

                {/* ================================================= */}
                {/* LEFT SIDE - PRODUCTS */}
                {/* ================================================= */}

                <Col lg={8}>

                    {/* Cart Header */}

                    <div className="cart-header">

                        <div>

                            <input
                                type="checkbox"
                                checked
                                readOnly
                            />

                            <b>
                                &nbsp;
                                {cartdata.length}/{cartdata.length}
                                &nbsp;ITEMS SELECTED
                            </b>

                            <span className="cart-total">
                                &nbsp; (₹ {total})
                            </span>

                        </div>

                    </div>


                    {/* ================= PRODUCTS ================= */}

                    {cartdata.map((item) => (

                        <Card
                            className="cart-product"
                            key={item.id}
                        >

                            <Row>

                                {/* Checkbox */}

                                <Col
                                    xs={1}
                                    className="check-col"
                                >

                                    <input
                                        type="checkbox"
                                        checked
                                        readOnly
                                    />

                                </Col>


                                {/* Product Image */}

                                <Col xs={3}>

                                    <img
                                        src={item.image}
                                        className="cart-image"
                                        alt={item.name}
                                    />

                                </Col>


                                {/* Product Details */}

                                <Col xs={8}>

                                    <div className="product-details">

                                        <div className="product-name">
                                            {item.name}
                                        </div>


                                        <div className="product-description">
                                            {item.description}
                                        </div>


                                        <div className="product-price">
                                            ₹ {item.price}
                                        </div>


                                        <div className="product-options">

                                            <Button
                                                variant="light"
                                                className="option-btn"
                                            >
                                                Size: S
                                            </Button>

                                      {/* quantity  icon */}
                                      <FaPlus onClick={()=>{dispatch(increment({id:item.id}))}} /> {item.qty}<FaMinus  onClick={()=>{dispatch(decrement({id:item.id}))}}  />

                                        </div>

                                    </div>

                                </Col>

                            </Row>


                            {/* Product Buttons */}

                            <div className="cart-actions">

                                <Button variant="light"   onClick={()=>{dispatch(removefromcart({id:item.id}))}}>
                                    REMOVE
                                </Button>

                                <Button variant="light"    onClick={()=>{dispatch(addtowislist({id: item.id, name: item.name, description: item.discription, image: item.image, price: item.price}))}}>
                                    MOVE TO WISHLIST
                                </Button>

                            </div>

                        </Card>

                    ))}

                </Col>


                {/* ================================================= */}
                {/* RIGHT SIDE */}
                {/* ================================================= */}

                <Col lg={4}>

                    {/* STICKY WRAPPER */}

                    <div className="cart-right-sticky">


                        {/* ================= OFFER ================= */}

                        <div className="offer-box">

                            <h4>
                                YOU ARE MISSING OUT ON!
                            </h4>


                            <div className="offer-content">

                                <p>
                                    Save an additional ₹300 by
                                    adding membership to your cart.
                                </p>

                                <Button variant="outline-dark">
                                    ADD
                                </Button>

                            </div>


                            <hr />


                            <p>
                                Free shipping on all orders
                            </p>


                            <b>
                                View all benefits
                            </b>

                        </div>


                        {/* ================= COUPON ================= */}

                        <div className="side-option">

                            <span>
                                🏷️
                            </span>

                            <b>
                                Apply Coupon
                            </b>

                            <span className="arrow">
                                ⌄
                            </span>

                        </div>


                        {/* ================= GIFT ================= */}

                        <div className="side-option">

                            <span>
                                🎁
                            </span>

                            <b>
                                Gift Voucher
                            </b>

                            <span className="arrow">
                                ⌄
                            </span>

                        </div>


                        {/* ================= POINTS ================= */}

                        <div className="side-option">

                            <span>
                                💰
                            </span>

                            <b>
                                ISS Money / ISS Points
                            </b>

                            <span className="arrow">
                                ⌄
                            </span>

                        </div>


                        {/* ================= BILLING ================= */}

                        <h5 className="billing-title">
                            BILLING DETAILS
                        </h5>


                        <div className="billing-box">

                            <div className="billing-row">

                                <span>
                                    Cart Total
                                </span>

                                <b>
                                    ₹ {total}.00
                                </b>

                            </div>


                            <div className="billing-row">

                                <span>
                                    Shipping Charges
                                </span>

                                <b className="free">
                                    Free
                                </b>

                            </div>


                            <hr />


                            <div className="billing-row final">

                                <b>
                                    Total Amount
                                </b>

                                <b>
                                    ₹ {total}.00
                                </b>

                            </div>


                            <Button className="place-order"  onClick={()=>{checklogin()}} >
                                PLACE ORDER
                            </Button>

                        </div>

                    </div>

                </Col>

            </Row>

        </Container>
    );
};

export default Cart;