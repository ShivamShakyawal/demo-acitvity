import "./Product.css"
import ProductName from "./ProductName.tsx"
import ProductImg from "./ProductImg.tsx"
import ProductDescription from "./ProductDescription.tsx"
import ProductPrice from "./ProductPrice.tsx"

import mouse from "./assets/mouse.png";
import pencil from "./assets/pencil.png";
import keyboard from "./assets/keyboard.png";
import wireless from "./assets/wirelessMouse.png";


function Product(): React.ReactElement {
    return(
        <>
            <div className="Product">

                <div className="product1">
                    <ProductName productName="LongiTech MX Master 3S" />
                    <ProductImg  image={mouse}/>
                    <ProductDescription productDescription="8000 DPI"/>
                    <ProductDescription productDescription="5 Programmable Buttons" />
                    <ProductPrice discountPrice={11000} productPrice={8000} />
                </div>

                <div className="product2">
                    <ProductName productName="Apple Pencil (2nd Gen)" />
                    <ProductImg image={pencil} />
                    <ProductDescription productDescription="Intutive Touch Surface"/>
                    <ProductDescription productDescription="Designed for ipad Pro" />
                    <ProductPrice discountPrice={10000} productPrice={9199} />
                </div>

                <div className="product3">
                    <ProductName productName="Zebronics" />
                    <ProductName productName="Zeb-Transformer" />
                    <ProductImg image={keyboard} />
                    <ProductDescription productDescription="Intutive Touch Surface"/>
                    <ProductDescription productDescription="Designed for ipad Pro" />
                    <ProductPrice discountPrice={7000} productPrice={5000} />
                </div>

                <div className="product4">
                    <ProductName productName="Portonics Tod 23" />
                    <ProductName productName="Wireless Mouse" />
                    <ProductImg image={wireless} />
                    <ProductDescription productDescription="8000 DPI"/>
                    <ProductDescription productDescription="5 Programmable Buttons" />
                    <ProductPrice discountPrice={5000} productPrice={3000} />
                </div>
                
            </div>
        </>
    );
}

export default Product;