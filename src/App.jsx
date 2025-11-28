import { use, useEffect, useState } from 'react'

import 'bootstrap/dist/css/bootstrap.min.css'

import BookTable from './components/BookTable.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'


function App() {
  const [books, setBooks] = useState([])

  useEffect(() => {

    fetch('https://eis-bootstrap-mongoose.onrender.com/api/books')
      .then((response) => response.json())
      .then((data) => setBooks(data))
      .catch((error) => console.error('Error fetching books:', error))
  }, [])

  return (
    <div className='container mt-5'>
      <Header />
      <BookTable books={books} />
      <Footer />
    </div>
  )
}

export default App
