import React, { useEffect, useState } from "react";
import "./ClientMarquee.css";

const ClientMarquee = () => {
  const [clients, setClients] = useState([]);

  // ✅ Mock API call
  useEffect(() => {
    // Simulate fetching data from an API
    const fetchClients = async () => {
      const data = [
        { id: 1, title: "Apple Inc.", logo: "https://cdn-icons-png.flaticon.com/512/179/179309.png" },
        { id: 2, title: "Google", logo: "https://cdn-icons-png.flaticon.com/512/281/281764.png" },
        { id: 3, title: "Amazon", logo: "https://cdn-icons-png.flaticon.com/512/732/732228.png" },
        { id: 4, title: "Microsoft", logo: "https://cdn-icons-png.flaticon.com/512/732/732221.png" },
        { id: 5, title: "Netflix", logo: "https://cdn-icons-png.flaticon.com/512/174/174883.png" },
        { id: 6, title: "Adobe", logo: "https://cdn-icons-png.flaticon.com/512/5968/5968520.png" },
        { id: 7, title: "Spotify", logo: "https://cdn-icons-png.flaticon.com/512/174/174872.png" },
        { id: 8, title: "Uber", logo: "https://cdn-icons-png.flaticon.com/512/732/732251.png" },
        { id: 9, title: "Airbnb", logo: "https://cdn-icons-png.flaticon.com/512/174/174855.png" },
        { id: 10, title: "Slack", logo: "https://cdn-icons-png.flaticon.com/512/2111/2111615.png" },
        { id: 11, title: "Zoom", logo: "https://cdn-icons-png.flaticon.com/512/906/906324.png" },
        { id: 12, title: "Shopify", logo: "https://cdn-icons-png.flaticon.com/512/732/732217.png" },
        { id: 13, title: "Tesla", logo: "https://cdn-icons-png.flaticon.com/512/732/732228.png" },
        { id: 14, title: "LinkedIn", logo: "https://cdn-icons-png.flaticon.com/512/174/174857.png" },
        { id: 15, title: "Twitter", logo: "https://cdn-icons-png.flaticon.com/512/733/733579.png" },
        { id: 16, title: "Meta", logo: "https://cdn-icons-png.flaticon.com/512/5968/5968764.png" },
        { id: 17, title: "Pinterest", logo: "https://cdn-icons-png.flaticon.com/512/145/145808.png" },
        { id: 18, title: "PayPal", logo: "https://cdn-icons-png.flaticon.com/512/196/196565.png" },
        { id: 19, title: "GitHub", logo: "https://cdn-icons-png.flaticon.com/512/733/733553.png" },
        { id: 20, title: "IBM", logo: "https://cdn-icons-png.flaticon.com/512/882/882707.png" },
        { id: 21, title: "Oracle", logo: "https://cdn-icons-png.flaticon.com/512/5968/5968954.png" },
        { id: 22, title: "Dell", logo: "https://cdn-icons-png.flaticon.com/512/882/882704.png" },
      ];
      setClients(data);
    };
    fetchClients();
  }, []);

  return (
    <section className="marquee-section">
      <h2 className="marquee-title">
        We’ve helped <span>250+ clients</span> outsource their software development
      </h2>

      <div className="marquee-wrapper">
        {/* ✅ Row 1 (Left ➜ Right) */}
        <div className="marquee-row marquee-left-to-right">
          {clients.map((client) => (
            <div className="marquee-item" key={client.id}>
              <img src={client.logo} alt={client.title} />
              <h4>{client.title}</h4>
              <p>12-month Engagement</p>
            </div>
          ))}
        </div>

        {/* ✅ Row 2 (Right ➜ Left) */}
        <div className="marquee-row marquee-right-to-left">
          {clients.map((client) => (
            <div className="marquee-item" key={`${client.id}-2`}>
              <img src={client.logo} alt={client.title} />
              <h4>{client.title}</h4>
              <p>12-month Engagement</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientMarquee;
