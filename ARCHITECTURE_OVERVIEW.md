# Medical Shop - Arquitetura da Aplicação

## Visão Geral

O Medical Shop é uma aplicação fullstack de e-commerce construída com a stack MERN (MongoDB, Express, React, Node.js), seguindo uma arquitetura cliente-servidor com separação clara entre frontend e backend.

---

## 🏗️ Arquitetura Geral

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENTE (Browser)                     │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │           React Frontend (Vite)                     │    │
│  │  - Components (UI)                                  │    │
│  │  - Redux (State Management)                         │    │
│  │  - Axios (HTTP Client)                              │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                            ↕ HTTP/HTTPS
┌─────────────────────────────────────────────────────────────┐
│                    SERVIDOR (Node.js)                        │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │           Express Backend (API REST)                │    │
│  │  - Routes (Endpoints)                               │    │
│  │  - Controllers (Business Logic)                     │    │
│  │  - Middleware (Auth, Validation)                    │    │
│  │  - Models (Mongoose Schemas)                        │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                            ↕ MongoDB Driver
┌─────────────────────────────────────────────────────────────┐
│                    BANCO DE DADOS                            │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              MongoDB (NoSQL)                        │    │
│  │  - Collections: users, products, orders             │    │
│  │  - Documents (JSON-like)                            │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 Frontend - React

### Estrutura do Projeto
```
client/
├── src/
│   ├── components/        # Componentes reutilizáveis
│   │   ├── Products.jsx   # Lista de produtos
│   │   ├── CartItem.jsx   # Item do carrinho
│   │   └── Loading.jsx    # Indicador de carregamento
│   ├── pages/             # Páginas da aplicação
│   │   ├── Home.jsx       # Página inicial
│   │   ├── ProductDetail.jsx
│   │   ├── Checkout.jsx
│   │   ├── PlaceOrder.jsx
│   │   └── auth/
│   │       ├── Login.jsx
│   │       └── Register.jsx
│   ├── Redux/             # Gerenciamento de estado
│   │   ├── Actions/       # Ações assíncronas
│   │   ├── Reducers/      # Lógica de estado
│   │   ├── Constants/     # Tipos de ações
│   │   └── store.js       # Configuração do Redux
│   ├── Layouts/           # Layouts (Header, Footer)
│   └── main.jsx           # Entry point
```

### Como Funciona

#### 1. Gerenciamento de Estado (Redux)
```javascript
// Redux Store - Estado global da aplicação
{
  userLoginReducer: {
    userInfo: { _id, name, email, isAdmin, token }
  },
  productListReducer: {
    products: [...],
    loading: false,
    error: null
  },
  cartReducer: {
    cartItems: [...],
    shippingAddress: {...}
  },
  orderReducer: {
    order: {...},
    success: false
  }
}
```

#### 2. Fluxo de Dados (Redux Pattern)
```
User Action → Dispatch Action → API Call → Reducer → Update State → Re-render UI
```

**Exemplo: Buscar Produtos**
```javascript
// 1. Componente dispara ação
dispatch(productListAction());

// 2. Action faz requisição HTTP
export const productListAction = () => async (dispatch) => {
  dispatch({ type: PRODUCT_LIST_REQ }); // Loading state
  
  const { data } = await axios.get(`${BASE_URL}/api/products`);
  
  dispatch({ 
    type: PRODUCT_LIST_REQ_SUCCESS, 
    payload: data 
  });
};

// 3. Reducer atualiza o estado
case PRODUCT_LIST_REQ_SUCCESS:
  return { loading: false, products: action.payload };

// 4. Componente re-renderiza com novos dados
const { products } = useSelector(state => state.productListReducer);
```

#### 3. Comunicação com Backend (Axios)
```javascript
// Requisição autenticada
const config = {
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${userInfo.token}`
  }
};

const { data } = await axios.post(
  `${BASE_URL}/api/orders`,
  orderData,
  config
);
```

#### 4. Roteamento (React Router)
```javascript
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/product/:id" element={<ProductDetail />} />
  <Route path="/login" element={<Login />} />
  <Route path="/checkout" element={<Checkout />} />
  <Route path="/placeorder" element={<PlaceOrder />} />
