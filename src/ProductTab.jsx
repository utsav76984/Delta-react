import Product from "./Product";

function ProductTab() {
  let style ={
    display:"flex",
    flexwrap:"wrap",
    gap:"20px"
  }
  return (
    <div style={style}>
  
      <Product title="LOgitech master" idx={0}/>
      <Product title="apple pancil" idx={1}/>
      <Product title="samsung galaxy" idx={2}/>
      <Product title="petronics" idx={3}/>
    </div>
  );
}

export default ProductTab;