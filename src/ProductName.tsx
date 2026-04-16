import "./ProductName.css"

type props = {
    productName: string
};
function ProductName({productName}: props): React.ReactElement {
    return(
        <>
            <div className="ProductName">
                <h4>{productName}</h4>
            </div>
        </>
    );
}

export default ProductName;