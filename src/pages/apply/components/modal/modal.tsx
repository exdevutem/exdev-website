
import React from "react";
import "./Modal.css";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedMedia: string;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  selectedMedia,
}) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="close-icon"
          onClick={onClose}
          aria-label="Cerrar modal"
        >
          &times;
        </button>

        <div className="modal-status">
          <span className="status-dot"></span>
          Postulación recibida
        </div>


        <h2>¡Listo!</h2>

        <p>
          Tu postulación fue enviada correctamente.
          Gracias por participar.
        </p>

        <button className="modal-button" onClick={onClose}>
          Entendido
        </button>
      </div>
    </div>
  );
};

export default Modal;
