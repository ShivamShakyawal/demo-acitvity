import "./ProductList.css"
import Product from "./Product.tsx"


function ProductList() : React.ReactElement {
    return (
        <>
            <div className="ProductList">

               <div>
                    <Product />
               </div>
               
            </div>
        </>
    );
}

export default ProductList;