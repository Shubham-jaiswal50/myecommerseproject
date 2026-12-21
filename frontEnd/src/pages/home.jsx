import axios from "axios"
import { useEffect, useState } from "react"
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import "../css/home.css"
import { FaHeart } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { useDispatch, useSelector } from "react-redux";
import { addtowislist } from "../createslice";

const Home = () => {
    const [data, Setdata] = useState([])



    const dispatch = useDispatch()
    const mydata = useSelector(state => state.mywislist.task)
    let cartlen = (mydata.length)




    const loaddata = async () => {
        let api = "http://127.0.0.1:8000/products/"
        const response = await axios.get(api)
        console.log(response.data)
        Setdata(response.data)
    }
    useEffect(() => {
        loaddata()

    }, [])

    const ans = data.map((key) => {
        const wishlistIds = mydata.map(item => item.id);
        console.log(wishlistIds)

        const isLiked = wishlistIds.includes(key.id);
        console.log(isLiked)
        return (
            <>




                <Card className="product-card">

                    <div className="image-container">
                        <Card.Img variant="top" src={key.image} />

                       
                        {isLiked ? (
                            <FaHeart
                                className="heart-icon liked"
                                onClick={() => { dispatch(addtowislist({ id: key.id, name: key.name, description: key.discription, image: key.image, price: key.price })) }} 
                            />
                        ) : (
                            <CiHeart
                                className="heart-icon"
                                onClick={() => { dispatch(addtowislist({ id: key.id, name: key.name, description: key.discription, image: key.image, price: key.price })) }} 
                            />
                        )}
                    </div>

                    <Card.Body>
                        <Card.Title>{key.name}</Card.Title>

                        <Card.Text>
                            {key.description}
                        </Card.Text>

                        <Card.Text>
                            ₹{key.price}
                        </Card.Text>
                    </Card.Body>

                </Card>


            </>
        )

    })


    return (
        <>


            <h1>Welcome to home</h1>
            <div className="product-container">
                {ans}

            </div>


        </>
    )
}
export default Home