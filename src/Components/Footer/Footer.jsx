import React from "react";
import "./footer.css";


function Footer() {
    return (
        <div>
            <footer className="footer">
                <div className="abou">
                    <h2>About Us</h2><br /><br />
                    <p>Do you want to be even more successful? Learn to love learning and growth. The more effort you put into improving your skills, the bigger the payoff you will get. Realize that things <br /><br />The more effort you put into improving your skills, the bigger the stil now</p>
                </div>
                <div className="con">
                    <h2>Contact us</h2><br /><br />
                    <div className="los">
                        <p><span className="lo">Los angeles, United State <br /></span> <br />659, Rocky beach bullevard, <br /> santa monica, Rocky beach, <br /> USA. <br /><br />
                            <span className="num">+44 6532 986 652</span><br /><br /> Mon to Fri 9am to 6pm</p>
                    </div>
                </div>
                <div className="new">
                    <h2>Newsletter</h2><br /><br />
                    <p>Stay updated with our latest trends The more effort <br /> you put into improving your skills, the bigger the <br /> payoff you will get realize that things.</p><br /><br />
                    <div className="in">
                        <input type="text" placeholder="      Your Email Address" />
                        <div className="ch">
                            <p>▶</p>
                        </div>
                    </div>
                </div>
            </footer>
            <div className="footer1">
                <p>Copyright ©2025 All rights reserved | This template is made with  by <span className="col">Colorlib</span></p>
            </div>
        </div>
    );
}

export default Footer;
