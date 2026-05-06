// 

export default function Price({ oldprice, newprice }) {
    let oldstyle = {
        textDecoration: "line-through",
        color: "red"
    }

    let styles = {
        backgroundcolor: "yellow",
        paddingtop: "5px",
        Height: '20px',

    }
    return (

        <div className="my-2" style={styles}>
            <span style={oldstyle}>{oldprice}</span>
            &nbsp;
            <span>{newprice}</span>
        </div>
    );
}