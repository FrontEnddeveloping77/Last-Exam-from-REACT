// import { width } from '@fortawesome/free-solid-svg-icons/fa0';
import React, { useState, useEffect } from 'react';

const BookingForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        service: '',
        phone: '',
        date: '',
        time: '',
        note: ''
    });

    const [bookings, setBookings] = useState([]);

    const services = [
        'Hair Cut',
        'Hair Wash',
        'Hair Color',
        'Hair Shave',
        'Hair Straight',
        "Men's Facial",
        'Shampoo',
        'Wedding Style'
    ];

    useEffect(() => {
        const savedBookings = localStorage.getItem('barbershopBookings');
        if (savedBookings) {
            setBookings(JSON.parse(savedBookings));
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };


    const handleSubmit = (e) => {
        e.preventDefault();

        const newBooking = {
            ...formData,
            id: Date.now(),
            createdAt: new Date().toISOString()
        };

        console.log("TEST 1: Shakl ma'lumoti:", newBooking); // 👈 Tekshiramiz

        const updatedBookings = [...bookings, newBooking];

        console.log("TEST 2: Yangilangan ro'yxat:", updatedBookings); // 👈 Tekshiramiz

        setBookings(updatedBookings);

        try {
            localStorage.setItem('barbershopBookings', JSON.stringify(updatedBookings));
            console.log("TEST 3: Local Storage ga muvaffaqiyatli saqlandi!"); // 👈 Muammo yo'q
        } catch (error) {
            console.error("TEST 4: Local Storage xatosi:", error); // 👈 Xato bor
        }


        setFormData({
            name: '',
            email: '',
            service: '',
            phone: '',
            date: '',
            time: '',
            note: ''
        });

        alert('Booking successfully created!');
    };

    return (
        <div style={styles.container}>
            <div style={styles.formSection}>
                <div style={styles.imageSection}>
                    <div style={styles.imageOverlay}>
                    </div>
                </div>

                <div style={styles.formContainer}>
                    <form onSubmit={handleSubmit} style={styles.form}>
                        <div style={styles.row}>
                            <div style={styles.inputGroup}>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Name *"
                                    required
                                    style={styles.input}
                                />
                            </div>
                            <div style={styles.inputGroup}>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Email address *"
                                    required
                                    style={styles.input}
                                />
                            </div>
                        </div>

                        <div style={styles.row}>
                            <div style={styles.inputGroup}>
                                <select
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    required
                                    style={styles.select}
                                >
                                    <option value="">Select service*</option>
                                    {services.map((service, index) => (
                                        <option key={index} value={service}>
                                            {service}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div style={styles.inputGroup}>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Phone number *"
                                    required
                                    style={styles.input}
                                />
                            </div>
                        </div>

                        <div style={styles.row}>
                            <div style={styles.inputGroup}>
                                <input
                                    type="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    required
                                    style={styles.input}
                                />
                            </div>
                            <div style={styles.inputGroup}>
                                <input
                                    type="time"
                                    name="time"
                                    value={formData.time}
                                    onChange={handleChange}
                                    required
                                    style={styles.input}
                                />
                            </div>
                        </div>

                        <div style={styles.inputGroup}>
                            <textarea
                                name="note"
                                value={formData.note}
                                onChange={handleChange}
                                placeholder="Your Note *"
                                rows="4"
                                style={styles.textarea}
                            />
                        </div>

                        <button type="submit" style={styles.submitButton}>
                            Make an Appointment
                        </button>
                    </form>
                </div>
            </div>

            {/* {bookings.length > 0 && (
                <div style={styles.bookingsList}>
                    <h3 style={styles.bookingsTitle}>Your Bookings ({bookings.length})</h3>
                    <div style={styles.bookingsGrid}>
                        {bookings.map((booking) => (
                            <div key={booking.id} style={styles.bookingCard}>
                                <h4 style={styles.bookingName}>{booking.name}</h4>
                                <p style={styles.bookingDetail}>📧 {booking.email}</p>
                                <p style={styles.bookingDetail}>📞 {booking.phone}</p>
                                <p style={styles.bookingDetail}>✂️ {booking.service}</p>
                                <p style={styles.bookingDetail}>📅 {booking.date} at {booking.time}</p>
                                {booking.note && <p style={styles.bookingNote}>Note: {booking.note}</p>}
                            </div>
                        ))}
                    </div>
                </div>
            )} */}
        </div>
    );
};

const styles = {
    container: {
        minwidth: '100%',
        minHeight: '662px',
        backgroundColor: '#f9fafb',
        padding: '40px 0px',
    },
    formSection: {
        width: '100%',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'row',
        backgroundColor: 'white',
        overflow: 'hidden',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    },
    imageSection: {
        maxWidth: '608px',
        flex: '1',
        minHeight: '600px',
        backgroundImage: 'url(https://preview.colorlib.com/theme/hipstyle/img/reservation_bg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
    },
    imageOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    formContainer: {
        flex: '1',
        backgroundColor: '#2d3748',
        padding: '60px 50px',
    },
    form: {
        width: '100%',
    },
    row: {
        display: 'flex',
        gap: '20px',
        marginBottom: '25px',
    },
    inputGroup: {
        flex: '1',
    },
    input: {
        width: '100%',
        padding: '15px',
        backgroundColor: 'transparent',
        border: 'none',
        borderBottom: '2px solid #4a5568',
        color: 'white',
        fontSize: '16px',
        outline: 'none',
        transition: 'border-color 0.3s',
    },
    select: {
        width: '100%',
        padding: '15px',
        backgroundColor: 'transparent',
        border: 'none',
        borderBottom: '2px solid #4a5568',
        color: 'white',
        fontSize: '16px',
        outline: 'none',
        cursor: 'pointer',
        WebkitAppearance: 'none',
        MozAppearance: 'none',
        appearance: 'none',
    },
    textarea: {
        width: '100%',
        padding: '15px',
        backgroundColor: 'transparent',
        border: 'none',
        borderBottom: '2px solid #4a5568',
        color: 'white',
        fontSize: '16px',
        outline: 'none',
        resize: 'vertical',
        fontFamily: 'inherit',
    },
    submitButton: {
        backgroundColor: '#ef4444',
        color: 'white',
        padding: '15px 40px',
        border: 'none',
        borderRadius: '6px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
        marginTop: '20px',
        transition: 'background-color 0.3s',
    },
    bookingsList: {
        maxWidth: '1200px',
        margin: '40px auto 0',
        padding: '30px',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },
    bookingsTitle: {
        fontSize: '1.8rem',
        fontWeight: 'bold',
        color: '#1f2937',
        marginBottom: '20px',
    },
    bookingsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px',
    },
    bookingCard: {
        padding: '20px',
        backgroundColor: '#f9fafb',
        borderRadius: '8px',
        borderLeft: '4px solid #ef4444',
    },
    bookingName: {
        fontSize: '1.3rem',
        fontWeight: '600',
        color: '#1f2937',
        marginBottom: '10px',
    },
    bookingDetail: {
        color: '#4b5563',
        marginBottom: '5px',
        fontSize: '0.95rem',
    },
    bookingNote: {
        color: '#6b7280',
        fontSize: '0.9rem',
        marginTop: '10px',
        fontStyle: 'italic',
    },
};

export default BookingForm;