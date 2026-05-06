import React, { useState, useEffect } from "react";
import { useNavigate, Link, useParams } from "react-router-dom";

export const AddContact = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");

    const agenda = "mi_agenda_pro";

   
    useEffect(() => {
        if (id) {
            fetch(`https://playground.4geeks.com/contact/agendas/${agenda}/contacts`)
                .then(res => res.json())
                .then(data => {
                    const contactToEdit = data.contacts.find(c => c.id == id);
                    if (contactToEdit) {
                        setName(contactToEdit.name);
                        setEmail(contactToEdit.email);
                        setPhone(contactToEdit.phone);
                        setAddress(contactToEdit.address);
                    }
                })
                .catch(err => console.error(err));
        }
    }, [id]);

    const saveContact = (e) => {
        e.preventDefault();
        const contactData = { name, email, phone, address };

        const method = id ? "PUT" : "POST";
        const url = id 
            ? `https://playground.4geeks.com/contact/agendas/${agenda}/contacts/${id}`
            : `https://playground.4geeks.com/contact/agendas/${agenda}/contacts`;

        fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(contactData)
        })
        .then(res => {
            if (res.ok) navigate("/");
            else alert("Error al procesar la solicitud");
        })
        .catch(err => console.error(err));
    };

    return (
        <div className="container mt-5">
            <h1 className="text-center mb-4">{id ? "Edit Contact" : "Add a new contact"}</h1>
            <form onSubmit={saveContact}>
                <div className="mb-3">
                    <label className="form-label fw-bold">Full Name</label>
                    <input className="form-control" value={name} onChange={e => setName(e.target.value)} placeholder="Full Name" required />
                </div>
                <div className="mb-3">
                    <label className="form-label fw-bold">Email</label>
                    <input className="form-control" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter email" required />
                </div>
                <div className="mb-3">
                    <label className="form-label fw-bold">Phone</label>
                    <input className="form-control" value={phone} onChange={e => setPhone(e.target.value)} placeholder="Enter phone" required />
                </div>
                <div className="mb-3">
                    <label className="form-label fw-bold">Address</label>
                    <input className="form-control" value={address} onChange={e => setAddress(e.target.value)} placeholder="Enter address" required />
                </div>
                <button type="submit" className="btn btn-primary w-100 mb-3">
                    {id ? "update" : "save"}
                </button>
                <div className="text-center">
                    <Link to="/">or get back to contacts</Link>
                </div>
            </form>
        </div>
    );
};