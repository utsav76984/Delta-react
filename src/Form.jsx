function handleSubmit(e){
    e.preventDefault();
    alert("form submitted")
}

export default function form(){
    return(
        <>

        <h1>form</h1>
        <form onSubmit={handleSubmit}>
            <input placeholder="write something"/>
            <input type="submit" value="Submit" />
        </form>
        </>
    )
}