/**
 * =============================================================
 * Order Service - Point d'entrée du microservice
 * =============================================================
 * 
 * Microservice responsable de la gestion des commandes.
 * 
 * Fonctionnalités :
 *   - Créer une commande (avec vérification via Product Service)
 *   - Consulter toutes les commandes
 *   - Consulter une commande spécifique
 * 
 * Communication inter-services :
 *   → Product Service (http://product-service:3001)
 *     pour vérifier l'existence des produits
 * 
 * Port par défaut : 3003
 */

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3003;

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
    service: 'order-service',
    status: 'UP',
    timestamp: new Date().toISOString()
  });
});

// Routes des commandes
const orderRoutes = require('./routes/orders');
app.use('/api/orders', orderRoutes);

// Gestion des routes non trouvées (404)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} non trouvée sur le Order Service`
  });
});

// =============================================================
// Démarrage du serveur
// =============================================================
app.listen(PORT, () => {
  console.log(`\n📦 Order Service démarré avec succès !`);
  console.log(`📦 URL : http://0.0.0.0:${PORT}`);
  console.log(`❤️  Health Check : http://0.0.0.0:${PORT}/health`);
  console.log(`📋 Commandes : http://0.0.0.0:${PORT}/api/orders`);
  console.log(`🔗 Product Service URL : ${process.env.PRODUCT_SERVICE_URL || 'http://product-service:3001'}\n`);
});
