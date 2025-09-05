import React from 'react'

const Contact = () => {

  const handleFormSubmit = (e) => {
    e.preventDefault(); // page reload hone se roke

    const formData = new FormData(e.target); // form ke data ko lena
     const formInputData = Object.fromEntries(formData.entries());
      // console.log("Stored Data:", formInputData);                
  };

  return (
    <section className="section-contact">
      <h2 className="container-title">Contact Us</h2>
         
      <div className="contact-wrapper container">
       
        <form onSubmit={handleFormSubmit}>
          <input 
            type="text" 
            className="form-control"
            required
            autoComplete='false'
            placeholder='Enter the name'
            name='username'
          />
           
          <input 
            type="email"
            className="form-control"
            required
            autoComplete='false'
            placeholder='Enter the email'
            name='email'
          />
          
          {/* ✅ rows instead of row */}
          <textarea 
            name="message" 
            rows="10"
            className="form-control"
            required
            autoComplete='false'
            placeholder='Enter the message'
          ></textarea>
          
          <button type='submit'>Send</button>
        </form>
      </div>
    </section>
  )
}

export default Contact
