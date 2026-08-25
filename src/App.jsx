import "./App.css";

function App() {
  return (
    <>
      <nav className="navbar">
        <h2>🍴 Foodie</h2>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </div>
        <button className="nav-btn">Order Now</button>
      </nav>

      <section className="home" id="home">
        <div className="home-text">
          <p className="welcome">WELCOME TO FOODIE</p>
          <h1> Good Food <br /> <span>Good Mood</span></h1>
          <p> Enjoy delicious food made with fresh ingredients. We bring great taste and beautiful moments to your table. </p>
          <div className="home-buttons">
            <button className="main-btn">Order Food</button>
            <button className="outline-btn">View Menu</button>
          </div>
        </div>
        <div className="home-img">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
            alt="Food"
          />
        </div>
      </section>

      <section className="services" id="services">
        <div className="heading">
          <p>OUR SERVICES</p>
          <h2>What We Offer</h2>
        </div>
        <div className="service-box">
          <div className="service">
            <div className="icon">🍕</div>
            <h3>Fresh Food</h3>
            <p> Fresh and tasty food prepared with quality ingredients. </p>
          </div>

          <div className="service">
            <div className="icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p> Get your favorite food delivered quickly to your home. </p>
          </div>

          <div className="service">
            <div className="icon">👨‍🍳</div>
            <h3>Best Chefs</h3>
            <p> Our experienced chefs prepare every dish with care.</p>
          </div>

          <div className="service">
            <div className="icon">🥂</div>
            <h3>Events</h3>
            <p> Perfect place for birthdays, parties and special events.</p>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-img">
          <img
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80"alt="Restaurant"/>
        </div>

        <div className="about-text">
          <p className="welcome">ABOUT US</p>
          <h2> We Make Food <br /> With <span>Love</span></h2>
          <p>
            Foodie is a modern restaurant where you can enjoy
            delicious food in a comfortable environment.
          </p>
         <p>
            Our goal is simple — provide fresh food, great service
            and a memorable experience for every customer.
          </p>
          <div className="numbers">
            <div>
              <h3>10+</h3>
              <p>Years</p>
            </div>

            <div>
              <h3>50+</h3>
              <p>Food Items</p>
            </div>

            <div>
              <h3>10K+</h3>
              <p>Customers</p>
            </div>

          </div>
          <button className="main-btn">Read More</button>
        </div>
      </section>

      <section className="gallery" id="gallery">
        <div className="heading">
          <p>OUR GALLERY</p>
          <h2>Our Delicious Food</h2>
        </div>
        <div className="gallery-box">
          <div>
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80"
              alt="Pizza"
            />
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=700&q=80"
              alt="Pasta"
            />
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80"
              alt="Food"
            />
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=700&q=80"
              alt="Salad"
            />
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=700&q=80"
              alt="Restaurant"
            />
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80"
              alt="Restaurant"
            />
          </div>

        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-left">
          <p className="welcome">CONTACT US</p>
          <h2>
            Let's Have
            <br />
            <span>Something Delicious</span>
          </h2>

          <p>
            Want to book a table or have any questions?
            Contact us and we will be happy to help you.
          </p>

          <div className="contact-details">
            <p>📍 Gorakhpur, India</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ food@foodie.com</p>
          </div>
        </div>

        <form className="contact-form">
          <h2>Book a Table</h2>
          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <input
            type="tel"
            placeholder="Phone Number"
          />

          <input
            type="date"
          />

          <select>
            <option>Select Guests</option>
            <option>1 Person</option>
            <option>2 People</option>
            <option>3 People</option>
            <option>4 People</option>
            <option>5+ People</option>
          </select>

          <textarea
            placeholder="Your Message"
            rows="4"
          ></textarea>

          <button className="main-btn">
            Book Now
          </button>
        </form>
      </section>

      <footer>
        <div className="footer-box">
          <div>
            <h2>🍴 Foodie</h2>
            <p>
              Delicious food and great moments.
              Visit us and enjoy your favorite meals.
            </p>
          </div>

          <div>
            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#gallery">Gallery</a>
          </div>

          <div>
            <h3>Opening Hours</h3>

            <p>Monday - Friday</p>
            <p>10:00 AM - 10:00 PM</p>

            <p>Saturday - Sunday</p>
            <p>11:00 AM - 11:00 PM</p>
          </div>

          <div>
            <h3>Follow Us</h3>

            <p>Instagram</p>
            <p>Facebook</p>
            <p>Twitter</p>
          </div>

        </div>

        <div className="copyright">
          <p>© 2026 Foodie Restaurant. All Rights Reserved.</p>
        </div>

      </footer>

    </>
  );
}

export default App;