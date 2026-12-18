import { useContacts } from "../context/ContactContext";
import { useState } from "react";
import ContactItem from "./ContactItem";

import styles from "./ContactsList.module.css";

function ContactsList({ openDeleteModalHandler }) {
  const { contacts } = useContacts();

  const [searchValue, setSearchValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedContactId, setSelectedContactId] = useState(null);

  function changeHandler(event) {
    setSearchValue(event.target.value);
    setSelectedContactId(null);
    setShowSuggestions(true);
  }

  function selectHandler(contact) {
    setSearchValue(`${contact.name} ${contact.lastName}`);
    setSelectedContactId(contact.id);
    setShowSuggestions(false);
  }

  const filteredContacts = contacts.filter(function (contact) {
    const search = searchValue.trim().toLowerCase();

    const fullName = `${contact.name} ${contact.lastName}`.toLowerCase();

    return (
      fullName.includes(search) ||
      contact.name.toLowerCase().includes(search) ||
      contact.lastName.toLowerCase().includes(search) ||
      contact.email.toLowerCase().includes(search)
    );
  });

  const visibleContacts = selectedContactId
    ? contacts.filter((contact) => contact.id === selectedContactId)
    : contacts;

  return (
    <div className={styles.container}>
      <h3>ContactsList</h3>

      {contacts.length > 0 ? (
        <>
          <div className={styles.searchContainer}>
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchValue}
              onChange={changeHandler}
              onFocus={() => setShowSuggestions(true)}
            />

            {showSuggestions && searchValue.trim() && (
              <ul className={styles.suggestions}>
                {filteredContacts.length > 0 ? (
                  filteredContacts.map((contact) => (
                    <li key={contact.id}>
                      <button
                        type="button"
                        onClick={() => selectHandler(contact)}
                      >
                        <strong>
                          {contact.name} {contact.lastName}
                        </strong>
                        <span>{contact.email}</span>
                      </button>
                    </li>
                  ))
                ) : (
                  <li className={styles.noSuggestions}>
                    No Suggestions Found!
                  </li>
                )}
              </ul>
            )}
          </div>

          {visibleContacts.length > 0 ? (
            <ul className={styles.contacts}>
              {visibleContacts.map((contact) => (
                <ContactItem
                  key={contact.id}
                  data={contact}
                  openDeleteModalHandler={openDeleteModalHandler}
                />
              ))}
            </ul>
          ) : (
            <p className={styles.message}>No Contacts Yet!</p>
          )}
        </>
      ) : (
        <p className={styles.message}>No Contacts Yet!</p>
      )}
    </div>
  );
}

export default ContactsList;
