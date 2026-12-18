import { useState } from "react";
import { useContacts } from "../context/ContactContext";
import { v4 } from "uuid";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import contactSchema from "../validations/contactSchema";

import ContactsList from "./ContactsList";
import inputs from "../constants/inputs";
import Input from "./Input";
import styles from "./Contacts.module.css";

function Contacts() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors: formErrors },
  } = useForm({
    resolver: yupResolver(contactSchema),
    defaultValues: {
      name: "",
      lastName: "",
      email: "",
      phone: "",
    },
  });

  const {
    contacts,
    setContacts,
    selectedContacts,
    setSelectedContacts,
    isSelecting,
    startSelectingHandler,
    cancelSelectingHandler,
  } = useContacts();

  const [alert, setAlert] = useState("");

  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    contactId: null,
  });

  const addHandler = (data) => {
    setAlert("");

    const newContact = { ...data, id: v4() };

    setContacts((contacts) => [...contacts, newContact]);

    reset();
  };

  const deleteHandler = (id) => {
    const newContacts = contacts.filter((contact) => contact.id !== id);

    setContacts(newContacts);

    setSelectedContacts((selectedContacts) =>
      selectedContacts.filter((contactId) => contactId !== id),
    );

    if (newContacts.length <= 2) {
      cancelSelectingHandler();
    }
  };

  const openDeleteModalHandler = (id = null) => {
    setDeleteModal({
      isOpen: true,
      contactId: id,
    });
  };

  const closeDeleteModalHandler = () => {
    setDeleteModal({
      isOpen: false,
      contactId: null,
    });
  };

  const confirmDeleteHandler = () => {
    if (deleteModal.contactId) {
      deleteHandler(deleteModal.contactId);
    } else {
      const newContacts = contacts.filter(
        (contact) => !selectedContacts.includes(contact.id),
      );

      setContacts(newContacts);
      cancelSelectingHandler();
    }

    closeDeleteModalHandler();
  };

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit(addHandler)}>
        {inputs.map((input) => (
          <Input
            key={input.name}
            type={input.type}
            name={input.name}
            placeholder={input.placeholder}
            register={register}
            error={formErrors[input.name]?.message}
          />
        ))}

        <button type="submit">Add Contact</button>
      </form>

      <div className={styles.alert}>{alert && <p>{alert}</p>}</div>

      {contacts.length > 1 && (
        <div className={styles.selectActions}>
          {!isSelecting ? (
            <button
              type="button"
              className={styles.selectButton}
              onClick={startSelectingHandler}
            >
              Select Contacts
            </button>
          ) : (
            <>
              <button
                type="button"
                className={styles.deleteSelectedButton}
                onClick={() => openDeleteModalHandler()}
                disabled={selectedContacts.length === 0}
              >
                Delete Selected ({selectedContacts.length})
              </button>

              <button
                type="button"
                className={styles.cancelButton}
                onClick={cancelSelectingHandler}
              >
                Cancel
              </button>
            </>
          )}
        </div>
      )}

      <ContactsList openDeleteModalHandler={openDeleteModalHandler} />

      {deleteModal.isOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h3>Delete Contacts</h3>

            <p>
              {deleteModal.contactId
                ? "Are you sure you want to delete this contact?"
                : `Are you sure you want to delete ${selectedContacts.length} selected contacts?`}
            </p>

            <div className={styles.modalActions}>
              <button type="button" onClick={closeDeleteModalHandler}>
                Cancel
              </button>

              <button type="button" onClick={confirmDeleteHandler}>
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Contacts;
