import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCoffee , faShoppingCart} from '@fortawesome/free-solid-svg-icons'
import './Product.css'

const Product = (props) => {
    // console.log(props.product.name);
    // console.log(props);
    const { img, name, seller, price, stock} = props.product
    return (
        <div className='product'>
            {/* <h1>This is Product</h1> */}
            <div>
                {/* <img src={props.product.img} alt="" srcset="" /> */}
                <img src={img} alt="" srcset="" />
            </div>
            <div>
                {/* <h4>{props.product.name}</h4> */}
                <h4 className='product-name'>{name}</h4>
                <br />
                <p><small>by: {seller}</small></p>
                <p>${price}</p>
                <br />
                <p><small>only {stock} left in a stock - Order soon</small></p>
                {/* <button onClick={props.clicked(props.product)} className='main-button'><FontAwesomeIcon icon={faShoppingCart} /> Add to cart</button> */}
                <button onClick={() => props.handelAddProduct(props.product)} className='main-button'><FontAwesomeIcon icon={faShoppingCart} /> Add to cart</button>
            </div>
        </div>
    );
};

export default Product;