import React, { useState } from 'react';

export default function Allot({ books = [], onAllot }) {
  const [bookId, setBookId] = useState('');
  const [recipient, setRecipient] = useState('');
  const [contact, setContact] = useState('');
  const [dateGiven, setDateGiven] = useState('');
  const [dueDate, setDueDate] = useState('');

  const availableBooks = books.filter(b => b.available);

  const submit = (e) => {
    e.preventDefault();
    if (!bookId || !recipient || !contact || !dateGiven) return;
    onAllot({ bookId, recipient, contact, dateGiven, dueDate });
    setBookId(''); setRecipient(''); setContact(''); setDateGiven(''); setDueDate('');
  };

  return (
    <div>
      <h3>Allot Book</h3>

      <form onSubmit={submit} className="book-form">
        <select value={bookId} onChange={e => setBookId(e.target.value)} required>
          <option value="">Select book (available)</option>
          {availableBooks.map(b => (
            <option key={b._id} value={b._id}>{b.title} — {b.author}</option>
          ))}
        </select>

        <input placeholder="Recipient name" value={recipient} onChange={e => setRecipient(e.target.value)} required />
        <input placeholder="Contact (email/phone)" value={contact} onChange={e => setContact(e.target.value)} required />
        <input type="date" value={dateGiven} onChange={e => setDateGiven(e.target.value)} required />
        <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />

        <button className="btn btn-primary">Allot</button>
      </form>
    </div>
  );
}
