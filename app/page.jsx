"use client"

import { useState } from "react"
import "./poap.css"

// Static event data
const defaultEvents = [
  {
    id: 1,
    name: "ETH Denver 2024",
    date: "2024-02-28",
    location: "Denver, CO",
    description: "The largest Ethereum event in the world",
    image: "/blockchain-web3-nft-badge.jpg",
    claimed: false,
  },
  {
    id: 2,
    name: "Web3 Summit",
    date: "2024-03-15",
    location: "San Francisco, CA",
    description: "Building the decentralized web together",
    image: "/dapp-development-blockchain.jpg",
    claimed: false,
  },
  {
    id: 3,
    name: "DeFi Conference",
    date: "2024-04-10",
    location: "New York, NY",
    description: "The future of decentralized finance",
    image: "/defi-finance-crypto.png",
    claimed: false,
  },
  {
    id: 4,
    name: "NFT Art Gallery",
    date: "2024-05-20",
    location: "Los Angeles, CA",
    description: "Showcasing digital art on the blockchain",
    image: "/nft-digital-art-token.png",
    claimed: false,
  },
  {
    id: 5,
    name: "Smart Contract Workshop",
    date: "2024-06-05",
    location: "Austin, TX",
    description: "Learn to build secure smart contracts",
    image: "/smart-contract-ethereum-code.jpg",
    claimed: false,
  },
  {
    id: 6,
    name: "Blockchain Demo Day",
    date: "2024-07-12",
    location: "Seattle, WA",
    description: "Presenting innovative blockchain projects",
    image: "/presentation-showcase-demo.jpg",
    claimed: false,
  },
]

