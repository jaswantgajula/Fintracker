import React, { useState, useEffect } from "react";
import axios from "axios";
import { MdMonetizationOn, MdSync } from "react-icons/md";

const CurrencyWidget = () => {
  const [rates, setRates] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        setLoading(true);
        // Using endpoint for INR base
        const res = await axios.get(
          "https://api.exchangerate-api.com/v4/latest/INR",
        );
        setRates(res.data.rates);
        setLoading(false);
      } catch (err) {
        setError("Failed to load rates");
        setLoading(false);
      }
    };

    fetchRates();
  }, []);

  if (loading)
    return (
      <div
        className="glass-panel"
        style={{
          padding: "1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          color: "var(--text-secondary)",
        }}
      >
        <MdSync className="spin" size={24} /> Loading live rates...
      </div>
    );

  if (error) return null; // network error

  return (
    <div
      className="glass-panel"
      style={{
        padding: "1.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
      }}
    >
      <div className="flex-between">
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <MdMonetizationOn size={24} color="var(--success)" />
          <h3 style={{ margin: 0, fontSize: "1.1rem" }}>Live Exchange Rates</h3>
        </div>
        <span style={{ fontSize: "0.8rem", color: "var(--text-tertiary)" }}>
          Base: INR
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1rem",
          marginTop: "0.5rem",
        }}
      >
        <div
          style={{
            background: "var(--bg-secondary)",
            padding: "0.8rem",
            borderRadius: "var(--radius-md)",
            textAlign: "center",
          }}
        >
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "0.8rem",
              marginBottom: "0.2rem",
            }}
          >
            USD
          </p>
          <p style={{ fontWeight: "bold" }}>{(1 / rates.USD).toFixed(2)} ₹</p>
        </div>
        <div
          style={{
            background: "var(--bg-secondary)",
            padding: "0.8rem",
            borderRadius: "var(--radius-md)",
            textAlign: "center",
          }}
        >
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "0.8rem",
              marginBottom: "0.2rem",
            }}
          >
            EUR
          </p>
          <p style={{ fontWeight: "bold" }}>{(1 / rates.EUR).toFixed(2)} ₹</p>
        </div>
        <div
          style={{
            background: "var(--bg-secondary)",
            padding: "0.8rem",
            borderRadius: "var(--radius-md)",
            textAlign: "center",
          }}
        >
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "0.8rem",
              marginBottom: "0.2rem",
            }}
          >
            GBP
          </p>
          <p style={{ fontWeight: "bold" }}>{(1 / rates.GBP).toFixed(2)} ₹</p>
        </div>
      </div>
    </div>
  );
};

export default CurrencyWidget;
