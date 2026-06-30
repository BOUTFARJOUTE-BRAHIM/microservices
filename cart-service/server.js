/**
 * =============================================================
 * Cart Service - Point d'entrée du microservice
 * =============================================================
 * 
 * Microservice responsable de la gestion du panier d'achat.
 * 
 * Fonctionnalités :
 *   - Afficher le contenu du panier
 *   - Ajouter un produit au panier
 *   - Supprimer un produit du panier
 * 
 * Port par défaut : 3002
 */

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3002;

// =============================================================
// Middlewares
// =============================================================

app.use(cors());
app.use(express.json());

// =============================================================
// Routes
// =============================================================

// Health Check - utilisé par Kubernetes
app.get('/health', (req, res) => {
  res.status(200).json({
    service: 'cart-service',
    status: 'UP',
    timestamp: new Date().toISOString()
  });
});

// Routes du panier
const cartRoutes = require('./routes/cart');
app.use('/api/cart', cartRoutes);

// Gestion des routes non trouvées (404)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} non trouvée sur le Cart Service`
  });
});

// =============================================================
// Démarrage du serveur
// =============================================================
app.listen(PORT, () => {
  console.log(`\n🛒 Cart Service démarré avec succès !`);
  console.log(`📦 URL : http://0.0.0.0:${PORT}`);
  console.log(`❤️  Health Check : http://0.0.0.0:${PORT}/health`);
  console.log(`🛒 Panier : http://0.0.0.0:${PORT}/api/cart\n`);
});
