import React, { useState } from 'react';
import './Elements.css';
import elements from '../../Assets/Elements-page.png'
import america from '../../Assets/america.png'
import australia from '../../Assets/australia.png'
import canada from '../../Assets/canada.png'
import china from '../../Assets/china.png'
import england from '../../Assets/england.png'
import italia from '../../Assets/iyalia.png'
import japan from '../../Assets/japan.png'
import Newdesign1 from '../../Assets/Newdesign1.png'
import Newdesign2 from '../../Assets/NewDesign2.png'
import Newdesign3 from '../../Assets/NewDesign3.png'
import Newdesign4 from '../../Assets/Newdesign4.png'
import Newdesign5 from '../../Assets/Newdesign5.png'
import Newdesign6 from '../../Assets/Newdesign6.png'
import Newdesign7 from '../../Assets/Newdesign7.png'
import Newdesign8 from '../../Assets/Newdesign8.png'

const RoadmapPage = () => {
    const [switches, setSwitches] = useState({
        switch1: false,
        switch2: true,
        switch3: false,
        switch4: false,
        switch5: false
    });

    const toggleSwitch = (name) => {
        setSwitches(prev => ({
            ...prev,
            [name]: !prev[name]
        }));
    };
    return (
        <div>
            <div className="Blog-top">
                <h1>Elements</h1>
                <p>Home {'>>'} Elements</p>
            </div>
            <div className="roadmap-container">
                <section className="section text-sample">
                    <h2 className="section-title">Text Sample</h2>
                    <p className="text-content">
                        Frexy revolutionary art thevelop{' '}
                        <span className="highlight"> <b>Team</b></span> cutting edge
                        development plans turned and expanded the spread of new creative transformers. They integrated
                        large scale web services, analytics <sup className='highlight'>Panels</sup>, and dynamic tools for targeted SEO and product
                        offerings. Within a <sub className='highlight'>Crucial</sub> turning point, they leveraged ML-powered <del className='highlight'>Algorithms</del> to automate
                        <u className='highlight'>Content</u> delivery and user engagement Strategies.
                    </p>
                    <p className="text-content">
                        Revolutionary development approaches also introduced innovative technical implementations to
                        maximize workflow efficiency. Teams coordinated using modern collaboration tools, distributed
                        architectures enabling a unified application ecosystem and overall soft tools and workflow
                        operational records to ensure that robust testing helps streamline objective vision.
                    </p>
                </section>

                <section className="section buttons-section">
                    <h2 className="section-title">Sample Buttons</h2>

                    <div className="button-row">
                        <span className="button-label">Default</span>
                        <button className="btn btn-primary">Primary</button>
                        <button className="btn btn-info">Info</button>
                        <button className="btn btn-success">Success</button>
                        <button className="btn btn-warning">Warning</button>
                        <button className="btn btn-danger">Danger</button>
                        <button className="btn-disable">Disable</button>
                        <button className="btn-link">Links</button>
                    </div>

                    <div className="button-row">
                        <span className="button-label">Outline</span>
                        <button className="btn btn-outline-primary">Primary</button>
                        <button className="btn btn-outline-info">Info</button>
                        <button className="btn btn-outline-success">Success</button>
                        <button className="btn btn-outline-warning">Warning</button>
                        <button className="btn btn-outline-danger">Danger</button>
                        <button className="btn-disable">Disable</button>
                        <button className="btn-link">Links</button>
                    </div>

                    <div className="button-row">
                        <span className="button-label">Rounded</span>
                        <button className="btn btn-primary btn-rounded">Primary</button>
                        <button className="btn btn-info btn-rounded">Info</button>
                        <button className="btn btn-success btn-rounded">Success</button>
                        <button className="btn btn-warning btn-rounded">Warning</button>
                        <button className="btn btn-danger btn-rounded">Danger</button>
                        <button className="btn-disable">Disable</button>
                        <button className="btn-link">Links</button>
                    </div>

                    <div className="button-row">
                        <span className="button-label">Outline</span>
                        <button className="btn btn-outline-primary btn-rounded">Primary</button>
                        <button className="btn btn-outline-info btn-rounded">Info</button>
                        <button className="btn btn-outline-success btn-rounded">Success</button>
                        <button className="btn btn-outline-warning btn-rounded">Warning</button>
                        <button className="btn btn-outline-danger btn-rounded">Danger</button>
                        <button className="btn-disable">Disable</button>
                        <button className="btn-link">Links</button>
                    </div>

                    <div className="button-row">
                        <span className="button-label">Flat</span>
                        <button className="btn btn-primary btn-flat">Primary</button>
                        <button className="btn btn-info btn-flat">Info</button>
                        <button className="btn btn-success btn-flat">Success</button>
                        <button className="btn btn-warning btn-flat">Warning</button>
                        <button className="btn btn-danger btn-flat">Danger</button>
                    </div>

                    <div className="button-row">
                        <span className="button-label">Special</span>
                        <button className="btn btn-danger">Download</button>
                        <button className="btn btn-info">About</button>
                        <button className="btn btn-danger">Contact</button>
                        <button className="btn btn-info">Search</button>
                        <button className="btn btn-danger">Report</button>
                    </div>

                    <div className="button-row">
                        <span className="button-label"></span>
                        <button className="btn btn-outline-danger btn-rounded">Download</button>
                        <button className="btn btn-outline-info btn-rounded">About</button>
                        <button className="btn btn-outline-danger btn-rounded">Contact</button>
                        <button className="btn btn-outline-info btn-rounded">Search</button>
                        <button className="btn btn-outline-danger btn-rounded">Report</button>
                    </div>
                </section>

                <section className="section aligned-section">
                    <div className="aligned-grid">
                        <div className="aligned-item">
                            <h2 className="section-title">Left Aligned</h2>
                            <div className="content-flex">
                                <img src={elements} alt="Sample" className="content-image" />
                                <div className="content-text">
                                    <p>
                                        Recently, the software development teams utilize modern infrastructures implementing several
                                        practical tools through the process of the iterating road for scalable infrastructure
                                        services. As a result of their coordinated collaboration, the technical implementations and
                                        best practices of the field proved to be successful endeavours for testing and user testing
                                        engagement.
                                    </p>
                                    <p>
                                        Complex workflows and processing infrastructures within both developer circles and
                                        stakeholder feedback demonstrated actual and deep understanding within both traditional and
                                        modern frameworks already widely operational in modern testing approaches.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="aligned-item">
                            <h2 className="section-title text-right">Right Aligned</h2>
                            <div className="content-flex">
                                <div className="content-text text-right">
                                    <p>
                                        Development teams actively implementing several modern approaches focusing on establishing
                                        infrastructural models and powerful API services. The main powerful results occurred by their
                                        structured approach implementing carefully dedicated software performance and database
                                        implementations based on real user feedback.
                                    </p>
                                    <p>
                                        When coordinating at infrastructural models, development teams performed highly scalable
                                        implementations with critical performance targets and deep implementations.
                                    </p>
                                </div>
                                <img src={elements} alt="Sample" className="content-image" />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="section definition-section">
                    <h2 className="section-title">Definition</h2>
                    <div className="definition-grid">
                        <div className="definition-item">
                            <h3 className="definition-title">Definition 01</h3>
                            <p>
                                Recently, the software development team's extensive tooling infrastructure development and
                                operational scalable testing modules were designed carefully following best practice guidelines
                                according to performance and monitoring.
                            </p>
                        </div>
                        <div className="definition-item">
                            <h3 className="definition-title">Definition 02</h3>
                            <p>
                                When the software teams collaborative efforts were successfully monitoring integrating robust
                                architectural tools and methodologies at the core of the best production environment.
                            </p>
                        </div>
                        <div className="definition-item">
                            <h3 className="definition-title">Definition 03</h3>
                            <p>
                                With development strategies ensuring substantial proper database architectural design modeling
                                supporting enhanced user experience throughout their iterative process and at scale.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="section blockquote-section">
                    <h2 className="section-title">Block Quotes</h2>
                    <blockquote className="blockquote">
                        <p>
                            "Recently, the US Federal government issued a whole million specifications through an open
                            framework in Brazil's largest economic developmental initiative during 17 months of national
                            deployment. After multiple testing phases, their dedicated software and infrastructure teams
                            successfully launched major platform overhauls and produced several technical documentation
                            frameworks to ensure sustainability."
                        </p>
                        <p>
                            "Infrastructure coordination teams have created various testing scenarios, using powerful
                            analytics platforms including automated deployment sequences and staged rollout strategies."
                        </p>
                        <p>
                            "Software development roadmaps focused on systematic implementation with measurable milestones
                            throughout the testing and deployment workflow."
                        </p>
                    </blockquote>
                </section>

                <section className="section table-section">
                    <h2 className="section-title">Table</h2>
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>COUNTRIES</th>
                                    <th>VISITS</th>
                                    <th>PERCENTAGES</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>01</td>
                                    <td>
                                        <span className="flag"><img src={canada} alt="" /></span> Canada
                                    </td>
                                    <td>2589</td>
                                    <td>
                                        <div className="progress-bar">
                                            <div className="progress-fill progress-red" style={{ width: '75%' }}></div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>02</td>
                                    <td>
                                        <span className="flag"><img src={china} alt="" /></span> China
                                    </td>
                                    <td>3359</td>
                                    <td>
                                        <div className="progress-bar">
                                            <div className="progress-fill progress-red" style={{ width: '85%' }}></div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>03</td>
                                    <td>
                                        <span className="flag"><img src={england} alt="" /></span> England
                                    </td>
                                    <td>4159</td>
                                    <td>
                                        <div className="progress-bar">
                                            <div className="progress-fill progress-green" style={{ width: '65%' }}></div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>04</td>
                                    <td>
                                        <span className="flag"><img src={america} alt="" /></span> Deutsch
                                    </td>
                                    <td>2589</td>
                                    <td>
                                        <div className="progress-bar">
                                            <div className="progress-fill progress-cyan" style={{ width: '55%' }}></div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>05</td>
                                    <td>
                                        <span className="flag"><img src={australia} alt="" /></span> Australia
                                    </td>
                                    <td>2359</td>
                                    <td>
                                        <div className="progress-bar">
                                            <div className="progress-fill progress-blue" style={{ width: '90%' }}></div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>06</td>
                                    <td>
                                        <span className="flag"><img src={japan} alt="" /></span> South Japan
                                    </td>
                                    <td>1959</td>
                                    <td>
                                        <div className="progress-bar">
                                            <div className="progress-fill progress-purple" style={{ width: '70%' }}></div>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>07</td>
                                    <td>
                                        <span className="flag"><img src={italia} alt="" /></span> Italia
                                    </td>
                                    <td>1589</td>
                                    <td>
                                        <div className="progress-bar">
                                            <div className="progress-fill progress-yellow" style={{ width: '45%' }}></div>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <div className="page-container">
                    <section className="image-gallery">
                        <h3 className="gallery-title">Image Gallery</h3>
                        <div className="gallery-grid">
                            <img src={Newdesign1} alt="Gallery 1" className="gallery-item" />
                            <img src={Newdesign2} alt="Gallery 2" className="gallery-item" />
                            <img src={Newdesign3} alt="Gallery 3" className="gallery-item" />
                            <img src={Newdesign4} alt="Gallery 4" className="gallery-item" />
                            <img src={Newdesign5} alt="Gallery 5" className="gallery-item" />
                            <img src={Newdesign6} alt="Gallery 6" className="gallery-item" />
                            <img src={Newdesign7} alt="Gallery 7" className="gallery-item" />
                            <img src={Newdesign8} alt="Gallery 8" className="gallery-item" />
                        </div>
                    </section>

                    <div className="lists-container">
                        <div className="list-section">
                            <h3 className="list-header">Image Gallery</h3>
                            <h2 className="list-title">Unordered List</h2>
                            <p className="list-subtitle">Tickets</p>
                            <p className="list-subtitle">This is header 01</p>
                            <p className="list-subtitle">This is header 02</p>
                            <ul className="custom-list">
                                <li><span className="list-icon">✓</span> For Unlimited QR/ Vcard Categories Usage</li>
                                <li><span className="list-icon">✓</span> For 20% More Limits Unlimited QR/ Vcard Uploads</li>
                                <li><span className="list-icon">✓</span> Unlimited Subdomain Limitations</li>
                                <li><span className="list-icon">✓</span> Subdomain QR/ Code Limitations</li>
                                <li><span className="list-icon">✓</span> Redirect QR/ Scheduled Important to build SQL</li>
                                <li><span className="list-icon">✓</span> Multi-Language/ Time-Based Unload SQL</li>
                                <li><span className="list-icon">✓</span> Redirecting and Uploading Scan Complete</li>
                            </ul>
                        </div>

                        <div className="list-section">
                            <h3 className="list-header">Ordered List</h3>
                            <p className="list-subtitle">Tickets</p>
                            <ul className="custom-list">
                                <li><span className="list-icon">01</span> For Unlimited QR/ Vcard Categories Usage</li>
                                <li><span className="list-icon">02</span> For 20% More Limits Unlimited QR/ Vcard Uploads</li>
                                <li><span className="list-icon">03</span> Unlimited Subdomain Limitations</li>
                                <li><span className="list-icon">04</span> Subdomain QR/ Code Limitations</li>
                                <li><span className="list-icon">05</span> Redirect QR/ Scheduled Important to build SQL</li>
                                <li><span className="list-icon">06</span> Multi-Language/ Time-Based Unload SQL</li>
                                <li><span className="list-icon">07</span> Redirecting and Uploading Scan Complete</li>
                            </ul>
                        </div>
                    </div>

                    <div className="form-container">
                        <div className="form-column">
                            <h2 className="form-title">Form Element</h2>

                            <div className="form-group">
                                <label className="form-label">First Name</label>
                                <input type="text" className="form-input" placeholder="First Name" />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Last Name</label>
                                <input type="text" className="form-input" placeholder="Last Name" />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <input type="email" className="form-input" placeholder="Email" />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Your Address</label>
                                <input type="text" className="form-input" placeholder="Your Address" />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Address</label>
                                <select className="form-select">
                                    <option>Choose...</option>
                                    <option>Address 1</option>
                                    <option>Address 2</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">State</label>
                                <select className="form-select">
                                    <option>Choose...</option>
                                    <option>State 1</option>
                                    <option>State 2</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Country</label>
                                <select className="form-select">
                                    <option>Choose...</option>
                                    <option>Country 1</option>
                                    <option>Country 2</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Message</label>
                                <textarea className="form-textarea" placeholder="Your message..."></textarea>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Primary Color</label>
                                <input type="text" className="form-input" placeholder="Primary Color" />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Accent Color</label>
                                <input type="text" className="form-input" placeholder="Accent Color" />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Secondary Color</label>
                                <input type="text" className="form-input" placeholder="Secondary Color" />
                            </div>
                        </div>

                        <div className="form-column">
                            <h2 className="form-title">Switches</h2>

                            <div className="switches-section">
                                <div className="switch-item">
                                    <span className="switch-label">01. Startup Switch</span>
                                    <div
                                        className={`switch-toggle ${switches.switch1 ? 'active' : ''}`}
                                        onClick={() => toggleSwitch('switch1')}
                                    >
                                        <div className="switch-circle"></div>
                                    </div>
                                </div>

                                <div className="switch-item">
                                    <span className="switch-label">
                                        02. Primary Color Switch
                                        <span className="color-dot color-red"></span>
                                    </span>
                                    <div
                                        className={`switch-toggle ${switches.switch2 ? 'active' : ''}`}
                                        onClick={() => toggleSwitch('switch2')}
                                    >
                                        <div className="switch-circle"></div>
                                    </div>
                                </div>

                                <div className="switch-item">
                                    <span className="switch-label">
                                        03. Confirm Color Switch
                                        <span className="color-dot color-cyan"></span>
                                    </span>
                                    <div
                                        className={`switch-toggle ${switches.switch3 ? 'active' : ''}`}
                                        onClick={() => toggleSwitch('switch3')}
                                    >
                                        <div className="switch-circle"></div>
                                    </div>
                                </div>

                                <div className="switch-item">
                                    <span className="switch-label">04. Disabled Switch</span>
                                    <div className="switch-toggle">
                                        <div className="switch-circle"></div>
                                    </div>
                                </div>

                                <div className="switch-item">
                                    <span className="switch-label">05. Disabled Switch active</span>
                                    <div className="switch-toggle">
                                        <div className="switch-circle"></div>
                                    </div>
                                </div>
                            </div>

                            <div className="checkradio-section">
                                <h2 className="form-title">CheckBoxes</h2>
                                <div className="checkradio-grid">
                                    <div className="checkradio-item">
                                        <p className="checkradio-title">01. Sample CheckBox</p>
                                        <label className="checkradio-label">
                                            <input type="checkbox" />
                                            Sample Checkbox
                                        </label>
                                    </div>

                                    <div className="checkradio-item">
                                        <p className="checkradio-title">02. Primary Color Checkbox</p>
                                        <label className="checkradio-label">
                                            <input type="checkbox" />
                                            Primary Checkbox <span className="color-dot color-red"></span>
                                        </label>
                                    </div>

                                    <div className="checkradio-item">
                                        <p className="checkradio-title">03. Confirm Color Switch</p>
                                        <label className="checkradio-label">
                                            <input type="checkbox" />
                                            Confirm Checkbox <span className="color-dot color-cyan"></span>
                                        </label>
                                    </div>

                                    <div className="checkradio-item">
                                        <p className="checkradio-title">04. Disabled Checkbox</p>
                                        <label className="checkradio-label">
                                            <input type="checkbox" disabled />
                                            Disabled Checkbox
                                        </label>
                                    </div>

                                    <div className="checkradio-item">
                                        <p className="checkradio-title">05. Disabled Checkbox active</p>
                                        <label className="checkradio-label">
                                            <input type="checkbox" checked disabled />
                                            Disabled Checkbox
                                        </label>
                                    </div>
                                </div>
                            </div>

                            <div className="checkradio-section">
                                <h2 className="form-title">Radios</h2>
                                <div className="checkradio-grid">
                                    <div className="checkradio-item">
                                        <p className="checkradio-title">01. Sample radio</p>
                                        <label className="checkradio-label">
                                            <input type="radio" name="sample" />
                                            Sample radio
                                        </label>
                                    </div>

                                    <div className="checkradio-item">
                                        <p className="checkradio-title">02. Primary Color radio</p>
                                        <label className="checkradio-label">
                                            <input type="radio" name="primary" />
                                            Confirm radio <span className="color-dot color-red"></span>
                                        </label>
                                    </div>

                                    <div className="checkradio-item">
                                        <p className="checkradio-title">03. Confirm Color radio</p>
                                        <label className="checkradio-label">
                                            <input type="radio" name="confirm" />
                                            Confirm radio <span className="color-dot color-blue"></span>
                                        </label>
                                    </div>

                                    <div className="checkradio-item">
                                        <p className="checkradio-title">04. Disabled radio</p>
                                        <label className="checkradio-label">
                                            <input type="radio" disabled />
                                            Disabled radio
                                        </label>
                                    </div>

                                    <div className="checkradio-item">
                                        <p className="checkradio-title">05. Disabled radio active</p>
                                        <label className="checkradio-label">
                                            <input type="radio" checked disabled />
                                            Disabled radio
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default RoadmapPage;