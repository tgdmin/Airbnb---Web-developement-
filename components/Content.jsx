export default function Content(props) {
    return(
        <div className="place">
            <img id="place-img" src={props.image} alt={props.altText} />
            <h4 id="place-title">{props.title}</h4>
            <p id="place-des">{props.description}</p>
            <p id="place-price">
            <span style={{ fontWeight: "bold" }}>{props.price}</span> per night
            </p>
        </div>
    )
}