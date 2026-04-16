import "./ProductPrice.css"

type props = {
    productPrice: number;
    discountPrice:number;
}
function ProductPrice({discountPrice,productPrice}: props): React.ReactElement {
    return(
        <>
            <div className="ProductPrice">
                <span>
                    <h4>{discountPrice}</h4>
                    <h4>{productPrice}</h4>
                </span>
                
            </div>
        </>
    );
}

export default ProductPrice;