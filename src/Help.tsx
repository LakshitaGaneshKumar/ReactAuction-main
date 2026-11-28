import React from 'react';

const Help: React.FC = () => {
  return (
    <div className="card">
      <h2>Help</h2>
      
      <h3>Getting Started</h3>
      <p>Welcome to the React Auction application. This guide will help you understand how to use the system.</p>
      
      <h3>Users Page</h3>
      <p>The Users page allows you to view all registered users and create new user accounts.</p>
      <ul>
        <li>View user information including User ID, Name, and Account Balance</li>
        <li>Create new users by filling in the form fields and clicking "Create"</li>
      </ul>
      
      <h3>Auctions Page</h3>
      <p>The Auctions page displays all available auctions and allows you to create new auctions.</p>
      <ul>
        <li>View all auctions in the table</li>
        <li>Select an auction by clicking the radio button</li>
        <li>Navigate to the bidding page by clicking "Go to Bidding"</li>
        <li>Create new auctions by filling in the form and clicking "Create Auction"</li>
      </ul>
      
      <h3>Bidding Page</h3>
      <p>The Bidding page allows you to place bids on selected auctions.</p>
      <ul>
        <li>Select a user by clicking the radio button</li>
        <li>Enter a bid amount in the Bid Amount field</li>
        <li>Click "Place Bid" to submit your bid</li>
        <li>View response messages after placing bids or closing auctions</li>
        <li>Close an auction by clicking "Close Auction" button</li>
      </ul>
      
      <h3>Tips</h3>
      <ul>
        <li>Make sure to select a user before placing a bid</li>
        <li>The bid amount input field automatically selects its value when clicked for easy editing</li>
        <li>Use the Refresh button to update the bids list</li>
        <li>Closed auctions cannot accept new bids</li>
      </ul>
      
      <h3>HTTP API Calls</h3>
      
      <h4>Users Page</h4>
      <ul>
        <li><strong>GET</strong> <code>BASE_URL/user</code> - Fetch all users
          <ul>
            <li>Example Response:
              <pre><code>{`[
  {
    "userId": "111",
    "name": "Bob Barker",
    "acctBalance": 50
  },
  {
    "userId": "222",
    "name": "Dave Jones",
    "acctBalance": 400
  }
]`}</code></pre>
            </li>
          </ul>
        </li>
        <li><strong>POST</strong> <code>BASE_URL/user</code> - Create a new user
          <ul>
            <li>Request Body: <code>{`{ userId: string, name: string, acctBalance: number }`}</code></li>
            <li>Headers: <code>Content-Type: application/json</code></li>
            <li>Example Response:
              <pre><code>{`{
  "message": "User created successfully"
}`}</code></pre>
            </li>
          </ul>
        </li>
      </ul>
      
      <h4>Auctions Page</h4>
      <ul>
        <li><strong>GET</strong> <code>BASE_URL/auction</code> - Fetch all auctions
          <ul>
            <li>Example Response:
              <pre><code>{`[
  {
    "auctionId": "A001",
    "itemName": "Vintage Watch",
    "reserve": 100,
    "description": "Antique timepiece",
    "auctionStatus": "open",
    "winningUserId": null
  },
  {
    "auctionId": "A002",
    "itemName": "Painting",
    "reserve": 500,
    "description": "Original artwork",
    "auctionStatus": "closed",
    "winningUserId": "111"
  }
]`}</code></pre>
            </li>
          </ul>
        </li>
        <li><strong>POST</strong> <code>BASE_URL/auction</code> - Create a new auction
          <ul>
            <li>Request Body: <code>{`{ auctionId: string, itemName: string, reserve: number, description: string, auctionStatus: 'open' }`}</code></li>
            <li>Headers: <code>Content-Type: application/json</code></li>
            <li>Example Response:
              <pre><code>{`{
  "message": "Auction created successfully"
}`}</code></pre>
            </li>
          </ul>
        </li>
      </ul>
      
      <h4>Bidding Page</h4>
      <ul>
        <li><strong>GET</strong> <code>BASE_URL/auction/:auctionId</code> - Fetch a specific auction
          <ul>
            <li>Example Response:
              <pre><code>{`{
  "auctionId": "A001",
  "itemName": "Vintage Watch",
  "reserve": 100,
  "description": "Antique timepiece",
  "auctionStatus": "open",
  "winningUserId": null
}`}</code></pre>
            </li>
          </ul>
        </li>
        <li><strong>GET</strong> <code>BASE_URL/user</code> - Fetch all users
          <ul>
            <li>Example Response: (Same as Users Page GET /user)</li>
          </ul>
        </li>
        <li><strong>GET</strong> <code>BASE_URL/bid?auctionId=:auctionId</code> - Fetch bids for an auction
          <ul>
            <li>Example Response:
              <pre><code>{`[
  {
    "auctionId": "A001",
    "bidAmt": 150,
    "date": "2024-01-15T10:30:00.000Z",
    "userId": "111"
  },
  {
    "auctionId": "A001",
    "bidAmt": 200,
    "date": "2024-01-15T11:00:00.000Z",
    "userId": "222"
  }
]`}</code></pre>
            </li>
          </ul>
        </li>
        <li><strong>POST</strong> <code>BASE_URL/bid</code> - Place a bid
          <ul>
            <li>Request Body: <code>{`{ auctionId: string, bidAmt: number, date: string, userId: string }`}</code></li>
            <li>Headers: <code>Content-Type: application/json</code></li>
            <li>Example Response:
              <pre><code>{`{
  "message": "Bid placed successfully"
}`}</code></pre>
            </li>
          </ul>
        </li>
        <li><strong>PUT</strong> <code>BASE_URL/auction</code> - Close an auction
          <ul>
            <li>Request Body: <code>{`{ auctionId: string }`}</code></li>
            <li>Headers: <code>Content-Type: application/json</code></li>
            <li>Example Response:
              <pre><code>{`{
  "message": "Auction closed successfully",
  "winningUserId": "222"
}`}</code></pre>
            </li>
          </ul>
        </li>
      </ul>
      
      <p><em>Note: BASE_URL refers to the value configured in VITE_REACT_APP_API_BASE environment variable.</em></p>
    </div>
  );
};

export default Help;

