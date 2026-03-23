import './App.css';
import { useState } from 'react';

function App() {
    const [form, setForm] = useState({
      name: '',
      email: '',
      password: '',
      confirmpsw: '',
    })
  
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
    
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' })
    }
  }

  const validate = () => {
    const newErrors = {}
    
    if(form.name.length==0) newErrors.name = 'name required'
    if(!form.email.includes('@')) newErrors.email = 'Email must include @'
    if(form.password.length < 6) newErrors.password = 'password must be at least 6 symb'
    if(form.password!==form.confirmpsw) newErrors.confirmpsw = 'passwords must match'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const isValid = validate()
    
    if (isValid) {
      console.log('success: ', form);
      alert('Success!')
      setErrors({});
      setForm({ name: '', email: '', password: '', confirmpsw: '' });
    } else {
      console.log('fix errors: ', errors);
    }
  }





  return (
    <div className="App">
      <h1>Registration Form</h1>
      <form className="registration-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input className='registration-input'
            type='text'
            name='name'
            value={form.name}
            onChange={handleChange}/>
        {errors.name && <span className="error-text">{errors.name}</span>}
      </div>
      <div className="input-group">
        <input className='registration-input'
            type="text"
            name="email"
            value={form.email}
            onChange={handleChange}/>
        {errors.email && <span className="error-text">{errors.email}</span>}
      </div>
      <div className="input-group">
        <input className='registration-input'
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}/>
        {errors.password && <span className="error-text">{errors.password}</span>}
      </div>
      <div className="input-group">
        <input className='registration-input'
            type="password"
            name="confirmpsw"
            value={form.confirmpsw}
            onChange={handleChange}/>
        {errors.confirmpsw && <span className="error-text">{errors.confirmpsw}</span>}
      </div>
        <button type='submit' className='submit-button'>Register</button>
      </form>
    </div>
  );
}

export default App;
