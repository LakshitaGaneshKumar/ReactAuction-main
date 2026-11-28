import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
// import './Auctions.css'; // Import the CSS file

interface Auction {
  auctionId: string;
  itemName: string;
  reserve: number;
  description: string;
  auctionStatus: 'open' | 'closed';
  winningUserId?: string;
}

const Auctions: React.FC = () => {
  const [auctions, setAuctions] = useState<Auction[]>([]);
  const [selectedId, setSelectedId] = useState<string>('');
  const [form, setForm] = useState<Partial<Auction>>({});
  const navigate = useNavigate();

  const fetchAuctions = async () => {
    const res = await axios.get(`${import.meta.env.VITE_REACT_APP_API_BASE}/auction`);
    console.log("res", res);
    if (res.status == 200) {
      if (Array.isArray(res.data)) {
        setAuctions(res.data);
      } else {
        setAuctions([]);
      }
    }
  };

  useEffect(() => {
    fetchAuctions();
  }, []);

  // const toggleAuctionStatus = async () => {
  //   const selected = auctions.find(a => a.auctionId === selectedId);
  //   if (!selected) return;
  //   const newStatus = selected.status === 'open' ? 'closed' : 'open';
  //   await axios.put(`${import.meta.env.VITE_REACT_APP_API_BASE}/auction`, {
  //     auctionId: selected.auctionId,
  //     status: newStatus
  //   }, {
  //     headers: { 'Content-Type': 'application/json' }
  //   });
  //   fetchAuctions();
  // };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: name === 'reserve' ? Number(value) : value
    }));
  };

  const createAuction = async () => {
    const auctionData = {
      ...form,
      auctionStatus: 'open'
    };

    console.log("auctionData", auctionData);
    await axios.post(`${import.meta.env.VITE_REACT_APP_API_BASE}/auction`, auctionData, {
      headers: { 'Content-Type': 'application/json' }
    });
    fetchAuctions();
    // Clear form
    setForm({});
  };

  const isAuctionListEmpty = auctions.length === 0;
  const isGoToBiddingDisabled = isAuctionListEmpty || !selectedId;
  // const isToggleAuctionStatusDisabled = isAuctionListEmpty || !selectedId;

  return (
    <div className="card">
      <div className="page-header">
        <div>
          <p className="eyebrow">Marketplace</p>
          <h1>Auctions</h1>
        </div>
        <span className="count-badge">{auctions.length} {auctions.length === 1 ? 'lot' : 'lots'}</span>
      </div>

      <div className="table-wrap">
        <table className="auction-table">
          <thead>
            <tr>
              <th>Auction</th>
              <th>Item</th>
              <th>Reserve</th>
              <th>Description</th>
              <th>Status</th>
              <th>Winner</th>
            </tr>
          </thead>
          <tbody>
            {auctions.length === 0 ? (
              <tr><td colSpan={6} className="empty-state">No auctions found</td></tr>
            ) : auctions.map(a => (
              <tr key={a.auctionId} className={selectedId === a.auctionId ? 'selected-row' : ''}>
                <td>
                  <label className="auction-select">
                    <input
                      type="radio"
                      name="selectedAuction"
                      value={a.auctionId}
                      checked={selectedId === a.auctionId}
                      onChange={() => setSelectedId(a.auctionId)}
                    />
                    <span className="id-chip">{a.auctionId}</span>
                  </label>
                </td>
                <td className="item-name">{a.itemName}</td>
                <td className="currency">${Number(a.reserve).toFixed(2)}</td>
                <td>{a.description}</td>
                <td><span className={`status status-${a.auctionStatus}`}>{a.auctionStatus}</span></td>
                <td>{a.winningUserId ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-actions">
        <button
          className="primary-button"
          onClick={() => navigate(`/bidding/${selectedId}`)}
          disabled={isGoToBiddingDisabled}
        >
          Go to bidding
        </button>
      </div>
      {/* <button 
        onClick={toggleAuctionStatus} 
        disabled={isToggleAuctionStatusDisabled}
      >
        {auctions.find(a => a.auctionId === selectedId)?.status === 'open' ? 'Close Auction' : 'Open Auction'}
      </button> */}

      <section className="form-section">
        <div className="section-heading">
          <h2>Create Auction</h2>
          <p>Publish a new lot to the marketplace.</p>
        </div>
        <div className="form-grid auction-form">
          <label>
            <span>Auction ID</span>
            <input name="auctionId" placeholder="e.g. A001" value={form.auctionId || ''} onChange={handleChange} />
          </label>
          <label>
            <span>Item name</span>
            <input name="itemName" placeholder="e.g. Vintage watch" value={form.itemName || ''} onChange={handleChange} />
          </label>
          <label>
            <span>Reserve price</span>
            <input name="reserve" placeholder="0.00" type="number" value={form.reserve || ''} onChange={handleChange} />
          </label>
          <label>
            <span>Description</span>
            <input name="description" placeholder="Brief item details" value={form.description || ''} onChange={handleChange} />
          </label>
          <button className="primary-button" onClick={createAuction}>Create auction</button>
        </div>
      </section>
    </div>
  );
};

export default Auctions;
