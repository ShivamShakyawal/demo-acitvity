import "./ProductImg.css"

type props = {
    image: string
};
function ProductImg({image}: props): React.ReactElement {
    return(
        <>
            <div className="ProductImg">
                <img src={image} alt="product" />
            </div>
        </>
    );
}

export default ProductImg;