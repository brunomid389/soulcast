import eteh from "../assets/image/eteh.jpg"
export default function img(){
    return(<img src={eteh} alt="Banner Image" />)
}

export function overlay(){
    return(
        <div className="overlay">
            <h1> The Portfolio</h1>
            <p>Each project begins with a vision and ends with a brand or website that feels aligned and personal.</p>
            <br />
            <p>If this work resonates with you, it may be time for a brand and website that finally feels like you.</p>
            <button>LET'S DO THIS!</button>
        </div>
    )
}