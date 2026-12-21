import { useSelector,useDispatch } from "react-redux"
import Button from 'react-bootstrap/Button';
import "../css/home.css"
import Card from 'react-bootstrap/Card';
import { addtocart } from "../createslice";

const Wislist=()=>{
    let data=useSelector(state=>state.mywislist.task)
    let Qty=useSelector(state=>state.mywislist.qty)
   
    console.log(data)
     const dispatch =useDispatch()
    const ans= data.map((key)=>{
        return(
            <>
             <Card className="product-card">

<div className="image-container">
    <Card.Img variant="top" src={key.image} />

   
   
</div>

<Card.Body>
    <Card.Title>{key.name}</Card.Title>

    <Card.Text>
        {key.description}
    </Card.Text>

    <Card.Text>
        ₹{key.price}
    </Card.Text>
    <Button variant="primary"   onClick={()=>{dispatch(addtocart({ id: key.id, name: key.name, description: key.discription, image: key.image, price: key.price,qty:1}))}}>add to bag</Button>
</Card.Body>

</Card>
</>
        )
       

    })
    


    
    return(
        <>
        <div className="product-container">
                {ans}

            </div>

        </>
    )
}
export default Wislist