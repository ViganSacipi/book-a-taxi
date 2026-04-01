import { useState } from "react";

function Booking() {
    const [form, setForm] = useState({
        name: "",
        pickup: "",
        dropoff: "",
        service: "",
    });

    const [errors, setErrors] = useState({});

    function validate() {
        const newErrors = {};

        if (!form.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!form.pickup.trim()) {
            newErrors.pickup = "Pickup location is required";
        }

        if (!form.dropoff.trim()) {
            newErrors.dropoff = "Dropoff location is required";
        }

        if (!form.service) {
            newErrors.service = "Please select a service";
        }

        return newErrors;
    }

    function handleSubmit(event) {
        event.preventDefault();
        const validationErrors = validate();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        alert("Ride booked successfully!");
        setForm({
            name: "",
            pickup: "",
            dropoff: "",
            service: "",
        });
        setErrors({});
    }

    function handleChange(event) {
        const { name, value } = event.target;
        setForm({ ...form, [name]: value });
    }

    return (
        <div className="container">
            <h1>Book a Ride</h1>

            <form onSubmit={handleSubmit} className="booking-form">
                <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={handleChange}
                />
                {errors.name && <p className="error">{errors.name}</p>}

                <input
                    type="text"
                    name="pickup"
                    placeholder="Pickup Location"
                    value={form.pickup}
                    onChange={handleChange}
                />
                {errors.pickup && <p className="error">{errors.pickup}</p>}

                <input
                    type="text"
                    name="dropoff"
                    placeholder="Dropoff Location"
                    value={form.dropoff}
                    onChange={handleChange}
                />
                {errors.dropoff && <p className="error">{errors.dropoff}</p>}

                <select name="service" value={form.service} onChange={handleChange}>
                    <option value="">Select Service</option>
                    <option value="standard">Standard Ride</option>
                    <option value="airport">Airport Transfer</option>
                    <option value="luxury">Luxury Ride</option>
                </select>
                {errors.service && <p className="error">{errors.service}</p>}

                <button type="submit">Book Ride</button>
            </form>
        </div>
    );
}

export default Booking;