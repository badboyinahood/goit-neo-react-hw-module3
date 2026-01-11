import { useEffect, useState } from "react";
import { nanoid } from "nanoid";

import ContactForm from "./components/ContactForm/ContactForm";
import SearchBox from "./components/SearchBox/SearchBox";
import ContactList from "./components/ContactList/ContactList";

import "./App.css";

const INITIAL_CONTACTS = [
  { id: "id-1", name: "Rosie Simpson", number: "459-12-56" },
  { id: "id-2", name: "Hermione Kline", number: "443-89-12" },
  { id: "id-3", name: "Eden Clements", number: "645-17-79" },
  { id: "id-4", name: "Annie Copeland", number: "227-91-26" },
];

const App = () => {
  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem("contacts");
    return saved ? JSON.parse(saved) : INITIAL_CONTACTS;
  });

  const [filter, setFilter] = useState("");

  /* localStorage */
  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  /* add contact */
  const addContact = values => {
    const newContact = {
      id: nanoid(),
      ...values,
    };

    setContacts(prev => [...prev, newContact]);
  };

  /* delete contact */
  const deleteContact = contactId => {
    setContacts(prev => prev.filter(c => c.id !== contactId));
  };

  /* filter */
  const visibleContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Phonebook</h1>

      <ContactForm onAddContact={addContact} />

      <SearchBox value={filter} onChange={setFilter} />

      <ContactList
        contacts={visibleContacts}
        onDelete={deleteContact}
      />
    </div>
  );
};

export default App;
