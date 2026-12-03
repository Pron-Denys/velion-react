import "./Footer.css"
import SelectLanguage from "./SelectLanguage";

function Footer() {
    return (
        <footer className="netflix-footer">
        <div className="footer-container">
            <p className="footer-top">
                <a href="#">Questions? Contact us.</a>
            </p>

            <div className="footer-links">
                <ul>
                    <li><a href="#">FAQ</a></li>
                    <li><a href="#">Investor Relations</a></li>
                    <li><a href="#">Ways to Watch</a></li>
                    <li><a href="#">Corporate Information</a></li>
                    <li><a href="#">Legal Notices</a></li>
                </ul>

                <ul>
                    <li><a href="#">Help Centre</a></li>
                    <li><a href="#">Jobs</a></li>
                    <li><a href="#">Terms of Use</a></li>
                    <li><a href="#">Contact Us</a></li>
                    <li><a href="#">Only on Netflix</a></li>
                </ul>

                <ul>
                    <li><a href="#">Account</a></li>
                    <li><a href="#">Redeem gift cards</a></li>
                    <li><a href="#">Privacy</a></li>
                    <li><a href="#">Speed Test</a></li>
                    <li><a href="#">Advert choices</a></li>
                </ul>

                <ul>
                    <li><a href="#">Media Centre</a></li>
                    <li><a href="#">Buy gift cards</a></li>
                    <li><a href="#">Cookie Preferences</a></li>
                    <li><a href="#">Legal Guarantee</a></li>
                </ul>
            </div>
            <SelectLanguage />
            <p className="footer-country">Netflix Sweden</p>
        </div>
    </footer>
    )
}

export default Footer;