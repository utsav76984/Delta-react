function printHello(){
    console.log("Hello, World!");
    console.log(Event);
}

export default function Button(button) {
    return (
      <>
      <button onClick={printHello}>Click me</button>
      </>
    );
}