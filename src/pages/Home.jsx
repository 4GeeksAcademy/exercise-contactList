import React, { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { Link } from "react-router-dom";

export const Home = () => {
    const { store, dispatch } = useGlobalReducer();
    const agenda = "mi_agenda_pro"; 

    const getContacts = () => {
        fetch(`https://playground.4geeks.com/contact/agendas/${agenda}/contacts`)
            .then(res => {
                if (!res.ok) throw Error("La agenda no existe o hubo un error de red");
                return res.json();
            })
            .then(data => {
                if (data.contacts) {
                    dispatch({ type: "set_contacts", payload: data.contacts });
                }
            })
            .catch(err => console.error(err));
    };

    useEffect(() => {
        getContacts();
    }, []);

    const deleteContact = (id) => {
        if (confirm("Are you sure you want to delete this contact?")) {
            fetch(`https://playground.4geeks.com/contact/agendas/${agenda}/contacts/${id}`, {
                method: "DELETE"
            })
            .then(res => {
                if (res.ok) {
                    getContacts();
                }
            })
            .catch(err => console.error(err));
        }
    };

    return (
        <div className="container mt-5">
            <div className="d-flex justify-content-end mb-4">
                <Link to="/add-contact" className="btn btn-success">
                    Add new contact
                </Link>
            </div>
            
            <div className="list-group shadow">
                {store.contacts && store.contacts.length > 0 ? (
                    store.contacts.map((c) => (
                        <div key={c.id} className="list-group-item d-flex align-items-center p-4">
                            <img 
                                src={`https://picsum.photos/id/${c.id + 10}/200`} 
                                className="rounded-circle me-4" 
                                style={{width: "100px", height: "100px", objectFit: "cover"}} 
                                alt={c.name}
                            />
                            
                            <div className="flex-grow-1">
                                <h5 className="mb-1 fw-bold">{c.name}</h5>
                                <p className="mb-1 text-muted">
                                    <i className="fas fa-map-marker-alt me-2"></i>{c.address}
                                </p>
                                <p className="mb-1 text-muted small">
                                    <i className="fas fa-phone me-2"></i>{c.phone}
                                </p>
                                <p className="mb-0 text-muted small">
                                    <i className="fas fa-envelope me-2"></i>{c.email}
                                </p>
                            </div>

                            <div className="d-flex align-self-start">
                                {/* ENLACE DE EDICIÓN: El Link debe envolver al botón */}
                                <Link to={`/edit-contact/${c.id}`}>
                                    <button className="btn btn-link text-dark p-2">
                                        <i className="fas fa-pencil-alt"></i>
                                    </button>
                                </Link>
                                
                                <button 
                                    className="btn btn-link text-dark p-2 ms-2"
                                    onClick={() => deleteContact(c.id)}
                                >
                                    <i className="fas fa-trash-alt"></i>
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center p-5 bg-white rounded">
                        <h3 className="text-muted">No contacts yet.</h3>
                        <p>Click the green button to add your first contact!</p>
                    </div>
                )}
            </div>
        </div>
    );
};