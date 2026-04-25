// ================= IMPORTS =================
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import Navbar from './components/Navbar.jsx';
import Auth from './components/Auth.jsx';
import BookTable from './components/BookTable.jsx';
import Allot from './components/Allot.jsx';

// ================= API =================
const API_URL = 'http://localhost:5000/api';

// ================= APP START =================
function App() {

  // ---------- STATES ----------
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({ email: '', password: '' });
  const [showSignup, setShowSignup] = useState(false);
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: '', author: '', genre: '', available: true });
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState('home');
  const [allotments, setAllotments] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchField, setSearchField] = useState('all');
  const [titleFilter, setTitleFilter] = useState('');
  const [authorFilter, setAuthorFilter] = useState('');
  const [genreFilter, setGenreFilter] = useState('');
  const [uniqueAuthors, setUniqueAuthors] = useState([]);
  const [uniqueGenres, setUniqueGenres] = useState([]) ;


  // ---------- FETCH BOOKS ----------
  useEffect(() => {
    if (token) fetchBooks();
  }, [token]);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_URL}/books`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBooks(res.data);
      // Compute unique authors and genres
      const authors = [...new Set(res.data.map(b => b.author).filter(Boolean))].sort();
      const genres = [...new Set(res.data.map(b => b.genre).filter(Boolean))].sort();
      setUniqueAuthors(authors);
      setUniqueGenres(genres);
    } catch {
      setBooks([]);
      setUniqueAuthors([]);
      setUniqueGenres([]);
    }
    setLoading(false);
  };

  // ---------- LOGIN ----------
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginData.email || !loginData.password) {
      toast.error('Enter email & password');
      return;
    }
    try {
      const res = await axios.post(`${API_URL}/login`, loginData);
      setToken(res.data.token);
      localStorage.setItem('token', res.data.token);
      setUser({ email: loginData.email });
      toast.success('Login successful!');
    } catch {
      toast.error('Invalid credentials');
    }
  };

  // ---------- SIGNUP ----------
  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/signup`, signupData);
      toast.success('Signup successful!');
      setShowSignup(false);
    } catch {
      toast.error('Signup failed');
    }
  };

  // ---------- LOGOUT ----------
  const handleLogout = () => {
    setToken('');
    setUser(null);
    localStorage.removeItem('token');
  };

  // ---------- FORM ----------
  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // ---------- ADD / EDIT ----------
  const handleAddOrEditBook = async (e) => {
    e.preventDefault();

    if (!form.title || !form.author || !form.genre) {
      toast.error('All fields required');
      return;
    }

    try {
      if (editId) {
        const res = await axios.put(`${API_URL}/books/${editId}`, form, { headers: { Authorization: `Bearer ${token}` } });
        setBooks(prev => prev.map(b => b._id === editId ? res.data : b));
        toast.success('Updated!');
      } else {
        const res = await axios.post(`${API_URL}/books`, form, { headers: { Authorization: `Bearer ${token}` } });
        setBooks(prev => [...prev, res.data]);
        toast.success('Added!');
      }

      setForm({ title: '', author: '', genre: '', available: true });
      setEditId(null);

    } catch {
      toast.error('Error saving book');
    }
  };

  // ---------- EDIT ----------
  const handleEdit = (book) => {
    setForm(book);
    setEditId(book._id);
  };

  // ---------- DELETE ----------
  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/books/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    setBooks(prev => prev.filter(b => b._id !== id));
    toast.success('Deleted!');
  };

  // ---------- ALLOT ----------
  const handleAllot = async ({ bookId, recipient, contact, dateGiven, dueDate }) => {
    try {
      // mark book as not available
      const book = books.find(b => b._id === bookId);
      if (!book) throw new Error('Book not found');
      const updated = { title: book.title, author: book.author, genre: book.genre, available: false };
      const res = await axios.put(`${API_URL}/books/${bookId}`, updated, { headers: { Authorization: `Bearer ${token}` } });
      setBooks(prev => prev.map(b => b._id === bookId ? res.data : b));

      // record allotment locally
      setAllotments(prev => [...prev, { book: res.data, recipient, contact, dateGiven, dueDate }]);
      toast.success('Book allotted');
    } catch (err) {
      toast.error('Allot failed');
    }
  };

  // ---------- CONFIRM RETURN ----------
  const handleConfirmAllotment = async (index) => {
    const a = allotments[index];
    if (!a) return;
    try {
      // mark book as available again
      const bookId = a.book._id;
      const book = books.find(b => b._id === bookId) || a.book;
      const updated = { title: book.title, author: book.author, genre: book.genre, available: true };
      const res = await axios.put(`${API_URL}/books/${bookId}`, updated, { headers: { Authorization: `Bearer ${token}` } });
      setBooks(prev => prev.map(b => b._id === bookId ? res.data : b));

      // remove allotment
      setAllotments(prev => prev.filter((_, i) => i !== index));
      toast.success('Return confirmed');
    } catch (err) {
      toast.error('Confirm failed');
    }
  };

  // ---------- FILTER ----------
  const filteredBooks = books.filter(book => {
    const t = book.title.toLowerCase();
    const a = book.author.toLowerCase();
    const g = book.genre.toLowerCase();
    if (titleFilter && !t.includes(titleFilter.toLowerCase())) return false;
    if (authorFilter && !a.includes(authorFilter.toLowerCase())) return false;
    if (genreFilter && !g.includes(genreFilter.toLowerCase())) return false;
    if (searchQuery && !(`${t} ${a} ${g}`).includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // ---------- DUE TODAY / GIVEN ----------
  const todayISO = new Date().toISOString().slice(0,10);
  const dueToday = allotments.filter(a => a.dateGiven && a.dueDate === todayISO);
  const otherGiven = allotments.filter(a => a.dueDate && a.dueDate !== todayISO);

  // ================= LOGIN PAGE =================
  if (!token) {
    return (
      <Auth
        showSignup={showSignup}
        setShowSignup={setShowSignup}
        loginData={loginData}
        setLoginData={setLoginData}
        signupData={signupData}
        setSignupData={setSignupData}
        handleLogin={handleLogin}
        handleSignup={handleSignup}
      />
    );
  }

  // ================= DASHBOARD =================
  return (
    <div className="dashboard-bg">

      <Navbar page={page} setPage={setPage} handleLogout={handleLogout} />

      {page === 'home' && (
        <div>

          {/* DUE TODAY PANEL removed from home per user request */}

          {/* SEARCH */}
          <div className="search-row">
            <input
              className="search-input"
              placeholder="Search title, author, genre..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <select 
              className="search-input" 
              value={authorFilter} 
              onChange={(e) => setAuthorFilter(e.target.value)}
            >
              <option value="">All Authors</option>
              {uniqueAuthors.map(auth => (
                <option key={auth} value={auth}>{auth}</option>
              ))}
            </select>
            <select 
              className="search-input" 
              value={genreFilter} 
              onChange={(e) => setGenreFilter(e.target.value)}
            >
              <option value="">All Genres</option>
              {uniqueGenres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
            <button 
              className="btn btn-cancel" 
              onClick={() => { 
                setSearchQuery(''); 
                setTitleFilter(''); 
                setAuthorFilter(''); 
                setGenreFilter(''); 
              }}
            >
              Clear
            </button>
          </div>

          {/* FORM */}
          <form id="book-form" onSubmit={handleAddOrEditBook} className="book-form">
            <input name="title" value={form.title} onChange={handleFormChange} placeholder="Title" />
            <input name="author" value={form.author} onChange={handleFormChange} placeholder="Author" />
            <input name="genre" value={form.genre} onChange={handleFormChange} placeholder="Genre" />

            <button className="btn btn-primary">{editId ? 'Save' : 'Add'}</button>
            <button type="button" className="btn btn-cancel" onClick={() => { setForm({ title: '', author: '', genre: '', available: true }); setEditId(null); }}>Cancel</button>
          </form>

          {/* TABLE */}
          <BookTable list={filteredBooks} handleEdit={handleEdit} handleDelete={handleDelete} />

        </div>
      )}

      {page === 'allot' && (
        <div>
          <Allot books={books} onAllot={handleAllot} />

          {/* show local allotments */}
          {allotments.length === 0 ? (
            <p className="no-books">No allotments yet</p>
          ) : (
            <table className="books-table" style={{ marginTop: 12 }}>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Recipient</th>
                  <th>Contact</th>
                  <th>Date Given</th>
                  <th>Due Date</th>
                </tr>
              </thead>
              <tbody>
                {allotments.map((a, i) => (
                  <tr key={i}>
                    <td>{a.book.title}</td>
                    <td>{a.recipient}</td>
                    <td>{a.contact}</td>
                    <td>{a.dateGiven}</td>
                    <td>{a.dueDate || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {page === 'given' && (
        <div>
          <h3>Books Given</h3>
          <div className="given-columns">
            <div className="given-col">
              <h4>Other Given</h4>
              {otherGiven.length === 0 ? (
                <p className="no-books">No other given books</p>
              ) : (
                <table className="books-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Recipient</th>
                      <th>Contact</th>
                      <th>Date Given</th>
                      <th>Due Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {otherGiven.map((d, i) => (
                      <tr key={i}>
                        <td>{d.book.title}</td>
                        <td>{d.recipient}</td>
                        <td>{d.contact}</td>
                        <td>{d.dateGiven}</td>
                        <td>{d.dueDate}</td>
                        <td>
                          <button className="btn btn-confirm" onClick={() => handleConfirmAllotment(allotments.indexOf(d))}>Confirm</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <div className="given-col">
              <h4>Due Today</h4>
              {dueToday.length === 0 ? (
                <p className="no-books">No due today</p>
              ) : (
                <table className="books-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Recipient</th>
                      <th>Contact</th>
                      <th>Date Given</th>
                      <th>Due Date</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dueToday.map((d, i) => (
                      <tr key={i}>
                        <td>{d.book.title}</td>
                        <td>{d.recipient}</td>
                        <td>{d.contact}</td>
                        <td>{d.dateGiven}</td>
                        <td>{d.dueDate}</td>
                        <td>
                          <button className="btn btn-confirm" onClick={() => handleConfirmAllotment(i)}>Confirm</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}

      <ToastContainer position="top-center" />

    </div>
  );
}

// ================= EXPORT =================
export default App;