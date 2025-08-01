import React from "react";

export const ModalWindow = ({ message, classItem }) => {

    return (
        <div className={`modal-window ${classItem}`}>{message}</div> 
    )
};