import React, { useContext } from "react";
import { Context } from "../store/appContext";
import { Link } from "react-router-dom";

export const ContactCard = ({ contact }) => {
    const { dispatch } = useContext(Context);

    return (
        <li className="list-group-item p-4">
            <div className="row w-100">
                <div className="col-12 col-sm-6 col-md-3 px-0">
                    <img 
                        src="https://picsum.photos/170/170" 
                        alt={contact.name} 
                        className="rounded-circle mx-auto d-block img-fluid" 
                        style={{ width: "120px", height: "120px", objectFit: "cover" }}
                    />
                </div>
                <div className="col-12 col-sm-6 col-md-9 text-center text-sm-start">
                    <div className="float-end">
                        {/* Botón Editar - Nos lleva al formulario */}
                        <Link to={`/edit-contact/${contact.id}`}>
                            <button className="btn"><i className="fas fa-pencil-alt"></i></button>
                        </Link>
                        {/* Botón Borrar - Aquí podrías disparar el Modal después */}
                        <button className="btn" onClick={() => {
                            if(confirm("¿Estás seguro?")) {
                            }
                        }}>
                            <i className="fas fa-trash-alt"></i>
                        </button>
                    </div>
                    <label className="name lead fw-bold mb-1">{contact.name}</label>
                    <br />
                    <i className="fas fa-map-marker-alt text-muted me-3"></i>
                    <span className="text-muted small">{contact.address}</span>
                    <br />
                    <span className="fa-solid fa-phone text-muted me-3"></span>
                    <span className="text-muted small">{contact.phone}</span>
                    <br />
                    <span className="fa-solid fa-envelope text-muted me-3"></span>
                    <span className="text-muted small">{contact.email}</span>
                </div>
            </div>
        </li>
    );
};