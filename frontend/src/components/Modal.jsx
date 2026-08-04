import "./Modal.css";

function Modal(){

return(

<div className="modal-overlay">

<div className="modal">

<h2>Confirmation</h2>

<p>Are you sure you want to continue?</p>

<button>Yes</button>

<button>No</button>

</div>

</div>

)

}

export default Modal;