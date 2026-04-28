# 🚀 Logistics Command Center Dashboard

Um painel de comando interativo e de alta performance desenvolvido para visualização de dados logísticos em tempo real. Projetado para ser exibido em TVs de operação, conta com uma interface cyberpunk/glassmorphism e transições dinâmicas.

## 🛠️ Tecnologias Utilizadas
* **Front-end:** HTML5, CSS3, JavaScript
* **Visualização de Dados:** Chart.js, Leaflet (Mapas interativos + Heatmap)
* **Back-end:** Python, Flask (API REST)
* **Deploy/Infra:** Docker, Gunicorn

## 🌟 Funcionalidades
- Varredura Inteligente: O painel alterna automaticamente o foco entre visão global e as Top 5 cidades a cada 20 segundos.
- Mapas Dinâmicos: Traçado de rotas por satélite e mapas de calor de acordo com a volumetria.
- Layout Responsivo e calculado matematicamente para telas em Full HD/4K (Modo F11).

## ⚙️ Como rodar este projeto na sua máquina
Este repositório utiliza dados fictícios (Mock) gerados em tempo real pelo Python, sendo fácil testá-lo sem necessidade de um banco de dados SQL.

**Com Docker (Recomendado):**
1. `docker build -t painel-logistica .`
2. `docker run -p 5000:5000 painel-logistica`
3. Acesse `http://localhost:5000` no seu navegador.