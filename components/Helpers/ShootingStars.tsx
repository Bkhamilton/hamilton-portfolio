import "./ShootingStars.css";

export default function ShootingStars() {
    return (
        <div aria-hidden="true" className="shooting-stars">
            {[18, 69, 42, 93, 55, 115, 31, 81, 103].map((x, i) => (
                <span key={x} style={{
                    left: x + "%",
                    animationDelay: i * 0.14 + "s",
                    animationDuration: 1.1 + (i % 3) * 0.22 + "s",
                }} />
            ))}
        </div>
    );
}
