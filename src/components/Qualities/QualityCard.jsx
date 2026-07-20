import "./QualityCard.css"

export default function QualityCard({ icon, title, description }) {
    return (
        <div className="quality-card">
            <div className="quality-title">
                <img src={icon} alt="" />
                <h3>{title}</h3>
            </div>
            <p>{description}</p>
        </div>
    )
}