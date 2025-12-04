import React from 'react'
import "./Contact.css"

const Contact = () => {
    return (
        <div>
            <div className="Blog-top">
                <h1>Contact Us</h1>
                <p>Home {'>>'} Contact us</p>
            </div>
            <div className="errorcard">
                <span>
                    <i class="fa-solid fa-circle-exclamation fa-3x" style={{ color: "#6c757d", justifySelf: "center", display: "flex" }}></i>
                    <h1 className='umarcontacth1'>A small problem... An error has occurred</h1>
                    <p className='umarcontactp'>Google Maps failed to load correctly on this page. For more technical information about this error, please consult the JavaScript console.</p>
                </span>
            </div>
            <h1 className='getintouch'>Get in Touch</h1>
            <span className='ghj'>
                <textarea className='dfg' placeholder="Enter Messgae"></textarea>
                <span className='ij'>
                    <span className='pkm'>
                        <i class="fa-regular fa-house" style={{ color: "#b6b6b6ff" }}></i>
                        <span>
                            <h2 className='umarcontacth2'>Buttonwood, California.</h2>
                            <p className='umarcontactpp'>Rosemead, CA 91770</p>
                        </span>
                    </span>
                    <span className='pkm'>
                        <i class="fa-regular fa-mobile" style={{ color: "#b6b6b6ff" }}></i>
                        <span>
                            <h2 className='umarcontacth2'>00 (440) 9865 562</h2>
                            <p className='umarcontactpp'>Mon to Fri 9am to 6pm</p>
                        </span>
                    </span>
                    <span className='pkm'>
                        <i class="fa-regular fa-message" style={{ color: "#b6b6b6ff" }}></i>
                        <span>
                            <h2 className='umarcontacth2'>support@colorlib.com</h2>
                            <p className='umarcontactpp'>Send us your query anytime!</p>
                        </span>
                    </span>
                </span>
            </span>
            <span className='dfc'>
                <input className='thesame' type="name" placeholder='Enter your name' />
                <input className='thesame' type="email" placeholder='Enter email address' />
            </span>

            <input className='nosame' type="text" placeholder='Enter Subject' />
            <br />
            <button className='csendbtn'>Send Message</button>
        </div>
    )
}

export default Contact