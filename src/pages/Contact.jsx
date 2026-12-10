import { useState } from "react"

function Contact() {
const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
})

const handleChange = (e) => {
    setFormData(previous => ({
        ...previous, [e.target.name] : e.target.value
    }))
}

const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Form Submitted, Please Check Console")
}

    return(
        <div style={{
            backgroundImage: "url(https://media.istockphoto.com/id/2152882524/photo/multicolored-ice-cream-cones-and-fruits-shot-from-above-on-gray-background.jpg?s=612x612&w=0&k=20&c=H-bC1WxA7xgjUZ1itNayneqW-D1HGMRbywVRyyCKsUo=)", backgroundRepeat: "no-repeat", backgroundSize: "cover"
        }}>
            <div className="d-flex justify-content-center align-items-center vh-100">
                <div className="card p-3 shadow-lg bg-danger-subtle">
                    
                        <h2>Contact</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                             <label className="form-label">Name:</label>
                              <input type="text" name="name" value={formData.name} onChange={handleChange} required
                              className="form-control"/>
                            </div>

                            <div className="mb-3">
                             <label className="form-label">Email:</label>
                              <input type="email" name="email" value={formData.email} onChange={handleChange} required
                              className="form-control"/>
                            </div>

                            <div className="mb-3">
                             <label className="form-label">Message:</label>
                              <textarea name="message" value={formData.message} onChange={handleChange} required
                              className="form-control"></textarea>
                            </div>
                            <button className="btn btn-primary w-100">Submit</button>
                        </form>
                </div>
            </div>
        </div>
    )
}
export default Contact