</Routes>
```

---

## ⚙️ Backend - Node.js + Express

### Estrutura do Projeto
```
api/
├── models/              # Schemas do Mongoose
│   ├── User.js          # Schema de usuário
│   ├── Product.js       # Schema de produto
│   └── Order.js         # Schema de pedido
├── routes/              # Rotas da API
│   ├── User.js          # Rotas de autenticação
│   ├── Product.js       # Rotas de produtos
│   └── Order.js         # Rotas de pedidos
├── middleware/          # Middlewares
│   └── Auth.js          # Verificação JWT
├── data/                # Dados iniciais
│   ├── Users.js
│   └── Products.js
├── index.js             # Entry point do servidor
└── .env                 # Variáveis de ambiente
```

### Como Funciona

#### 1. Servidor Express
```javascript
// index.js - Configuração do servidor
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middlewares globais
app.use(cors());                    // Permite requisições cross-origin
app.use(express.json());            // Parse JSON no body
app.use(express.urlencoded({ extended: true }));

// Rotas
app.use('/api/users', userRoute);
app.use('/api/products', productRoute);
app.use('/api/orders', orderRoute);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

#### 2. Conexão com MongoDB (Mongoose)
```javascript
// Conexão com banco de dados
mongoose.connect(process.env.MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Schema de exemplo
const userSchema = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  isAdmin: { type: Boolean, default: false }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
```

#### 3. Rotas e Controllers
```javascript
// routes/User.js
const express = require('express');
const router = express.Router();

// POST /api/users/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  
  // Buscar usuário no banco
  const user = await User.findOne({ email });
  
  // Verificar senha
  if (user && await user.matchPassword(password)) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token: generateToken(user._id)  // JWT
    });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

module.exports = router;
```

#### 4. Autenticação JWT (Middleware)
```javascript
// middleware/Auth.js
const jwt = require('jsonwebtoken');

const protect = async (req, res, next) => {
  let token;
  
  // Extrair token do header
  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
    
    // Verificar token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Buscar usuário
    req.user = await User.findById(decoded.id);
    next();
  } else {
    res.status(401).json({ message: 'Not authorized' });
  }
};

// Uso em rotas protegidas
router.get('/profile', protect, async (req, res) => {
  res.json(req.user);  // req.user foi adicionado pelo middleware
});
```

---

## 🗄️ Banco de Dados - MongoDB

### Estrutura das Collections

#### Users Collection
```javascript
{
  _id: ObjectId("..."),
  name: "Lucas Silva",
  email: "lucas@example.com",
  password: "$2a$10$...",  // Hash bcrypt
  isAdmin: false,
  createdAt: ISODate("2024-01-15"),
  updatedAt: ISODate("2024-01-15")
}
```

#### Products Collection
```javascript
{
  _id: ObjectId("..."),
  name: "Disposable Surgical Masks",
  image: "https://images.unsplash.com/...",
  description: "High-quality 3-layer surgical masks...",
  price: 29.99,
  countInStock: 150,
  rating: 4.5,
  numReviews: 89,
  createdAt: ISODate("2024-01-15")
}
```

#### Orders Collection
```javascript
{
  _id: ObjectId("..."),
  user: ObjectId("..."),  // Referência ao usuário
  orderItems: [
    {
      name: "Disposable Surgical Masks",
      qty: 2,
      image: "https://...",
      price: 29.99,
      product: ObjectId("...")  // Referência ao produto
    }
  ],
  shippingAddress: {
    address: "123 Main St",
    city: "New York",
    postalCode: "10001",
    country: "USA"
  },
  paymentMethod: "paypal",
  paymentResult: {
    id: "PAYPAL_123",
    status: "COMPLETED",
    email_address: "buyer@example.com"
  },
  totalPrice: 89.97,
  isPaid: true,
  paidAt: ISODate("2024-01-15"),
  isDelivered: false,
  createdAt: ISODate("2024-01-15")
}
```

### Relacionamentos (Population)
```javascript
// Buscar pedido com dados do usuário
const order = await Order.findById(orderId)
  .populate('user', 'name email')  // Preenche dados do usuário
  .populate('orderItems.product', 'name price');  // Preenche dados dos produtos
```

---

## 🔄 Fluxo Completo de uma Requisição

### Exemplo: Criar um Pedido

#### 1. Frontend (React)
```javascript
// PlaceOrder.jsx
const handlePayment = async () => {
  // Dispatch action
  dispatch(orderAction({
    orderItems: cartItems,
    shippingAddress: address,
    totalPrice: total,
    paymentMethod: "paypal"
  }));
};
```

