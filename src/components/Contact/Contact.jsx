import css from "./Contact.module.css";

const Contact = ({ contact, onDelete }) => (
  <li className={css.item}>
    <span>{contact.name}: {contact.number}</span>
    <button onClick={() => onDelete(contact.id)}>Delete</button>
  </li>
);

export default Contact;