export default function POAPApp() {
  const [currentPage, setCurrentPage] = useState("home")

  const [customEvents, setCustomEvents] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("customEvents")
      return saved ? JSON.parse(saved) : []
    }
    return []
  })

  const events = [...defaultEvents, ...customEvents]

  const [claimedPOAPs, setClaimedPOAPs] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("claimedPOAPs")
      return saved ? JSON.parse(saved) : []
    }
    return []
  })

  const [formData, setFormData] = useState({
    name: "",
    date: "",
    location: "",
    description: "",
    image: "",
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Create new event with unique ID
    const newEvent = {
      id: Date.now(), // Simple unique ID using timestamp
      ...formData,
      claimed: false,
    }

    // Add to custom events
    const updatedCustomEvents = [...customEvents, newEvent]
    setCustomEvents(updatedCustomEvents)

    // Save to localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem("customEvents", JSON.stringify(updatedCustomEvents))
    }

    // Reset form
    setFormData({
      name: "",
      date: "",
      location: "",
      description: "",
      image: "",
    })

    // Navigate to events page
    setCurrentPage("events")
  }

  const claimPOAP = (eventId) => {
    const event = events.find((e) => e.id === eventId)
    if (event && !claimedPOAPs.find((p) => p.id === eventId)) {
      const newClaimed = [...claimedPOAPs, { ...event, claimedDate: new Date().toISOString() }]
      setClaimedPOAPs(newClaimed)
      if (typeof window !== "undefined") {
        localStorage.setItem("claimedPOAPs", JSON.stringify(newClaimed))
      }
    }
  }

  const isEventClaimed = (eventId) => {
    return claimedPOAPs.some((p) => p.id === eventId)
  }

  return (
    <div className="poap-app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">POAP Collector</div>
          <ul className="nav-menu">
            <li>
              <button onClick={() => setCurrentPage("home")} className={currentPage === "home" ? "active" : ""}>
                Home
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage("events")} className={currentPage === "events" ? "active" : ""}>
                Events
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentPage("my-poaps")} className={currentPage === "my-poaps" ? "active" : ""}>
                My POAPs
              </button>
            </li>
            <li>
              <button
                onClick={() => setCurrentPage("add-event")}
                className={currentPage === "add-event" ? "active" : ""}
              >
                Add Event
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {currentPage === "home" && (
          <div className="home-page">
            <div className="hero-section">
              <h1>Welcome to POAP Collector</h1>
              <p className="hero-subtitle">Collect digital badges for events you attend</p>
              <p className="hero-description">
                POAP (Proof of Attendance Protocol) is a way to collect digital memories from events you've attended.
                Each POAP is a unique NFT badge that proves you were there!
              </p>
              <button className="cta-button" onClick={() => setCurrentPage("events")}>
                Browse Events
              </button>
            </div>

            <div className="info-section">
              <h2>How It Works</h2>
              <div className="info-grid">
                <div className="info-card">
                  <div className="info-number">1</div>
                  <h3>Attend Events</h3>
                  <p>Participate in hackathons, conferences, and meetups</p>
                </div>
                <div className="info-card">
                  <div className="info-number">2</div>
                  <h3>Claim Your POAP</h3>
                  <p>Get a unique digital badge for each event</p>
                </div>
                <div className="info-card">
                  <div className="info-number">3</div>
                  <h3>Build Your Collection</h3>
                  <p>Showcase your journey in the Web3 space</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentPage === "events" && (
          <div className="events-page">
            <h1>Available Events</h1>
            <p className="page-subtitle">Browse upcoming events and claim your POAPs</p>
            <div className="events-grid">
              {events.map((event) => (
                <div key={event.id} className="event-card">
                  <img src={event.image || "/placeholder.svg"} alt={event.name} className="event-image" />
                  <div className="event-content">
                    <h3>{event.name}</h3>
                    <p className="event-date">{new Date(event.date).toLocaleDateString()}</p>
                    <p className="event-location">{event.location}</p>
                    <p className="event-description">{event.description}</p>
                    <button
                      className={`claim-button ${isEventClaimed(event.id) ? "claimed" : ""}`}
                      onClick={() => claimPOAP(event.id)}
                      disabled={isEventClaimed(event.id)}
                    >
                      {isEventClaimed(event.id) ? "✓ Claimed" : "Claim POAP"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentPage === "my-poaps" && (
          <div className="my-poaps-page">
            <h1>My POAP Collection</h1>
            <p className="page-subtitle">Your digital badges from events you've attended</p>
            {claimedPOAPs.length === 0 ? (
              <div className="empty-state">
                <p>You haven't claimed any POAPs yet!</p>
                <button className="cta-button" onClick={() => setCurrentPage("events")}>
                  Browse Events
                </button>
              </div>
            ) : (
              <div className="poaps-grid">
                {claimedPOAPs.map((poap) => (
                  <div key={poap.id} className="poap-card">
                    <img src={poap.image || "/placeholder.svg"} alt={poap.name} className="poap-image" />
                    <div className="poap-content">
                      <h3>{poap.name}</h3>
                      <p className="poap-date">Event: {new Date(poap.date).toLocaleDateString()}</p>
                      <p className="poap-claimed">Claimed: {new Date(poap.claimedDate).toLocaleDateString()}</p>
                      <p className="poap-location">{poap.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {currentPage === "add-event" && (
          <div className="add-event-page">
            <h1>Create New Event</h1>
            <p className="page-subtitle">Add a new event to the platform</p>

            <form className="event-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Event Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., ETH Global Hackathon"
                />
              </div>

              <div className="form-group">
                <label htmlFor="date">Event Date *</label>
                <input type="date" id="date" name="date" value={formData.date} onChange={handleInputChange} required />
              </div>

              <div className="form-group">
                <label htmlFor="location">Location *</label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., San Francisco, CA"
                />
              </div>

              <div className="form-group">
                <label htmlFor="description">Description *</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  placeholder="Describe the event..."
                  rows="4"
                />
              </div>

              <div className="form-group">
                <label htmlFor="image">Image URL (optional)</label>
                <input
                  type="url"
                  id="image"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image.jpg"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="submit-button">
                  Create Event
                </button>
                <button type="button" className="cancel-button" onClick={() => setCurrentPage("events")}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 POAP Collector. Built for learning Web3 development.</p>
      </footer>
    </div>
  )
}
