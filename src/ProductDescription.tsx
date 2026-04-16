import "./ProductDescription.css"

type props = {
    productDescription: string
};
function ProductDescription({productDescription}: props): React.ReactElement {
    return(
        <>
            <div className="ProductDescription">
                    <h4>{productDescription}</h4>
            </div>
        </>
    );
}

export default ProductDescription;