import "./Product.css";
import Price from "./Price";

function Product({ title, idx }) {

  let oldprice = ['$1000', '$2000', '$3000', '$4000'];
  let newprice = ['$800', '$1500', '$2500', '$3500'];
  let description = [
    ["Lorem", "ipsum"],
    ["dolor", "sit amet"],
    ["consectetur", "adipisicing elit"],
    ["Voluptas", "voluptate"]
  ];

  return (
    <div className="Product">
      <h4>{title}</h4>
      <p>{description[idx][0]}</p>
      <p>{description[idx][1]}</p>

      <Price oldprice={oldprice[idx]} newprice={newprice[idx]} />
      
    </div>
  );
}

export default Product;