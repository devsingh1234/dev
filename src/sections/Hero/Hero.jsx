import ASCIIText from '../../components/ASCIIText/ASCIIText';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="ascii-container">
                <ASCIIText
                    text="DIVYANSH"
                    asciiFontSize={5}
                    textFontSize={100}
                    textColor="#fdf9f3"
                    planeBaseHeight={5}
                    enableWaves={true}
                />
            </div>
            <div className="hero-overlay">
                <h2 className="hero-subtitle">Innovative Developer & ASCII Art Enthusiast</h2>
            </div>
        </section>
    );
};

export default Hero;
