import eteh from "../assets/image/eteh.jpg"
export default function img2(){
    return(<img src={eteh} alt="Banner Image" />)
}

export function overlay2(){
    return(
        <div className="overlay">
            <h1>Feeling ALigned With What You See?</h1>
            <p>If this feels like a fit, let’s connect!</p>
            <br />
            <button>GET IN TOUCH</button>
        </div>
    )
}