#### 2. Redux Action
```javascript
// Redux/Actions/Order.js
export const orderAction = (order) => async (dispatch, getState) => {
  dispatch({ type: ORDER_REQ });
  
  // Pegar token do estado
  const { userInfo } = getState().userLoginReducer;
  
  // Fazer requisição HTTP
  const { data } = await axios.post(
    `${BASE_URL}/api/orders`,
    order,
    {
      headers: {
        Authorization: `Bearer ${userInfo.token}`
      }
    }
  );
  
  dispatch({ type: ORDER_REQ_SUCCESS, payload: data });
};
```

#### 3. Backend (Express)
```javascript
// routes/Order.js
router.post('/', protect, async (req, res) => {
  const { orderItems, shippingAddress, totalPrice } = req.body;
  
  // Validar dados
  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ message: 'No order items' });
  }
  
  // Criar pedido no banco
  const order = await Order.create({
    user: req.user._id,  // Do middleware protect
    orderItems,
    shippingAddress,
    totalPrice,
    paymentMethod: 'paypal'
  });
  
  // Retornar pedido criado
  res.status(201).json(order);
});
```

#### 4. MongoDB
```javascript
// Mongoose salva o documento
{
  _id: ObjectId("67abc123..."),
  user: ObjectId("67user123..."),
  orderItems: [...],
  totalPrice: 89.97,
  isPaid: false,
  createdAt: ISODate("2024-01-15T10:30:00Z")
}
```

#### 5. Resposta ao Frontend
```javascript
// Redux Reducer atualiza estado
case ORDER_REQ_SUCCESS:
  return { 
    loading: false, 
    success: true, 
    order: action.payload 
  };

// Componente re-renderiza
useEffect(() => {
  if (success) {
    navigate(`/order/${order._id}`);  // Redireciona
  }
}, [success]);
```

---

## 🔐 Segurança

### 1. Autenticação JWT
- Token gerado no login
- Enviado em todas as requisições protegidas
- Verificado no middleware `protect`

### 2. Hash de Senhas (bcrypt)
```javascript
// Antes de salvar no banco
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
});
```

### 3. CORS
- Permite apenas origens específicas
- Protege contra requisições não autorizadas

### 4. Validação de Dados
- Validação no frontend (React)
- Validação no backend (Express)
- Schema validation (Mongoose)

---

## 🚀 Fluxo de Deploy

### Frontend (Vercel)
```
1. Build: npm run build (Vite)
2. Deploy: Vercel detecta e faz deploy automático
3. Variáveis de ambiente: VITE_API_URL
```

### Backend (Vercel/Heroku)
```
1. Deploy: Git push ou Vercel CLI
2. Variáveis de ambiente:
   - MONGO_URL
   - JWT_SECRET
   - PAYPAL_CLIENT_ID
```

### MongoDB (MongoDB Atlas)
```
1. Cluster na nuvem
2. Connection string no .env
3. Backup automático
```

---

## 📊 Resumo da Stack

| Camada | Tecnologia | Função |
|--------|-----------|--------|
| **Frontend** | React 18 | Interface do usuário |
| | Redux | Gerenciamento de estado |
| | Axios | Cliente HTTP |
| | React Router | Navegação |
| | Tailwind CSS | Estilização |
| | Vite | Build tool |
| **Backend** | Node.js | Runtime JavaScript |
| | Express | Framework web |
| | Mongoose | ODM para MongoDB |
| | JWT | Autenticação |
| | bcrypt | Hash de senhas |
| **Database** | MongoDB | Banco NoSQL |
| | MongoDB Atlas | Hosting na nuvem |
| **Pagamento** | PayPal SDK | Processamento de pagamentos |
| **Deploy** | Vercel | Hosting frontend/backend |

---

## 💡 Vantagens da Arquitetura

1. **Separação de Responsabilidades**: Frontend e backend independentes
2. **Escalabilidade**: Cada camada pode escalar separadamente
3. **Manutenibilidade**: Código organizado e modular
4. **Performance**: React otimiza re-renders, MongoDB é rápido para leitura
5. **Segurança**: JWT + bcrypt + validação em múltiplas camadas
6. **Developer Experience**: Hot reload, TypeScript support, debugging tools
