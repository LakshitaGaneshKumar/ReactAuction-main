import React, { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

interface Auction {
  auctionId: string;
  itemName: string;
  reserve: number;
  description: string;
  auctionStatus: 'open' | 'closed';
  winningUserId?: string;
}

interface User {
  userId: string;
  name: string;
  acctBalance: number;
}

interface Bid {
  auctionId: string;
  bidAmt: number;
  date: string;
  userId: string;
}

const Bidding: React.FC = () => {
  const { auctionId } = useParams<{ auctionId: string }>();
  const [auction, setAuction] = useState<Auction | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [bids, setBids] = useState<Bid[]>([]);  // Ensure bids is always an array
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [bidAmt, setBidAmt] = useState<number>(0);
  const [bidsError, setBidsError] = useState<string | null>(null);  // Error state for bids
  const [bidMessage, setBidMessage] = useState<string | null>(null);  // Message from place bid response

  const fetchAuction = useCallback(async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_REACT_APP_API_BASE}/auction/${auctionId}`);
      const data = res.data //JSON.parse(res.data)
      console.log("auctionId", auctionId)
      console.log("data", data)
      setAuction(data);
    } catch (error) {
      console.error("Error fetching auction:", error);
    }
  }, [auctionId]);

  const fetchUsers = useCallback(async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_REACT_APP_API_BASE}/user`);
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  }, []);

  const fetchBids = useCallback(async () => {
    setBidsError(null); // Reset any previous errors
    try {
      const res = await axios.get(`${import.meta.env.VITE_REACT_APP_API_BASE}/bid?auctionId=${auctionId}`);
      const bidData = res.data;
      
      console.log("Bids for auction", auctionId, ":", bidData);
      if (Array.isArray(bidData)) {
        if (bidData.length === 0) {
          setBidsError('No bids placed yet.');
          setBids([]); // Make sure bids is an empty array if no bids are found
        } else {
          setBids(bidData); // Set bids if data is valid
        }
      } else {
        setBidsError('No bid data yet.');
        setBids([]); // Set bids to an empty array if the data is not an array
      }
    } catch (error) {
      console.error("Error fetching bids:", error);
      setBidsError('Error fetching bids for this auction.');
      setBids([]); // Ensure bids is an empty array in case of error
    }
  }, [auctionId]);

  useEffect(() => {
    fetchAuction();
    fetchUsers();
    fetchBids();
  }, [fetchAuction, fetchUsers, fetchBids]);

  const placeBid = async () => {
    try {
      console.log("User", selectedUserId, "bidding on auction", auctionId, "for $", bidAmt);
      const res = await axios.post(`${import.meta.env.VITE_REACT_APP_API_BASE}/bid`, {
        auctionId,
        bidAmt,
        date: new Date().toISOString(),
        userId: selectedUserId
      }, {
        headers: { 'Content-Type': 'application/json' }
      });
      // Capture the message from the response
      const message = res.data?.message || res.data?.body?.message || JSON.stringify(res.data);
      setBidMessage(message);
      fetchBids(); // Refresh bids after placing a bid
    } catch (error: unknown) {
      console.error("Error placing bid:", error);
      // Capture error message if available
      const errorMessage = axios.isAxiosError(error)
        ? error.response?.data?.message || error.message
        : error instanceof Error ? error.message : 'Error placing bid';
      setBidMessage(errorMessage);
    }
  };

  const closeAuction = async () => {
    try {
      console.log("Closing auction", auctionId);
      const res = await axios.put(`${import.meta.env.VITE_REACT_APP_API_BASE}/auction`, {
       "auctionId": auctionId
      }, {
        headers: { 'Content-Type': 'application/json' }
      });
      console.log("Auction should be closed now", res.data);
      // Capture the message from the response
      const message = res.data?.message || res.data?.body?.message || JSON.stringify(res.data);
      setBidMessage(message);
      fetchAuction(); // Refresh auction status after closing
    } catch (error: unknown) {
      console.error("Error closing auction:", error);
      // Capture error message if available
      const errorMessage = axios.isAxiosError(error)
        ? error.response?.data?.message || error.message
        : error instanceof Error ? error.message : 'Error closing auction';
      setBidMessage(errorMessage);
    }
  };

  return (
    <div className="bidding-container">
      <section className="auction-details card">
        <div className="auction-heading">
          <div>
            <p className="eyebrow">Live lot · {auction?.auctionId || auctionId}</p>
            <h1>{auction?.itemName || 'Auction'}</h1>
            <p className="auction-description">{auction?.description || 'Loading auction details...'}</p>
          </div>
          <span className={`status status-${auction?.auctionStatus || 'open'} status-large`}>
            {auction?.auctionStatus || 'loading'}
          </span>
        </div>
        <div className="auction-metrics">
          <div><span>Reserve price</span><strong>${Number(auction?.reserve || 0).toFixed(2)}</strong></div>
          <div><span>Winning user</span><strong>{auction?.winningUserId || 'No winner yet'}</strong></div>
        </div>
      </section>
      <div className="bidding-main">
        <div className="left card">
          <div className="section-heading compact">
            <h2>Place a bid</h2>
            <p>Select a bidder, then enter an amount.</p>
          </div>
          <div className="user-options">
            {users.map(user => (
              <label key={user.userId} className={`user-option${selectedUserId === user.userId ? ' selected' : ''}`}>
                <input
                  type="radio"
                  name="user"
                  value={user.userId}
                  checked={selectedUserId === user.userId}
                  onChange={() => setSelectedUserId(user.userId)}
                />
                <span className="avatar">{user.name?.charAt(0).toUpperCase() || '?'}</span>
                <span className="user-copy">
                  <strong>{user.name}</strong>
                  <small>{user.userId} · ${Number(user.acctBalance).toFixed(2)}</small>
                </span>
              </label>
            ))}
          </div>
          <label className="bid-input">
            <span>Bid amount</span>
            <div className="currency-input">
              <span>$</span>
              <input
                type="number"
                placeholder="0.00"
                value={bidAmt || ''}
                onChange={e => setBidAmt(Number(e.target.value))}
                onFocus={e => e.target.select()}
              />
            </div>
          </label>
          <button className="primary-button full-button" onClick={placeBid} disabled={auction?.auctionStatus === 'closed' || !selectedUserId}>
            Place bid
          </button>
          {bidMessage && (
            <div className="response-message">
              <strong>Status</strong>
              <span>{bidMessage}</span>
            </div>
          )}
        </div>
        <div className="right card">
          <div className="bids-header">
            <div className="section-heading compact">
              <h2>Bid history</h2>
              <p>{bids.length} {bids.length === 1 ? 'bid' : 'bids'} received</p>
            </div>
            <button className="secondary-button" onClick={fetchBids}>Refresh</button>
          </div>
          {bidsError ? (
            <div className="empty-bids">{bidsError}</div>
          ) : (
            <ol className="bid-list">
              {bids.length === 0 ? (
                <li className="empty-bids">No bids placed yet.</li>
              ) : (
                bids.map((bid, idx) => (
                  <li key={idx}>
                    <span className="bid-rank">{idx + 1}</span>
                    <span className="bid-user"><strong>{bid.userId}</strong><small>{new Date(bid.date).toLocaleString()}</small></span>
                    <strong className="bid-amount">${Number(bid.bidAmt).toFixed(2)}</strong>
                  </li>
                ))
              )}
            </ol>
          )}
        </div>
      </div>
      <div className="bidding-footer">
        <button className="danger-button" onClick={closeAuction} disabled={auction?.auctionStatus === 'closed'}>
          Close auction
        </button>
      </div>
    </div>
  );
};

export default Bidding;
