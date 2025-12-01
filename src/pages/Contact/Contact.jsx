import React, { useState } from 'react';
import './Contact.scss';

function Contact(){
  const [form, setForm] = useState({ name:'', email:'', phone:'', message:'' });
  const [status, setStatus] = useState(null);

  function change(e){ setForm({ ...form, [e.target.name]: e.target.value }); }

  async function submit(e){
    e.preventDefault();
    if(!form.name || !form.email || !form.message){
      setStatus({ type:'error', text:'Пожалуйста, заполните имя, email и сообщение.' });
      return;
    }
    setStatus({ type:'loading', text:'Отправка...' });
    try {
      
      await fetch('https://formspree.io/f/your-form-id', {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify(form)
      });
      setStatus({ type:'success', text:'Спасибо! Мы скоро свяжемся.' });
      setForm({ name:'', email:'', phone:'', message:'' });
    } catch (err) {
      setStatus({ type:'error', text:'Ошибка отправки. Попробуйте позже.' });
    }
  }

  return (
    <section className="contact-page container">
      <h2>Контакты</h2>
      <div className="contact-grid">
        <form className="contact-form" onSubmit={submit}>
          <label>Имя<input name="name" value={form.name} onChange={change} /></label>
          <label>Email<input type="email" name="email" value={form.email} onChange={change} /></label>
          <label>Телефон<input name="phone" value={form.phone} onChange={change} /></label>
          <label>Сообщение<textarea name="message" value={form.message} onChange={change} rows="6" /></label>

          <div className="action-row">
            <button className="btn" type="submit">Отправить</button>
            {status && <span className={`status ${status.type}`}>{status.text}</span>}
          </div>
        </form>

        <aside className="info">
          <h3>Контактная информация</h3>
          <p>Телефон: +7-495-181-11-88</p>
          <p>Email: contact@greenland.example</p>
          <p>Рабочие часы: Пн–Сб 8:00–18:00</p>
       
        </aside>
      </div>
    </section>
  );
}
export default Contact;