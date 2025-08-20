// frontend/src/pages/SellerOnboarding.js
import { useState } from 'react';

function SellerOnboarding() {
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const subscribe = () => {
    if (!phone || !email) {
      alert("Veuillez entrer votre email et téléphone");
      return;
    }

    fetch('/api/payment/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, phone, amount: 2000, currency: 'XOF' })
    })
    .then(res => res.json())
    .then(data => {
      if (data.url) {
        window.location.href = data.url; // Redirige vers Flutterwave
      } else {
        alert("Erreur de paiement");
      }
    });
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: 'auto' }}>
      <h2>🚀 Devenez vendeur sur ABHAN</h2>
      <p><strong>Abonnement : 2 000 XOF / mois</strong></p>
      <ul>
        <li>✅ Ajoutez vos produits en quelques clics</li>
        <li>✅ Paiements via Mobile Money ou carte</li>
        <li>✅ Tableau de bord en temps réel</li>
        <li>✅ Assistance prioritaire</li>
      </ul>

      <div>
        <input
          placeholder="Votre email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: '100%', padding: '10px', margin: '10px 0' }}
        />
        <input
          placeholder="Téléphone (ex: 22967890123)"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ width: '100%', padding: '10px', margin: '10px 0' }}
        />
      </div>

      <button onClick={subscribe} style={{
        backgroundColor: '#d40000',
        color: 'white',
        border: 'none',
        padding: '12px 20px',
        fontSize: '1.1em',
        cursor: 'pointer',
        width: '100%'
      }}>
        S’abonner maintenant
      </button>

      <p style={{ fontSize: '0.9em', color: '#666', marginTop: '20px' }}>
        Paiement sécurisé par Flutterwave (carte bancaire ou Mobile Money)
      </p>
    </div>
  );
}

export default SellerOnboarding;