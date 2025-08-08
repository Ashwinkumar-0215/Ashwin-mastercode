import React, { useEffect, useState } from 'react';

const App = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const perPage = 8;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('https://fakestoreapi.in/api/products');
        const data = await res.json();
        const list = Array.isArray(data) ? data : data.products || data.data || [];
        setProducts(list.filter(p => p.title !== 'Samsung Galaxy S21 FE 5G (Lavender, 8GB, 128GB Storage)'));
      } catch (err) {
        console.error('Fetch error:', err);
      }
    };
    fetchProducts();
  }, []);

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  return (
    <div>
      {/* Header */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4" style={{ height: '70px' }}>
        <a className="navbar-brand me-4" href="#">
          <img
            src="https://media-ik.croma.com/prod/https://media.croma.com/image/upload/v1637759004/Croma%20Assets/CMS/Category%20icon/Final%20icon/Croma_Logo_acrkvn.svg"
            alt="Croma Logo"
            style={{ height: '40px' }}
          />
        </a>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {["Home", "About", "Contact Us"].map((item, idx) => (
              <li className="nav-item" key={idx}>
                <a className="nav-link text-white" href="#">{item}</a>
              </li>
            ))}
          </ul>
          <form className="d-flex me-3">
            <input
              className="form-control me-2"
              placeholder="Search Products"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
            <button className="btn btn-outline-success" type="button">Search</button>
          </form>
          <a href="/login" className="btn btn-outline-light">Account</a>
        </div>
      </nav>

      {/* Product Grid */}
      <div className="container mt-4">
        <h2 className="text-center mb-4">Products</h2>
        <div className="row">
          {paginated.map(({ id, image, title, price }) => (
            <div className="col-md-3 mb-4" key={id}>
              <div className="card h-100 shadow-sm">
                <div className="d-flex align-items-center justify-content-center bg-light"
                  style={{ height: 250, overflow: 'hidden', padding: 10 }}>
                  <img
                    src={image}
                    alt={title}
                    className="img-fluid"
                    style={{
                      maxHeight: 230,
                      objectFit: 'contain',
                      transition: 'transform .3s',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  />
                </div>
                <div className="card-body">
                  <h6 className="card-title text-truncate">{title}</h6>
                  <p className="card-text text-muted">₹{(price * 85).toFixed(0)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {!searchTerm && (
          <nav className="d-flex justify-content-center">
            <ul className="pagination">
              {[...Array(totalPages)].map((_, idx) => (
                <li
                  key={idx}
                  className={`page-item ${page === idx + 1 ? 'active' : ''}`}
                  onClick={() => setPage(idx + 1)}
                >
                  <button className="page-link">{idx + 1}</button>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
};

export default App;
