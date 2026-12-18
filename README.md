# Contact App

A responsive Contact Management Application built with React. This application provides an easy way to manage contacts, with features such as adding, deleting, searching, and selecting contacts.

## Features

- Add new contacts
- Delete individual contacts
- Select and delete multiple contacts
- Search contacts by first name, last name, or email
- search suggestions
- Form validation
- Reusable form input component
- Persistent data storage using Local Storage
- Responsive user interface

## Technologies

- JavaScript
- React
- CSS Modules
- Context API
- React Hook Form
- Yup
- UUID

## Installation

Clone the repository:

```bash
git clone https://github.com/AlirezaPeyvandchi/Contact-App
```

Navigate to the project directory:

```bash
cd contact-app
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Form Validation

Yup is used to define the validation schema, while React Hook Form manages form state and submission.

Validation rules:

- **Name:** Required, minimum 7 characters
- **Last Name:** Required, minimum 7 characters
- **Email:** Required, valid email address
- **Phone:** Required, valid Iranian mobile number format (`09xxxxxxxxx`)

## Data Persistence

The application uses the browser's Local Storage to save contact data. Contacts remain available even after refreshing the page.

## Project Structure

```text
src/
├── components/
│   ├── Contacts.jsx
│   ├── ContactsList.jsx
│   ├── ContactItem.jsx
│   ├── Input.jsx
│   └── ...
├── constants/
│   └── inputs.js
├── context/
│   └── ContactContext.jsx
├── validations/
│   └── contactSchema.js
├── App.jsx
└── main.jsx
```

## Author

**Alireza Peyvandchi**

GitHub: [@AlirezaPeyvandchi](https://github.com/AlirezaPeyvandchi)