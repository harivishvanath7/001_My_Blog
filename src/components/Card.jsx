import '../styles/Card.css';

export default function Card(props) {
    return (
        <div>
            <h3>{props.name}</h3>
            <p>{props.para}</p>
            <img src={props.img} alt={props.img} />
        </div>
    );
}