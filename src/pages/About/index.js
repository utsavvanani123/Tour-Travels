function About() {
    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md mt- mb-24">
            <h2 className="text-3xl font-bold text-blue-600 mb-4">About Tour & Travels</h2>
            <p className="text-gray-700 mb-6">
                Welcome to <span className="font-semibold text-blue-500">Tour & Travels</span> – your trusted partner for unforgettable journeys!
                We specialize in crafting unique travel experiences, from breathtaking adventures to relaxing getaways.
            </p>
            <div className="mb-6">
                <h3 className="text-xl font-semibold text-blue-500 mb-2">Why Choose Us?</h3>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Expertly curated tours and packages</li>
                    <li>Personalized travel planning</li>
                    <li>24/7 customer support</li>
                    <li>Best price guarantee</li>
                    <li>Safe and secure bookings</li>
                </ul>
            </div>
            <div className="mb-6">
                <h3 className="text-xl font-semibold text-blue-500 mb-2">Our Mission</h3>
                <p className="text-gray-700">
                    To inspire and enable every traveler to explore the world with confidence, comfort, and joy.
                </p>
            </div>
            <div>
                <h3 className="text-xl font-semibold text-blue-500 mb-2">Contact Us</h3>
                <p className="text-gray-700">
                    Have questions or need help planning your next trip? <br />
                    <span className="font-semibold">Email:</span> info@tourtravels.com <br />
                    <span className="font-semibold">Phone:</span> +91 12345 67890
                </p>
            </div>
        </div>
    );
}

export default About;