skillsLink.addEventListener('click', (e) => {
    e.preventDefault();
  
    if (skillsContent.classList.contains('active')) {
      skillsContent.classList.remove('active'); // Hide if already visible
    } else {
      skillsContent.innerHTML = `
        <h2>My Skills</h2>
        <div class="skill-item">
          <h3>Web Development</h3>
          <p>Proficient in HTML, CSS, JavaScript, and modern frameworks like React and Vue.js.</p>
        </div>
        <div class="skill-item">
          <h3>Graphic Design</h3>
          <p>Experienced in creating stunning visuals using tools like Adobe Photoshop and Illustrator.</p>
        </div>
        <div class="skill-item">
          <h3>UI/UX Design</h3>
          <p>Skilled in designing user-friendly interfaces and wireframes using Figma and Adobe XD.</p>
        </div>
        <div class="skill-item">
          <h3>Backend Development</h3>
          <p>Knowledgeable in backend technologies like Node.js, Express, and MongoDB.</p>
        </div>
      `;
      skillsContent.classList.add('active'); // Show the Skills content
    }
  });
  // Get the Contact Us link and content placeholder
const contactLink = document.getElementById('contact-link');
const contactContent = document.getElementById('contact-content');

// Add click event listener to the Contact Us link
contactLink.addEventListener('click', (e) => {
  e.preventDefault();

  if (contactContent.classList.contains('active')) {
    contactContent.classList.remove('active'); // Hide if already visible
  } else {
    contactContent.innerHTML = `
      <h2>Contact Us</h2>
      <form class="contact-form">
        <input type="text" name="name" placeholder="Your Name" required>
        <input type="email" name="email" placeholder="Your Email" required>
        <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    `;
    contactContent.classList.add('active'); // Show the Contact Us content
  }
});