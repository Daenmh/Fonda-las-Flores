
// CARRITO DE COMPRAS - FONDA LAS FLORES

// Archivo principal que maneja el carrito de compras
// y el sistema de chatbot para pedidos

// ===== VARIABLES GLOBALES =====
// Carrito de compras - se carga desde localStorage
let cart = JSON.parse(localStorage.getItem('fondaLasFloresCart')) || [];

// Historial de pedidos
let orderHistory = JSON.parse(localStorage.getItem('fondaLasFloresOrderHistory')) || [];

// Productos favoritos del usuario
let favoriteProducts = JSON.parse(localStorage.getItem('fondaLasFloresFavorites')) || [];

// ===== INICIALIZACIÓN DE PRODUCTOS =====
// Función A: Crear los productos si no existen
function initializeProducts() {
    if (!localStorage.getItem('fondaLasFloresProducts')) {
        console.log('🔄 Inicializando productos...');
        
        // Lista de todos los productos iniciales
        const initialProducts = [
            // Moles (2 productos)
            { id: 1, name: "Pollo en Mole Poblano", category: "Moles", price: 120 },
            { id: 2, name: "Costilla de Puerco en Salsa Verde", category: "Moles", price: 130 },
            
            // Caldos (3 productos)
            { id: 3, name: "Caldo de Pollo", category: "Caldo de Pollo/Res", price: 80 },
            { id: 4, name: "Caldo de Res", category: "Caldo de Pollo/Res", price: 90 },
            { id: 5, name: "Menudo (Pancita)", category: "Menudo", price: 85 },
            
            // Para Preparar (11 productos)
            { id: 6, name: "Milanesa de Pollo", category: "Para Preparar", price: 95 },
            { id: 7, name: "Milanesa de Res", category: "Para Preparar", price: 110 },
            { id: 8, name: "Huevos a la Mexicana", category: "Para Preparar", price: 70 },
            { id: 9, name: "Huevos con Salchicha", category: "Para Preparar", price: 75 },
            { id: 10, name: "Huevos con Jamón", category: "Para Preparar", price: 75 },
            { id: 11, name: "Huevos con Tocino", category: "Para Preparar", price: 80 },
            { id: 12, name: "Huevos Estrellados", category: "Para Preparar", price: 65 },
            { id: 13, name: "Huevos con Chorizo", category: "Para Preparar", price: 75 },
            { id: 14, name: "Huevos Revueltos", category: "Para Preparar", price: 65 },
            { id: 15, name: "Filete de Pescado Empanizado", category: "Para Preparar", price: 120 },
            { id: 16, name: "Bistec de Res Encebollado", category: "Para Preparar", price: 115 },
            
            // Tacos/Gorditas (5 productos base)
            { id: 17, name: "Gorditas de Migajas", category: "Tacos/Gorditas", price: 65 },
            { id: 18, name: "Gorditas", category: "Tacos/Gorditas", price: 25 },
            { id: 19, name: "Sopes", category: "Tacos/Gorditas", price: 70 },
            { id: 20, name: "Quesadillas", category: "Tacos/Gorditas", price: 60 },
            { id: 21, name: "Tacos", category: "Tacos/Gorditas", price: 15 },
            
            // Tortas/Hamburguesas (17 productos)
            { id: 22, name: "Torta de Salchicha", category: "Tortas/Hamburguesas", price: 70 },
            { id: 23, name: "Torta de Jamón", category: "Tortas/Hamburguesas", price: 70 },
            { id: 24, name: "Torta de Chorizo", category: "Tortas/Hamburguesas", price: 75 },
            { id: 25, name: "Torta de Milanesa de Res", category: "Tortas/Hamburguesas", price: 90 },
            { id: 26, name: "Torta de Milanesa de Pollo", category: "Tortas/Hamburguesas", price: 90 },
            { id: 27, name: "Torta de Huevo", category: "Tortas/Hamburguesas", price: 65 },
            { id: 28, name: "Torta de Pierna Adobada de Puerco", category: "Tortas/Hamburguesas", price: 85 },
            { id: 29, name: "Torta Combinada (Cubana)", category: "Tortas/Hamburguesas", price: 110 },
            { id: 30, name: "Hamburguesa Clásica", category: "Tortas/Hamburguesas", price: 85 },
            { id: 31, name: "Hamburguesa Especial", category: "Tortas/Hamburguesas", price: 120 },
            { id: 32, name: "Sincronizadas", category: "Tortas/Hamburguesas", price: 75 },
            { id: 33, name: "Sincronizadas Especiales", category: "Tortas/Hamburguesas", price: 90 },
            { id: 34, name: "Sándwich de Pollo", category: "Tortas/Hamburguesas", price: 65 },
            { id: 35, name: "Sándwich Club", category: "Tortas/Hamburguesas", price: 95 },
            { id: 36, name: "Salchipapas", category: "Tortas/Hamburguesas", price: 80 },
            { id: 37, name: "Salchipapas Especiales", category: "Tortas/Hamburguesas", price: 110 },
            { id: 38, name: "Torta de Pierna Adobada", category: "Tortas/Hamburguesas", price: 85 },
            
            // Bebidas (11 productos)
            { id: 39, name: "Licuado de Plátano", category: "Bebidas", price: 35 },
            { id: 40, name: "Licuado de Fresa", category: "Bebidas", price: 35 },
            { id: 41, name: "Licuado de Chocolate", category: "Bebidas", price: 35 },
            { id: 42, name: "Limonada", category: "Bebidas", price: 25 },
            { id: 43, name: "Naranjada", category: "Bebidas", price: 30 },
            { id: 44, name: "Vaso de Leche", category: "Bebidas", price: 20 },
            { id: 45, name: "Café de Olla", category: "Bebidas", price: 25 },
            { id: 46, name: "Agua para Nescafé", category: "Bebidas", price: 15 },
            { id: 47, name: "Jugo de Naranja Natural", category: "Bebidas", price: 40 },
            { id: 48, name: "Refresco", category: "Bebidas", price: 30 },
            { id: 49, name: "Agua de Sabor del Día", category: "Bebidas", price: 25 }
        ];
        
        localStorage.setItem('fondaLasFloresProducts', JSON.stringify(initialProducts));
        console.log('✅ 49 productos inicializados correctamente');
    }
    return JSON.parse(localStorage.getItem('fondaLasFloresProducts')) || [];
}

// ===== COMPATIBILIDAD DE PRODUCTOS =====
// Asegurar que todos los productos tengan subcategoría
function getProductsWithCompatibility() {
    const products = JSON.parse(localStorage.getItem('fondaLasFloresProducts')) || [];
    
    return products.map(product => {
        if (!product.subcategory) {
            return {
                ...product,
                subcategory: product.category
            };
        }
        return product;
    });
}

// ===== AGREGAR AL CARRITO =====
// Agregar productos al carrito
function addToCart(name, price, category, pedidoId = null) {
    try {
        console.log(`🛒 Intentando agregar: ${name} - $${price} - ${category}`);
        
        // CASO ESPECIAL: PRODUCTOS DE TACOS/GORDITAS
        if (category === "Tacos/Gorditas" || name.includes("Taco") || name.includes("Gordita") || name.includes("Quesadilla") || name.includes("Sope")) {
            return handleCustomProduct(name, price, category, pedidoId);
        }
        
        // PRODUCTOS NORMALES
        const products = getProductsWithCompatibility();
        let product = products.find(p => p.name === name && p.category === category);
        
        if (!product) {
            product = products.find(p => p.name === name);
            if (product) {
                console.log(`🔍 Búsqueda flexible: ${name} encontrado en categoría ${product.category}`);
                category = product.category;
            }
        }
        
        if (!product) {
            console.log(`❌ Producto no encontrado en BD: ${name}`);
            showNotification(`❌ "${name}" no está disponible actualmente`, 'error');
            return false;
        } else {
            price = product.price;
        }
        
        const actualPedidoId = pedidoId || 'pedido_' + Date.now();
        const existingItem = cart.find(item => 
            item.name === name && 
            item.category === category && 
            item.pedidoId === actualPedidoId
        );

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            const cartItem = {
                name: name,
                price: price,
                category: category,
                quantity: 1,
                pedidoId: actualPedidoId,
                productId: product.id
            };
            
            if (product.subcategory) cartItem.subcategory = product.subcategory;
            if (product.description) cartItem.description = product.description;
            if (product.image) cartItem.image = product.image;
            
            cart.push(cartItem);
        }

        localStorage.setItem('fondaLasFloresCart', JSON.stringify(cart));
        updateCartCount();
        showNotification(`${name} agregado al carrito ✅`);
        return true;

    } catch (error) {
        console.error('💥 Error en addToCart:', error);
        showNotification('❌ Error al agregar al carrito', 'error');
        return false;
    }
}

// ===== MANEJO DE PRODUCTOS PERSONALIZADOS =====
// Para productos de Tacos/Gorditas
function handleCustomProduct(name, price, category, pedidoId) {
    const products = getProductsWithCompatibility();
    
    let baseProduct = null;
    if (name.includes("Taco")) baseProduct = "Tacos";
    else if (name.includes("Gordita de Migajas")) baseProduct = "Gorditas de Migajas";
    else if (name.includes("Gordita")) baseProduct = "Gorditas";
    else if (name.includes("Sope")) baseProduct = "Sopes";
    else if (name.includes("Quesadilla")) baseProduct = "Quesadillas";
    
    const baseProductData = products.find(p => p.name === baseProduct && p.category === "Tacos/Gorditas");
    const actualPedidoId = pedidoId || 'pedido_' + Date.now();
    
    const existingItem = cart.find(item => 
        item.name === name && 
        item.category === category && 
        item.pedidoId === actualPedidoId
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        const cartItem = {
            name: name,
            price: price,
            category: category,
            quantity: 1,
            pedidoId: actualPedidoId,
            productId: baseProductData ? baseProductData.id : 0,
            isCustom: true,
            baseProduct: baseProduct
        };
        
        if (baseProductData) {
            cartItem.category = baseProductData.category;
            if (baseProductData.subcategory) cartItem.subcategory = baseProductData.subcategory;
            if (baseProductData.description) cartItem.description = baseProductData.description;
            if (baseProductData.image) cartItem.image = baseProductData.image;
        }
        
        cart.push(cartItem);
    }

    localStorage.setItem('fondaLasFloresCart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${name} agregado al carrito ✅`);
    return true;
}

// ===== ACTUALIZAR CONTADOR DEL CARRITO =====
// Actualizar número de items en el carrito
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// ===== NOTIFICACIONES =====
// Mostrar mensajes temporales en pantalla
function showNotification(message, type = 'success') {
    const existingNotifications = document.querySelectorAll('.custom-notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = 'custom-notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: ${type === 'error' ? '#e74c3c' : '#27ae60'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 10000;
        font-weight: bold;
        max-width: 300px;
        animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '1';
    }, 10);

    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// ===== ESTILOS PARA NOTIFICACIONES =====
// Agregar animaciones CSS
if (!document.querySelector('#notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        .custom-notification {
            transition: opacity 0.3s;
        }
    `;
    document.head.appendChild(style);
}

// ===== MODAL DEL CARRITO =====
// Abrir modal del carrito
function openCartModal() {
    document.getElementById('cartModal').style.display = 'flex';
    updateCartDisplay();
}

// Cerrar modal del carrito
function closeCartModal() {
    document.getElementById('cartModal').style.display = 'none';
}

// ===== MODAL DEL FORMULARIO =====
// Abrir modal de checkout
function openCheckoutModal() {
    document.getElementById('checkout-modal').style.display = 'flex';
}

// Cerrar modal de checkout
function closeCheckoutModal() {
    document.getElementById('checkout-modal').style.display = 'none';
}

// ===== MOSTRAR CARRITO EN MODAL =====
// Actualizar la vista del carrito
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart-message"><p>Tu carrito está vacío</p></div>';
        cartTotal.textContent = 'Total: $0.00 MXN';
    } else {
        let total = 0;
        
        const pedidos = {};
        cart.forEach((item, index) => {
            if (!pedidos[item.pedidoId]) {
                pedidos[item.pedidoId] = [];
            }
            pedidos[item.pedidoId].push({...item, originalIndex: index});
        });

        Object.values(pedidos).forEach((pedido, pedidoIndex) => {
            if (pedidoIndex > 0) {
                const separator = document.createElement('div');
                separator.className = 'pedido-separator';
                separator.textContent = '─── Pedido adicional ───';
                separator.style.cssText = 'border-top: 2px dashed #ccc; margin: 1rem 0; padding: 0.5rem 0; font-style: italic; color: #666; text-align: center;';
                cartItems.appendChild(separator);
            }
            
            pedido.forEach(itemData => {
                const item = itemData;
                const index = itemData.originalIndex;
                
                let currentPrice = item.price;
                
                if (!item.isCustom) {
                    const products = getProductsWithCompatibility();
                    const currentProduct = products.find(p => p.name === item.name && p.category === item.category);
                    currentPrice = currentProduct ? currentProduct.price : item.price;
                    
                    if (currentPrice !== item.price) {
                        item.price = currentPrice;
                    }
                }
                
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                const cartItemElement = document.createElement('div');
                cartItemElement.className = 'cart-item';
                cartItemElement.innerHTML = `
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-category">${item.category}</div>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn" onclick="changeQuantity(${index}, ${item.quantity - 1})">-</button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn" onclick="changeQuantity(${index}, ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <div class="cart-item-price">$${itemTotal.toFixed(2)} MXN</div>
                `;
                cartItems.appendChild(cartItemElement);
            });
        });
        
        localStorage.setItem('fondaLasFloresCart', JSON.stringify(cart));
        cartTotal.textContent = `Total: $${total.toFixed(2)} MXN`;
    }
}

// ===== CAMBIAR CANTIDAD EN CARRITO =====
// Aumentar o disminuir cantidad
function changeQuantity(index, newQuantity) {
    if (newQuantity <= 0) {
        cart.splice(index, 1);
    } else {
        cart[index].quantity = newQuantity;
    }
    localStorage.setItem('fondaLasFloresCart', JSON.stringify(cart));
    updateCartDisplay();
    updateCartCount();
}

// ===== REALIZAR PEDIDO =====
// Al hacer clic en "Realizar Pedido"
function checkout() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío. Agrega algunos productos primero.');
        return;
    }
    
    const products = getProductsWithCompatibility();
    const invalidItems = cart.filter(item => 
        !item.isCustom && !products.some(p => p.name === item.name && p.category === item.category)
    );
    
    if (invalidItems.length > 0) {
        showNotification(`Algunos productos ya no están disponibles. Serán removidos del carrito.`, 'error');
        cart = cart.filter(item => 
            item.isCustom || products.some(p => p.name === item.name && p.category === item.category)
        );
        localStorage.setItem('fondaLasFloresCart', JSON.stringify(cart));
        updateCartDisplay();
        updateCartCount();
        return;
    }
    
    closeCartModal();
    openCheckoutModal();
}

// ===== PROCESAR PEDIDO =====
// Función O: Enviar pedido por WhatsApp
function processOrder() {
    const name = document.getElementById('user-name').value;
    const address = document.getElementById('user-address').value;
    const phone = document.getElementById('user-phone').value;
    const payment = document.getElementById('user-payment').value;

    if (!name || !address || !phone || !payment) {
        alert('Por favor, completa todos los campos del formulario.');
        return;
    }

    let message = `¡Hola, me gustaría hacer un pedido! Aquí está la información:\n\n`;

    const pedidos = {};
    cart.forEach((item, index) => {
        const pedidoId = item.pedidoId || 'sin_grupo';
        if (!pedidos[item.pedidoId]) {
            pedidos[item.pedidoId] = [];
        }
        pedidos[item.pedidoId].push(item);
    });

    Object.values(pedidos).forEach((pedido, pedidoIndex) => {
        if (pedidoIndex > 0) {
            message += `\n─── Pedido adicional ───\n`;
        }
        
        pedido.forEach(item => {
            message += `• ${item.quantity} x ${item.name} - $${(item.price * item.quantity).toFixed(2)}\n`;
        });
    });

    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    message += `\n*Total: $${subtotal.toFixed(2)} MXN*\n\n`;
    message += `--- Datos del cliente ---\n`;
    message += `*Nombre:* ${name}\n`;
    message += `*Dirección:* ${address}\n`;
    message += `*Teléfono:* ${phone}\n`;
    message += `*Forma de pago:* ${payment}\n`;

    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = "524461445561";

    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');

    // Guardar en historial
    const orderData = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        items: [...cart],
        total: subtotal,
        customerName: name,
        status: 'pendiente'
    };
    
    orderHistory.unshift(orderData);
    localStorage.setItem('fondaLasFloresOrderHistory', JSON.stringify(orderHistory));

    cart = [];
    localStorage.setItem('fondaLasFloresCart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
    closeCheckoutModal();
}

// CHATBOT - SISTEMA

// ===== ESTADO DEL CHATBOT =====
let chatbotState = {
    currentStep: 'welcome',
    orderInProgress: false,
    orderItems: [],
    userData: {},
    selectedProduct: null
};

// ===== CONTROL DEL CHATBOT =====
// Mostrar/ocultar la ventana del chatbot
function toggleChatbot() {
    const box = document.getElementById('chatbot-box');
    if (box.style.display === 'flex') {
        box.style.display = 'none';
    } else {
        box.style.display = 'flex';
        setTimeout(() => {
            const input = document.getElementById("chatbot-input");
            if (input) input.focus();
        }, 100);
        
        const messages = document.getElementById("chatbot-messages");
        if (messages.children.length <= 1) {
            showWelcomeMessage();
        }
    }
}

// Cerrar el chatbot
function closeChatbot() {
    document.getElementById('chatbot-box').style.display = 'none';
    chatbotState = {
        currentStep: 'welcome',
        orderInProgress: false,
        orderItems: [],
        userData: {},
        selectedProduct: null
    };
}

// ===== MENSAJE DE BIENVENIDA =====
// Mostrar el primer mensaje
function showWelcomeMessage() {
    const messages = document.getElementById("chatbot-messages");
    const welcomeDiv = document.createElement("div");
    welcomeDiv.classList.add("bot-message");
    welcomeDiv.innerHTML = `
        ¡Hola! 👋 Soy el asistente virtual de <strong>Fonda Las Flores</strong>.<br><br>
        <strong>Puedo ayudarte con:</strong><br>
        • 📋 <strong>Ver nuestro menú completo</strong> (49 platillos)<br>
        • 🛒 <strong>Hacer un pedido paso a paso</strong><br>
        • 🕐 <strong>Informarte sobre horarios</strong><br>
        • 📍 <strong>Darte nuestra ubicación</strong><br>
        • 💰 <strong>Ver promociones activas</strong><br>
        • ⭐ <strong>Tus pedidos favoritos</strong><br><br>
        <strong>Prueba escribir:</strong><br>
        • "quiero ordenar una torta cubana"<br>
        • "ver menú de bebidas"<br>
        • "promociones"<br>
        • "tiempo de entrega"<br><br>
        <small>O selecciona una opción rápida:</small>
        <div class="quick-buttons">
            <button class="quick-btn" onclick="handleQuickAction('menu')">📋 Ver Menú</button>
            <button class="quick-btn" onclick="handleQuickAction('order')">🛒 Ordenar</button>
            <button class="quick-btn" onclick="handleQuickAction('promotions')">💰 Promociones</button>
            <button class="quick-btn" onclick="handleQuickAction('hours')">🕐 Horarios</button>
            <button class="quick-btn" onclick="handleQuickAction('location')">📍 Ubicación</button>
            <button class="quick-btn" onclick="handleQuickAction('favorites')">⭐ Favoritos</button>
            <button class="quick-btn" onclick="handleQuickAction('history')">📋 Historial</button>
        </div>
    `;
    messages.appendChild(welcomeDiv);
    messages.scrollTop = messages.scrollHeight;
}

// ===== ACCIONES RÁPIDAS =====
// Manejar los botones de acción rápida
function handleQuickAction(action) {
    switch(action) {
        case 'menu':
            showMenu();
            break;
        case 'order':
            startOrderProcess();
            break;
        case 'promotions':
            showPromotions();
            break;
        case 'hours':
            showHours();
            break;
        case 'location':
            showLocation();
            break;
        case 'favorites':
            showFavorites();
            break;
        case 'history':
            showOrderHistory();
            break;
        case 'delivery':
            showDeliveryInfo();
            break;
        case 'suggestions':
            showDailySuggestions();
            break;
        case 'payment':
            showPaymentMethods();
            break;
        case 'allergens':
            showAllergensInfo();
            break;
        default:
            console.log('Acción no reconocida:', action);
    }
}

// ===== ENVIAR MENSAJE AL CHATBOT =====
// Procesar lo que el usuario escribe
function sendChat() {
    const input = document.getElementById("chatbot-input");
    const userMessage = input.value.trim();
    const messages = document.getElementById("chatbot-messages");

    if (userMessage === "") return;

    const userDiv = document.createElement("div");
    userDiv.classList.add("user-message");
    userDiv.textContent = userMessage;
    messages.appendChild(userDiv);

    input.value = "";

    showTypingIndicator();
    
    setTimeout(() => {
        removeTypingIndicator();
        
        if (chatbotState.orderInProgress) {
            handleOrderFlow(userMessage.toLowerCase());
        } else {
            handleGeneralQuery(userMessage.toLowerCase());
        }

        messages.scrollTop = messages.scrollHeight;
        
        setTimeout(() => {
            input.focus();
        }, 100);
    }, 800);
}

// ===== INDICADOR DE ESCRIBIENDO =====
// Mostrar "escribiendo..."
function showTypingIndicator() {
    const messages = document.getElementById("chatbot-messages");
    const typingDiv = document.createElement("div");
    typingDiv.id = "typing-indicator";
    typingDiv.classList.add("bot-message");
    typingDiv.innerHTML = `<em>Escribiendo...</em>`;
    messages.appendChild(typingDiv);
    messages.scrollTop = messages.scrollHeight;
}

// Función V: Remover el indicador
function removeTypingIndicator() {
    const typingDiv = document.getElementById("typing-indicator");
    if (typingDiv) {
        typingDiv.remove();
    }
}

// ===== CONSULTAS GENERALES =====
// preguntas generales
function handleGeneralQuery(message) {
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");

    // PALABRAS CLAVE PARA DIFERENTES CONSULTAS
    
    // Saludos
    if (message.includes('hola') || message.includes('buenos días') || message.includes('buenas tardes')) {
        botDiv.innerHTML = `¡Hola! 😊 ¿En qué puedo ayudarte hoy?`;
    }
    
    // Ayuda
    else if (message.includes('ayuda') || message.includes('help')) {
        botDiv.innerHTML = `🆘 <strong>¿Necesitas ayuda?</strong><br><br>
            Puedo ayudarte con:<br>
            • <strong>"ver menú"</strong> - Mostrar nuestro menú completo<br>
            • <strong>"hacer pedido"</strong> - Comenzar un nuevo pedido<br>
            • <strong>"horarios"</strong> - Ver horarios de atención<br>
            • <strong>"promociones"</strong> - Ofertas y descuentos<br>
            • <strong>"ubicación"</strong> - Nuestra dirección<br>
            • <strong>"favoritos"</strong> - Tus productos favoritos<br>
            • <strong>"historial"</strong> - Pedidos anteriores<br>
            • <strong>"entrega"</strong> - Tiempo de entrega<br>
            • <strong>"pago"</strong> - Métodos de pago<br>
            • <strong>"alérgenos"</strong> - Información nutricional<br><br>
            También puedes usar los botones rápidos 😊`;
    }
    
    // Cómo estás
    else if (message.includes('que tal') || message.includes('cómo estás')) {
        botDiv.innerHTML = `¡Muy bien, gracias! 😊 Listo para ayudarte con tu pedido en <strong>Fonda Las Flores</strong>. ¿En qué puedo asistirte?`;
    }
    
    // Recomendaciones
    else if (message.includes('recomendación') || message.includes('recomienda') || message.includes('sugerencia')) {
        showDailySuggestions();
        return;
    }
    
    // Vaciar carrito
    else if (message.includes('vaciar carrito') || message.includes('limpiar carrito')) {
        cart = [];
        localStorage.setItem('fondaLasFloresCart', JSON.stringify(cart));
        updateCartCount();
        botDiv.innerHTML = `🗑️ <strong>¡Carrito vaciado!</strong><br>Tu carrito ahora está vacío. ¿Te gustaría comenzar un nuevo pedido?`;
    }
    
    // Estadísticas
    else if (message.includes('cuántos productos') || message.includes('cuantos platillos')) {
        const products = getProductsWithCompatibility();
        const categories = [...new Set(products.map(p => p.category))];
        
        let statsHTML = `📊 <strong>ESTADÍSTICAS DEL MENÚ</strong><br><br>`;
        statsHTML += `• <strong>Total de platillos:</strong> ${products.length}<br>`;
        statsHTML += `• <strong>Categorías disponibles:</strong> ${categories.length}<br>`;
        
        categories.forEach(cat => {
            const count = products.filter(p => p.category === cat).length;
            statsHTML += `• ${getCategoryIcon(cat)} ${cat}: ${count} platillos<br>`;
        });
        
        statsHTML += `<br><em>¡Tenemos una gran variedad para todos los gustos! 🍽️</em>`;
        
        botDiv.innerHTML = statsHTML;
    }
    
    // Tiempo de entrega
    else if (message.includes('tiempo') || message.includes('entrega') || message.includes('llegar')) {
        showDeliveryInfo();
        return;
    }
    
    // Promociones
    else if (message.includes('promoción') || message.includes('promociones') || message.includes('oferta') || message.includes('descuento')) {
        showPromotions();
        return;
    }
    
    // Métodos de pago
    else if (message.includes('pago') || message.includes('tarjeta') || message.includes('efectivo')) {
        showPaymentMethods();
        return;
    }
    
    // Alérgenos
    else if (message.includes('alérgeno') || message.includes('alergeno') || message.includes('sin gluten') || message.includes('vegetariano')) {
        showAllergensInfo();
        return;
    }
    
    // Favoritos
    else if (message.includes('favorito') || message.includes('preferido')) {
        showFavorites();
        return;
    }
    
    // Historial
    else if (message.includes('historial') || message.includes('anterior') || message.includes('pasado')) {
        showOrderHistory();
        return;
    }
    
    // Menú completo
    else if (message.includes('menú') || message.includes('menu') || message.includes('platillos')) {
        showMenu();
        return;
    }
    
    // Horarios
    else if (message.includes('horario') || message.includes('hora') || message.includes('abren') || message.includes('cierran')) {
        showHours();
        return;
    }
    
    // Ubicación
    else if (message.includes('ubicación') || message.includes('dirección') || message.includes('donde') || message.includes('dónde')) {
        showLocation();
        return;
    }
    
    // Hacer pedido
    else if (message.includes('pedido') || message.includes('orden') || message.includes('comprar') || message.includes('ordenar')) {
        startOrderProcess();
        return;
    }
    
    // Precios
    else if (message.includes('precio') || message.includes('cuánto') || message.includes('cuesta')) {
        showPrices();
        return;
    }
    
    // Teléfono/contacto
    else if (message.includes('teléfono') || message.includes('telefono') || message.includes('contacto')) {
        botDiv.innerHTML = `📞 Nuestro teléfono es: <strong>(441) 1157720</strong><br>
                           También puedes contactarnos por WhatsApp: <a href="https://wa.me/524461445561" target="_blank" class="whatsapp-link">📱 Abrir WhatsApp</a>`;
    }
    
    // Agradecimientos
    else if (message.includes('gracias') || message.includes('thanks')) {
        botDiv.innerHTML = `¡De nada! 😊 ¿Hay algo más en lo que pueda ayudarte?`;
    }
    
    // Despedidas
    else if (message.includes('adiós') || message.includes('chao') || message.includes('bye')) {
        botDiv.innerHTML = `¡Hasta luego! 👋 Que tengas un excelente día. ¡Te esperamos en Fonda Las Flores!`;
    }
    
    // BÚSQUEDA DE PRODUCTOS
    else {
        const matchedProducts = searchProducts(message);
        
        if (matchedProducts.length > 0) {
            let productsHTML = `🔍 <strong>Encontré estos productos:</strong><br><br>`;
            
            matchedProducts.forEach(product => {
                const isFavorite = favoriteProducts.some(fav => fav.id === product.id);
                productsHTML += `
                    <div class="product-item" style="margin: 10px 0; padding: 10px; border: 1px solid #ddd; border-radius: 5px; background: #f9f9f9;">
                        <strong>${product.name}</strong><br>
                        <span>Categoría: ${product.category}</span><br>
                        <span>Precio: <strong>$${product.price.toFixed(2)}</strong></span><br>
                        <div style="margin-top: 5px;">
                            <button class="add-to-cart-btn" onclick="addProductToCart('${product.name.replace(/'/g, "\\'")}', ${product.price}, '${product.category.replace(/'/g, "\\'")}')" style="background: var(--accent-color); color: white; border: none; padding: 8px 15px; border-radius: 4px; cursor: pointer; font-weight: bold;">
                                ➕ Agregar
                            </button>
                            <button class="quick-btn" onclick="startOrderWithProduct('${product.name.replace(/'/g, "\\'")}')" style="background: var(--primary-color); color: white; border: none; padding: 8px 15px; border-radius: 4px; cursor: pointer; margin-left: 5px; font-weight: bold;">
                                🛒 Ordenar
                            </button>
                            <button class="favorite-btn" onclick="toggleFavorite(${product.id}, '${product.name.replace(/'/g, "\\'")}', ${product.price}, '${product.category.replace(/'/g, "\\'")}')" style="background: ${isFavorite ? '#ffd700' : '#ccc'}; color: ${isFavorite ? '#000' : '#333'}; border: none; padding: 8px 15px; border-radius: 4px; cursor: pointer; margin-left: 5px; font-weight: bold;">
                                ${isFavorite ? '★ Quitar' : '☆ Favorito'}
                            </button>
                        </div>
                    </div>
                `;
            });
            
            productsHTML += `<br><small>¿Quieres ordenar alguno de estos productos?</small>`;
            
            botDiv.innerHTML = productsHTML;
        } else {
            botDiv.innerHTML = `🤔 No estoy seguro de entenderte completamente. Puedo ayudarte con:
                <br>• 📋 <strong>Menú completo (49 platillos)</strong>
                <br>• 🛒 <strong>Hacer pedidos</strong>
                <br>• 💰 <strong>Promociones</strong>
                <br>• 🕐 <strong>Horarios</strong>
                <br>• 📍 <strong>Ubicación</strong>
                <br>• ⭐ <strong>Favoritos</strong>
                <br>• 📋 <strong>Historial</strong>
                <br><br>
                <small>¿Qué te gustaría saber?</small>`;
        }
    }

    messages.appendChild(botDiv);
}

// ===== BÚSQUEDA DE PRODUCTOS =====
// Buscar productos por nombre o categoría
function searchProducts(query) {
    const products = getProductsWithCompatibility();
    query = query.toLowerCase().trim();
    
    const exactMatches = products.filter(p => 
        p.name.toLowerCase() === query || 
        p.name.toLowerCase().includes(query)
    );
    
    const partialMatches = products.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    );
    
    const allMatches = [...exactMatches, ...partialMatches];
    const uniqueMatches = allMatches.filter((product, index, self) =>
        index === self.findIndex(p => p.id === product.id)
    );
    
    return uniqueMatches.slice(0, 5);
}

// ===== MOSTRAR MENÚ COMPLETO =====
// Mostrar todo el menú
function showMenu() {
    const products = getProductsWithCompatibility();
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    const categories = {};
    products.forEach(product => {
        if (!categories[product.category]) {
            categories[product.category] = [];
        }
        categories[product.category].push(product);
    });
    
    let menuHTML = `
        📋 <strong>MENÚ COMPLETO - FONDA LAS FLORES</strong><br>
        <small>${products.length} deliciosos platillos disponibles</small><br><br>
    `;
    
    Object.keys(categories).forEach(category => {
        menuHTML += `<strong>${getCategoryIcon(category)} ${category.toUpperCase()}</strong><br>`;
        
        categories[category].forEach(product => {
            menuHTML += `• ${product.name} - <strong>$${product.price.toFixed(2)}</strong><br>`;
        });
        
        menuHTML += `<br>`;
    });
    
    menuHTML += `
        <em>💡 ¿Listo para ordenar? Escribe "quiero ordenar" o selecciona la opción.</em>
        
        <div class="quick-buttons">
            <button class="quick-btn" onclick="startOrderProcess()">🛒 Hacer Pedido</button>
            <button class="quick-btn" onclick="showPrices()">💰 Ver Precios</button>
            <button class="quick-btn" onclick="showDailySuggestions()">🎯 Sugerencias</button>
            <button class="quick-btn" onclick="toggleChatbot()">❌ Cerrar Menú</button>
        </div>
    `;
    
    botDiv.innerHTML = menuHTML;
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
}

// ===== MOSTRAR PRECIOS =====
// Mostrar precios por categoría
function showPrices() {
    const products = getProductsWithCompatibility();
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    const categories = {};
    products.forEach(product => {
        if (!categories[product.category]) {
            categories[product.category] = [];
        }
        categories[product.category].push(product);
    });
    
    let pricesHTML = `
        💰 <strong>PRECIOS ACTUALIZADOS - TODAS LAS CATEGORÍAS</strong><br><br>
    `;
    
    Object.keys(categories).forEach(category => {
        const categoryProducts = categories[category];
        pricesHTML += `<strong>${getCategoryIcon(category)} ${category}:</strong><br>`;
        
        categoryProducts.forEach(product => {
            pricesHTML += `• ${product.name} - $${product.price.toFixed(2)}<br>`;
        });
        
        pricesHTML += `<br>`;
    });
    
    pricesHTML += `
        <em>💡 ¿Te interesa algún platillo en específico? Puedo ayudarte a agregarlo a tu pedido.</em>
        
        <div class="quick-buttons">
            <button class="quick-btn" onclick="showMenu()">📋 Ver Menú Completo</button>
            <button class="quick-btn" onclick="startOrderProcess()">🛒 Ordenar Ahora</button>
        </div>
    `;
    
    botDiv.innerHTML = pricesHTML;
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
}

// ===== MOSTRAR HORARIOS =====
// Mostrar horarios de atención
function showHours() {
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    botDiv.innerHTML = `
        🕐 <strong>HORARIOS DE ATENCIÓN</strong><br><br>
        
        <strong>Lunes a Domingo:</strong><br>
        • 8:00 AM - 8:00 PM<br><br>
        
        <strong>Servicio a Domicilio:</strong><br>
        • 9:00 AM - 7:30 PM<br><br>
        
        <strong>Último pedido:</strong> 7:00 PM<br><br>
        
        <em>📍 Mariano Matamoros #2, Centro, Jalpan de Serra, Qro.</em><br><br>
        
        <div class="quick-buttons">
            <button class="quick-btn" onclick="showLocation()">📍 Ver Ubicación</button>
            <button class="quick-btn" onclick="showDeliveryInfo()">🚚 Tiempo Entrega</button>
            <button class="quick-btn" onclick="startOrderProcess()">🛒 Ordenar Ahora</button>
        </div>
    `;
    
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
}

// ===== MOSTRAR UBICACIÓN =====
// Mostrar dirección
function showLocation() {
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    botDiv.innerHTML = `
        📍 <strong>UBICACIÓN FONDA LAS FLORES</strong><br><br>
        
        <strong>Dirección:</strong><br>
        Mariano Matamoros #2, Centro<br>
        Jalpan de Serra, Querétaro<br><br>
        
        <strong>Teléfono:</strong> (441) 1157720<br>
        <strong>WhatsApp:</strong> 446 144 5561<br><br>
        
        <em>¡Te esperamos! 🏠</em><br><br>
        
        <div class="quick-buttons">
            <button class="quick-btn" onclick="openMaps()">🗺️ Abrir en Maps</button>
            <button class="quick-btn" onclick="showHours()">🕐 Ver Horarios</button>
            <button class="quick-btn" onclick="showDeliveryInfo()">🚚 Zonas de Entrega</button>
        </div>
    `;
    
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
}

// ===== ABRIR MAPS =====
// Abrir Google Maps
function openMaps() {
    const address = "Mariano Matamoros #2, Centro, Jalpan de Serra, Querétaro";
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
}

// ===== INICIAR PROCESO DE PEDIDO =====
// Comenzar un nuevo pedido
function startOrderProcess() {
    const products = getProductsWithCompatibility();
    
    chatbotState.orderInProgress = true;
    chatbotState.currentStep = 'asking_category';
    chatbotState.selectedProduct = null;
    
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    // Obtener TODAS las categorías (sin slice)
    const categories = [...new Set(products.map(p => p.category))];
    
    botDiv.innerHTML = `
        🛒 <strong>¡EMPEZCEMOS TU PEDIDO!</strong><br><br>
        
        <strong>Puedes:</strong><br>
        1️⃣ <strong>Escribir</strong> el nombre exacto de un producto<br>
        2️⃣ <strong>Escribir</strong> una categoría<br>
        3️⃣ <strong>Seleccionar</strong> una categoría rápida<br><br>
        
        <strong>Ejemplos de lo que puedes escribir:</strong><br>
        • "Torta Cubana"<br>
        • "Mole poblano"<br>
        • "Bebidas"<br>
        • "Refresco"<br><br>
        
        <div class="quick-buttons">
            ${categories.map(category => 
                `<button class="quick-btn" onclick="showCategoryProducts('${category.replace(/'/g, "\\'")}')">
                    ${getCategoryIcon(category)} ${category}
                </button>`
            ).join('')}
        </div>
        <br>
        <small>¡Escribe ahora lo que deseas ordenar! 👇</small>
    `;
    
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
}

// ===== INICIAR PEDIDO CON PRODUCTO ESPECÍFICO =====
// Iniciar pedido con producto específico
function startOrderWithProduct(productName) {
    chatbotState.orderInProgress = true;
    chatbotState.currentStep = 'asking_category';
    
    const products = getProductsWithCompatibility();
    const product = products.find(p => p.name === productName);
    
    if (product) {
        chatbotState.selectedProduct = product;
        chatbotState.currentStep = 'asking_quantity';
        
        const messages = document.getElementById("chatbot-messages");
        const botDiv = document.createElement("div");
        botDiv.classList.add("bot-message");
        
        botDiv.innerHTML = `
            ✅ Seleccionaste: <strong>${product.name}</strong><br>
            💰 Precio: <strong>$${product.price.toFixed(2)}</strong><br><br>
            📝 ¿Cuántas unidades deseas? (escribe un número)<br>
            <small>Ejemplo: 1, 2, 3...</small>
        `;
        
        messages.appendChild(botDiv);
        messages.scrollTop = messages.scrollHeight;
    }
}

// ===== MOSTRAR PRODUCTOS POR CATEGORÍA =====
// Mostrar productos de una categoría específica
function showCategoryProducts(category) {
    const products = getProductsWithCompatibility();
    const categoryProducts = products.filter(p => p.category === category);
    
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    if (categoryProducts.length === 0) {
        botDiv.innerHTML = `
            <strong>${getCategoryIcon(category)} ${category}</strong><br><br>
            <p>⚠️ No hay productos disponibles en esta categoría en este momento.</p>
            <p>Por favor selecciona otra categoría.</p>
        `;
    } else {
        let productsHTML = `
            <strong>${getCategoryIcon(category)} ${category}</strong><br>
            <small>${categoryProducts.length} productos disponibles</small><br><br>
        `;
        
        categoryProducts.forEach(product => {
            const isFavorite = favoriteProducts.some(fav => fav.id === product.id);
            productsHTML += `
                <div class="product-item" style="margin: 10px 0; padding: 10px; border: 1px solid #ddd; border-radius: 5px; background: #f9f9f9;">
                    <strong>${product.name}</strong><br>
                    <span>Precio: <strong>$${product.price.toFixed(2)}</strong></span><br>
                    <div style="margin-top: 5px;">
                        <button class="add-to-cart-btn" onclick="addProductToCart('${product.name.replace(/'/g, "\\'")}', ${product.price}, '${category.replace(/'/g, "\\'")}')" style="background: var(--accent-color); color: white; border: none; padding: 8px 15px; border-radius: 4px; cursor: pointer; font-weight: bold;">
                            ➕ Agregar
                        </button>
                        <button class="quick-btn" onclick="startOrderWithProduct('${product.name.replace(/'/g, "\\'")}')" style="background: var(--primary-color); color: white; border: none; padding: 8px 15px; border-radius: 4px; cursor: pointer; margin-left: 5px; font-weight: bold;">
                            🛒 Ordenar
                        </button>
                        <button class="favorite-btn" onclick="toggleFavorite(${product.id}, '${product.name.replace(/'/g, "\\'")}', ${product.price}, '${category.replace(/'/g, "\\'")}')" style="background: ${isFavorite ? '#ffd700' : '#ccc'}; color: ${isFavorite ? '#000' : '#333'}; border: none; padding: 8px 15px; border-radius: 4px; cursor: pointer; margin-left: 5px; font-weight: bold;">
                            ${isFavorite ? '★ Quitar' : '☆ Favorito'}
                        </button>
                    </div>
                </div>
            `;
        });
        
        productsHTML += `
            <br>
            <div class="quick-buttons">
                <button class="quick-btn" onclick="startOrderProcess()">📋 Ver Otras Categorías</button>
                <button class="quick-btn" onclick="finishOrder()">✅ Terminar Pedido</button>
                <button class="quick-btn" onclick="openCartModal(); closeChatbot();">🛒 Ver Carrito Actual</button>
            </div>
        `;
        
        botDiv.innerHTML = productsHTML;
    }
    
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
}

// ===== FLUJO DE PEDIDO POR TEXTO =====
// Manejar el diálogo paso a paso
function handleOrderFlow(message) {
    const messages = document.getElementById("chatbot-messages");
    const products = getProductsWithCompatibility();
    
    switch(chatbotState.currentStep) {
        case 'asking_category':
            handleCategoryOrProductSelection(message, products);
            break;
            
        case 'asking_quantity':
            handleQuantitySelection(message);
            break;
            
        case 'asking_more':
            handleMoreProducts(message);
            break;
            
        default:
            const botDiv = document.createElement("div");
            botDiv.classList.add("bot-message");
            botDiv.innerHTML = `🤔 No entendí eso. Por favor selecciona una categoría o escribe el nombre exacto del producto.`;
            messages.appendChild(botDiv);
    }
    
    messages.scrollTop = messages.scrollHeight;
}

// ===== MANEJAR SELECCIÓN DE CATEGORÍA/PRODUCTO =====
// Procesar selección de categoría/producto
function handleCategoryOrProductSelection(message, products) {
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    const categories = [...new Set(products.map(p => p.category))];
    const matchedCategory = categories.find(cat => 
        cat.toLowerCase().includes(message) || message.includes(cat.toLowerCase())
    );
    
    if (matchedCategory) {
        showCategoryProducts(matchedCategory);
        return;
    }
    
    const matchedProduct = products.find(product => 
        product.name.toLowerCase().includes(message) || 
        message.includes(product.name.toLowerCase())
    );
    
    if (matchedProduct) {
        chatbotState.selectedProduct = matchedProduct;
        chatbotState.currentStep = 'asking_quantity';
        
        botDiv.innerHTML = `
            ✅ Encontré: <strong>${matchedProduct.name}</strong><br>
            💰 Precio: <strong>$${matchedProduct.price.toFixed(2)}</strong><br><br>
            📝 ¿Cuántas unidades deseas? (escribe un número)<br>
            <small>Ejemplo: 1, 2, 3...</small>
        `;
    } else {
        botDiv.innerHTML = `
            ❌ No encontré "<strong>${message}</strong>"<br><br>
            💡 <strong>Sugerencias:</strong><br>
            • Escribe el nombre <strong>exacto</strong> del producto<br>
            • O selecciona una categoría:<br><br>
            
            <div class="quick-buttons">
                ${categories.map(category => 
                    `<button class="quick-btn" onclick="showCategoryProducts('${category.replace(/'/g, "\\'")}')">
                        ${getCategoryIcon(category)} ${category}
                    </button>`
                ).join('')}
            </div>
            
            <br><small>También puedes escribir "menú" para ver todas las opciones</small>
        `;
    }
    
    messages.appendChild(botDiv);
}

// ===== MANEJAR SELECCIÓN DE CANTIDAD =====
// Procesar cantidad seleccionada
function handleQuantitySelection(message) {
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    const quantity = parseInt(message);
    
    if (isNaN(quantity) || quantity <= 0 || quantity > 20) {
        botDiv.innerHTML = `
            ❌ Cantidad inválida: "<strong>${message}</strong>"<br><br>
            📝 Por favor escribe un número entre <strong>1 y 20</strong><br>
            <small>Ejemplo: 1, 2, 3, 4...</small>
        `;
    } else {
        const product = chatbotState.selectedProduct;
        const success = addToCart(product.name, product.price, product.category);
        
        if (success) {
            botDiv.innerHTML = `
                ✅ Agregado: <strong>${quantity} x ${product.name}</strong><br>
                💰 Subtotal: <strong>$${(product.price * quantity).toFixed(2)}</strong><br><br>
                ¿Deseas agregar otro producto?<br>
                <small>Escribe "sí" para continuar o "no" para terminar</small>
            `;
            
            chatbotState.currentStep = 'asking_more';
        } else {
            botDiv.innerHTML = `
                ❌ No se pudo agregar el producto.<br>
                Por favor intenta nuevamente o selecciona otro producto.
            `;
            chatbotState.currentStep = 'asking_category';
        }
    }
    
    messages.appendChild(botDiv);
}

// ===== MANEJAR SI QUIERE AGREGAR MÁS PRODUCTOS =====
// Preguntar si quiere agregar más productos
function handleMoreProducts(message) {
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    if (message === 'sí' || message === 'si' || message === 'yes' || message === 's') {
        chatbotState.currentStep = 'asking_category';
        
        const products = getProductsWithCompatibility();
        const categories = [...new Set(products.map(p => p.category))];
        
        botDiv.innerHTML = `
            👌 Perfecto! ¿Qué más te gustaría ordenar?<br><br>
            
            <strong>Escribe:</strong><br>
            • El nombre de un producto (ej: "Torta Cubana")<br>
            • Una categoría (ej: "Bebidas")<br>
            • O selecciona una categoría rápida:<br><br>
            
            <div class="quick-buttons">
                ${categories.map(category => 
                    `<button class="quick-btn" onclick="showCategoryProducts('${category.replace(/'/g, "\\'")}')">
                        ${getCategoryIcon(category)} ${category}
                    </button>`
                ).join('')}
            </div>
        `;
    } else if (message === 'no' || message === 'n' || message === 'terminar') {
        finishOrder();
        return;
    } else {
        botDiv.innerHTML = `
            🤔 No entendí: "<strong>${message}</strong>"<br><br>
            💡 Por favor responde:<br>
            • "<strong>sí</strong>" para agregar otro producto<br>
            • "<strong>no</strong>" para terminar tu pedido
        `;
    }
    
    messages.appendChild(botDiv);
}

// ===== AGREGAR PRODUCTO AL CARRITO DESDE CHATBOT =====
// Agregar producto desde chatbot
function addProductToCart(name, price, category) {
    const success = addToCart(name, price, category);
    
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    if (success) {
        botDiv.innerHTML = `✅ <strong>${name}</strong> agregado al carrito!<br>
                           <small>Puedes continuar agregando productos o terminar tu pedido.</small>`;
    } else {
        botDiv.innerHTML = `❌ <strong>${name}</strong> no pudo ser agregado.<br>
                           <small>El producto puede no estar disponible actualmente.</small>`;
    }
    
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
}

// ===== TERMINAR PEDIDO =====
// Finalizar proceso de pedido
function finishOrder() {
    chatbotState.orderInProgress = false;
    
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    botDiv.innerHTML = `
        🎉 <strong>¡PEDIDO LISTO!</strong><br><br>
        
        Has agregado productos a tu carrito. Ahora puedes:<br><br>
        
        <div class="quick-buttons">
            <button class="quick-btn" onclick="openCartModal(); closeChatbot();">🛒 Ver Carrito</button>
            <button class="quick-btn" onclick="startOrderProcess()">➕ Agregar Más</button>
            <button class="quick-btn" onclick="showCartSummary()">📊 Ver Resumen</button>
            <button class="quick-btn" onclick="showPromotions()">💰 Aplicar Promoción</button>
        </div>
        <br>
        <small>También puedes hacer tu pedido directamente por WhatsApp:</small><br>
        <a href="https://wa.me/524461445561" target="_blank" class="whatsapp-link">📱 Ordenar por WhatsApp</a>
    `;
    
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
}

// ===== RESUMEN DEL CARRITO =====
// Mostrar resumen del carrito
function showCartSummary() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    botDiv.innerHTML = `
        🛒 <strong>RESUMEN DE TU PEDIDO</strong><br><br>
        📦 <strong>Productos:</strong> ${totalItems}<br>
        💰 <strong>Total:</strong> $${totalPrice.toFixed(2)} MXN<br><br>
        <div class="quick-buttons">
            <button class="quick-btn" onclick="openCartModal(); closeChatbot();">📋 Ver Detalles</button>
            <button class="quick-btn" onclick="startOrderProcess()">➕ Agregar Más</button>
            <button class="quick-btn" onclick="checkout()">✅ Finalizar Pedido</button>
        </div>
    `;
    
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
}

// ===== NUEVAS FUNCIONALIDADES DEL CHATBOT =====

// Mostrar promociones activas
function showPromotions() {
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    botDiv.innerHTML = `
        🎉 <strong>¡PROMOCIONES ACTIVAS!</strong><br><br>
        
        <strong>🔥 OFERTA ESPECIAL DEL DÍA:</strong><br>
        • 2x1 en todos los licuados (3:00 PM - 6:00 PM)<br><br>
        
        <strong>💼 COMBO EJECUTIVO:</strong><br>
        • Plato del día + bebida = $100 (Ahorra $25)<br><br>
        
        <strong>👨‍👩‍👧‍👦 FAMILY PACK:</strong><br>
        • 4 tortas + 4 refrescos = $350 (Ahorra $70)<br><br>
        
        <strong>🎂 CUMPLEAÑOS:</strong><br>
        • Presenta tu INE y obtén 15% de descuento<br><br>
        
        <strong>📱 PEDIDO POR WHATSAPP:</strong><br>
        • 10% de descuento en tu primer pedido<br><br>
        
        <em>¡Promociones válidas hasta agotar existencia!</em><br><br>
        
        <div class="quick-buttons">
            <button class="quick-btn" onclick="startOrderProcess()">🛒 Aprovechar Ofertas</button>
            <button class="quick-btn" onclick="showMenu()">📋 Ver Menú</button>
            <button class="quick-btn" onclick="showHours()">🕐 Horarios</button>
        </div>
    `;
    
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
}

// Mostrar información de entrega
function showDeliveryInfo() {
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    botDiv.innerHTML = `
        🚚 <strong>INFORMACIÓN DE ENTREGA A DOMICILIO</strong><br><br>
        
        <strong>⏰ Tiempo de entrega estimado:</strong><br>
        • Centro de Jalpan: 20-30 minutos<br>
        • Zonas cercanas: 30-45 minutos<br>
        • Pedidos grandes: 45-60 minutos<br><br>
        
        <strong>📍 Zonas de entrega:</strong><br>
        • Centro de Jalpan (GRATIS)<br>
        • Col. El Panteón (+$10)<br>
        • Col. La Loma (+$15)<br>
        • Fuera de estas zonas: Consultar<br><br>
        
        <strong>📦 Mínimo de compra:</strong><br>
        • $80 para envío gratuito en Centro<br>
        • $100 para otras zonas<br><br>
        
        <strong>💵 Métodos de pago a domicilio:</strong><br>
        • Efectivo<br>
        • Transferencia bancaria<br>
        • Tarjeta (solo en local)<br><br>
        
        <div class="quick-buttons">
            <button class="quick-btn" onclick="showLocation()">📍 Ver Ubicación</button>
            <button class="quick-btn" onclick="showPaymentMethods()">💳 Métodos de Pago</button>
            <button class="quick-btn" onclick="startOrderProcess()">🛒 Ordenar Ahora</button>
        </div>
    `;
    
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
}

// Mostrar métodos de pago
function showPaymentMethods() {
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    botDiv.innerHTML = `
        💳 <strong>MÉTODOS DE PAGO ACEPTADOS</strong><br><br>
        
        <strong>🏪 EN LOCAL:</strong><br>
        • Efectivo<br>
        • Tarjeta débito/crédito (Visa, MasterCard)<br>
        • Transferencia SPEI<br><br>
        
        <strong>🏠 A DOMICILIO:</strong><br>
        • Efectivo (exacto por favor)<br>
        • Transferencia bancaria (anticipada)<br><br>
        
        <strong>📱 PAGOS DIGITALES:</strong><br>
        • PayPal (solo en local)<br>
        • Mercado Pago<br><br>
        
        <strong>🎫 VALE O CUPÓN:</strong><br>
        • Aceptamos vales de comida<br>
        • Cupones promocionales<br><br>
        
        <strong>⚠️ IMPORTANTE:</strong><br>
        • Para pagos con tarjeta a domicilio, se requiere anticipo<br>
        • Las propinas son apreciadas pero no obligatorias 😊<br><br>
        
        <div class="quick-buttons">
            <button class="quick-btn" onclick="showDeliveryInfo()">🚚 Entrega a Domicilio</button>
            <button class="quick-btn" onclick="showPromotions()">💰 Promociones</button>
            <button class="quick-btn" onclick="startOrderProcess()">🛒 Ordenar Ahora</button>
        </div>
    `;
    
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
}

// Mostrar sugerencias del día
function showDailySuggestions() {
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    const today = new Date().getDay();
    const suggestions = [
        { day: 0, name: "Menudo (Pancita)", price: 85, reason: "¡Perfecto para domingo!" },
        { day: 1, name: "Pollo en Mole Poblano", price: 120, reason: "Comienza la semana con energía" },
        { day: 2, name: "Torta Cubana", price: 110, reason: "Martes de antojo" },
        { day: 3, name: "Caldo de Res", price: 90, reason: "Miércoles nutritivo" },
        { day: 4, name: "Hamburguesa Especial", price: 120, reason: "Jueves de comfort food" },
        { day: 5, name: "Filete de Pescado Empanizado", price: 120, reason: "Viernes de pescado" },
        { day: 6, name: "Gorditas de Migajas", price: 65, reason: "Sábado tradicional" }
    ];
    
    const suggestion = suggestions.find(s => s.day === today) || suggestions[0];
    
    botDiv.innerHTML = `
        🎯 <strong>SUGERENCIA DEL DÍA</strong><br><br>
        
        <strong>⭐ RECOMENDACIÓN ESPECIAL:</strong><br>
        • ${suggestion.name}<br>
        • Precio: <strong>$${suggestion.price.toFixed(2)}</strong><br>
        • Razón: ${suggestion.reason}<br><br>
        
        <strong>🍽️ OTROS FAVORITOS:</strong><br>
        • Costilla de Puerco en Salsa Verde ($130)<br>
        • Salchipapas Especiales ($110)<br>
        • Jugo de Naranja Natural ($40)<br><br>
        
        <strong>💡 DATO CURIOSO:</strong><br>
        ${getFunFact()}<br><br>
        
        <div class="quick-buttons">
            <button class="quick-btn" onclick="addProductToCart('${suggestion.name}', ${suggestion.price}, '${getCategoryByName(suggestion.name)}')">➕ Agregar Sugerencia</button>
            <button class="quick-btn" onclick="startOrderProcess()">📋 Ver Todo el Menú</button>
            <button class="quick-btn" onclick="showPromotions()">💰 Ver Promociones</button>
        </div>
    `;
    
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
}

// Mostrar información sobre alérgenos
function showAllergensInfo() {
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    botDiv.innerHTML = `
        🥗 <strong>INFORMACIÓN NUTRICIONAL Y ALÉRGENOS</strong><br><br>
        
        <strong>🌾 CONTIENE GLUTEN:</strong><br>
        • Tortas y hamburguesas (pan)<br>
        • Empanizados<br>
        • Sopes y gorditas (masa)<br><br>
        
        <strong>🥛 CONTIENE LÁCTEOS:</strong><br>
        • Licuados<br>
        • Quesadillas<br>
        • Sincronizadas<br><br>
        
        <strong>🥜 CONTIENE FRUTOS SECOS:</strong><br>
        • Mole poblano (puede contener cacahuate)<br>
        • Algunos postres<br><br>
        
        <strong>🌱 OPCIONES VEGETARIANAS:</strong><br>
        • Huevos en todas sus preparaciones<br>
        • Quesadillas de queso<br>
        • Sincronizadas de queso<br>
        • Licuados de fruta<br><br>
        
        <strong>⚠️ AVISOS IMPORTANTES:</strong><br>
        • Compartimos equipo de cocina<br>
        • Puede haber contaminación cruzada<br>
        • Informa al personal sobre alergias graves<br><br>
        
        <strong>👨‍🍳 PREGUNTA POR:</strong><br>
        • Preparaciones sin gluten (+$20)<br>
        • Leche de almendra/soya (+$15)<br>
        • Opciones veganas (disponibilidad limitada)<br><br>
        
        <div class="quick-buttons">
            <button class="quick-btn" onclick="showMenu()">📋 Ver Menú</button>
            <button class="quick-btn" onclick="startOrderProcess()">🛒 Hacer Pedido</button>
            <button class="quick-btn" onclick="showLocation()">📍 Contactar Local</button>
        </div>
    `;
    
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
}

// Mostrar favoritos del usuario
function showFavorites() {
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    if (favoriteProducts.length === 0) {
        botDiv.innerHTML = `
            ⭐ <strong>TUS PRODUCTOS FAVORITOS</strong><br><br>
            
            <p>No tienes productos favoritos aún.</p>
            <p>Para agregar productos a favoritos, busca un producto y hace clic en el botón "☆ Favorito".</p><br>
            
            <div class="quick-buttons">
                <button class="quick-btn" onclick="showMenu()">📋 Explorar Menú</button>
                <button class="quick-btn" onclick="startOrderProcess()">🛒 Hacer Pedido</button>
            </div>
        `;
    } else {
        let favoritesHTML = `
            ⭐ <strong>TUS PRODUCTOS FAVORITOS</strong><br>
            <small>${favoriteProducts.length} productos guardados</small><br><br>
        `;
        
        favoriteProducts.forEach(product => {
            favoritesHTML += `
                <div class="product-item" style="margin: 10px 0; padding: 10px; border: 1px solid #ddd; border-radius: 5px; background: #f9f9f9;">
                    <strong>${product.name}</strong><br>
                    <span>Categoría: ${product.category}</span><br>
                    <span>Precio: <strong>$${product.price.toFixed(2)}</strong></span><br>
                    <div style="margin-top: 5px;">
                        <button class="add-to-cart-btn" onclick="addProductToCart('${product.name.replace(/'/g, "\\'")}', ${product.price}, '${product.category.replace(/'/g, "\\'")}')" style="background: var(--accent-color); color: white; border: none; padding: 8px 15px; border-radius: 4px; cursor: pointer; font-weight: bold;">
                            ➕ Agregar
                        </button>
                        <button class="quick-btn" onclick="startOrderWithProduct('${product.name.replace(/'/g, "\\'")}')" style="background: var(--primary-color); color: white; border: none; padding: 8px 15px; border-radius: 4px; cursor: pointer; margin-left: 5px; font-weight: bold;">
                            🛒 Ordenar
                        </button>
                        <button class="favorite-btn" onclick="toggleFavorite(${product.id}, '${product.name.replace(/'/g, "\\'")}', ${product.price}, '${product.category.replace(/'/g, "\\'")}')" style="background: #ffd700; color: #000; border: none; padding: 8px 15px; border-radius: 4px; cursor: pointer; margin-left: 5px; font-weight: bold;">
                            ★ Quitar
                        </button>
                    </div>
                </div>
            `;
        });
        
        favoritesHTML += `
            <br>
            <div class="quick-buttons">
                <button class="quick-btn" onclick="clearFavorites()">🗑️ Limpiar Favoritos</button>
                <button class="quick-btn" onclick="startOrderProcess()">🛒 Ordenar Favoritos</button>
                <button class="quick-btn" onclick="showMenu()">📋 Ver Más Productos</button>
            </div>
        `;
        
        botDiv.innerHTML = favoritesHTML;
    }
    
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
}

// Mostrar historial de pedidos
function showOrderHistory() {
    const messages = document.getElementById("chatbot-messages");
    const botDiv = document.createElement("div");
    botDiv.classList.add("bot-message");
    
    if (orderHistory.length === 0) {
        botDiv.innerHTML = `
            📋 <strong>HISTORIAL DE PEDIDOS</strong><br><br>
            
            <p>No tienes pedidos anteriores.</p>
            <p>¡Haz tu primer pedido y aparecerá aquí!</p><br>
            
            <div class="quick-buttons">
                <button class="quick-btn" onclick="startOrderProcess()">🛒 Hacer Primer Pedido</button>
                <button class="quick-btn" onclick="showMenu()">📋 Ver Menú</button>
            </div>
        `;
    } else {
        let historyHTML = `
            📋 <strong>HISTORIAL DE PEDIDOS</strong><br>
            <small>${orderHistory.length} pedidos realizados</small><br><br>
        `;
        
        orderHistory.slice(0, 5).forEach(order => {
            const itemCount = order.items.reduce((total, item) => total + item.quantity, 0);
            
            historyHTML += `
                <div class="order-item" style="margin: 10px 0; padding: 10px; border: 1px solid #ddd; border-radius: 5px; background: #f9f9f9;">
                    <strong>Pedido #${order.id.toString().slice(-6)}</strong><br>
                    <span>📅 ${order.date}</span><br>
                    <span>📦 ${itemCount} productos</span><br>
                    <span>💰 Total: <strong>$${order.total.toFixed(2)}</strong></span><br>
                    <span>📝 Estado: <strong style="color: ${order.status === 'completado' ? 'green' : 'orange'}">${order.status}</strong></span><br>
                    <div style="margin-top: 5px;">
                        <button class="quick-btn" onclick="repeatOrder(${order.id})" style="background: var(--primary-color); color: white; border: none; padding: 8px 15px; border-radius: 4px; cursor: pointer; font-weight: bold;">
                            🔄 Repetir Pedido
                        </button>
                    </div>
                </div>
            `;
        });
        
        if (orderHistory.length > 5) {
            historyHTML += `<br><small>Mostrando los últimos 5 pedidos de ${orderHistory.length} totales</small>`;
        }
        
        historyHTML += `
            <br>
            <div class="quick-buttons">
                <button class="quick-btn" onclick="clearHistory()">🗑️ Limpiar Historial</button>
                <button class="quick-btn" onclick="startOrderProcess()">🛒 Nuevo Pedido</button>
                <button class="quick-btn" onclick="showFavorites()">⭐ Ver Favoritos</button>
            </div>
        `;
        
        botDiv.innerHTML = historyHTML;
    }
    
    messages.appendChild(botDiv);
    messages.scrollTop = messages.scrollHeight;
}

// ===== FUNCIONES AUXILIARES =====

//  Alternar producto en favoritos
function toggleFavorite(id, name, price, category) {
    const existingIndex = favoriteProducts.findIndex(fav => fav.id === id);
    
    if (existingIndex >= 0) {
        favoriteProducts.splice(existingIndex, 1);
        showNotification(`"${name}" removido de favoritos`);
    } else {
        favoriteProducts.push({ id, name, price, category });
        showNotification(`"${name}" agregado a favoritos ⭐`);
    }
    
    localStorage.setItem('fondaLasFloresFavorites', JSON.stringify(favoriteProducts));
    
    if (window.location.pathname.includes('chatbot')) {
        showFavorites();
    }
}

// Limpiar favoritos
function clearFavorites() {
    if (confirm('¿Estás seguro de que quieres limpiar todos tus favoritos?')) {
        favoriteProducts = [];
        localStorage.setItem('fondaLasFloresFavorites', JSON.stringify(favoriteProducts));
        showFavorites();
        showNotification('Favoritos limpiados correctamente');
    }
}

// Limpiar historial
function clearHistory() {
    if (confirm('¿Estás seguro de que quieres limpiar todo tu historial de pedidos?')) {
        orderHistory = [];
        localStorage.setItem('fondaLasFloresOrderHistory', JSON.stringify(orderHistory));
        showOrderHistory();
        showNotification('Historial limpiado correctamente');
    }
}

// Repetir pedido anterior
function repeatOrder(orderId) {
    const order = orderHistory.find(o => o.id === orderId);
    
    if (order) {
        order.items.forEach(item => {
            addToCart(item.name, item.price, item.category, `repetido_${orderId}`);
        });
        
        showNotification(`Pedido #${orderId.toString().slice(-6)} agregado al carrito`);
        showCartSummary();
    }
}

// Obtener categoría por nombre de producto
function getCategoryByName(productName) {
    const products = getProductsWithCompatibility();
    const product = products.find(p => p.name === productName);
    return product ? product.category : 'General';
}

// dato curioso aleatorio
function getFunFact() {
    const facts = [
        "¿Sabías que el mole poblano tiene más de 20 ingredientes?",
        "Nuestras tortas llevan pan recién horneado todas las mañanas",
        "El café de olla se prepara con canela y piloncillo, ¡tradición mexicana!",
        "Las gorditas de migajas son una especialidad de la región",
        "Usamos sólo productos frescos, nada congelado",
        "Nuestro menú ha sido el mismo por más de 15 años, ¡porque es delicioso!",
        "La receta del mole es secreto de familia, pasada por generaciones"
    ];
    
    return facts[Math.floor(Math.random() * facts.length)];
}

// Obtener icono según categoría
function getCategoryIcon(category) {
    const icons = {
        'Moles': '🍛',
        'Caldo de Pollo/Res': '🍲',
        'Para Preparar': '👨‍🍳',
        'Tacos/Gorditas': '🌮',
        'Tortas/Hamburguesas': '🥪',
        'Bebidas': '🥤',
        'Menudo': '🥣'
    };
    return icons[category] || '🍽️';
}

// ===== MANEJAR ENTER EN EL INPUT =====
// Función BBB: Permitir enviar con Enter
function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendChat();
    }
}

// ===== CARRUSEL DEL INDEX =====
// carrusel principal
function initMainCarousel() {
    const carouselItems = document.querySelectorAll('.carousel-item');
    const carouselDots = document.querySelectorAll('.carousel-dot');
    
    if (carouselItems.length === 0) return;
    
    let currentIndex = 0;
    let carouselInterval;

    function showSlide(index) {
        carouselItems.forEach(item => item.classList.remove('active'));
        carouselDots.forEach(dot => dot.classList.remove('active'));
        
        if (index >= carouselItems.length) {
            currentIndex = 0;
        } else if (index < 0) {
            currentIndex = carouselItems.length - 1;
        } else {
            currentIndex = index;
        }
        
        carouselItems[currentIndex].classList.add('active');
        carouselDots[currentIndex].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentIndex + 1);
    }

    carouselDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            resetCarouselInterval();
        });
    });

    function startCarouselInterval() {
        carouselInterval = setInterval(nextSlide, 5000);
    }

    function resetCarouselInterval() {
        clearInterval(carouselInterval);
        startCarouselInterval();
    }

    showSlide(currentIndex);
    startCarouselInterval();

    const carousel = document.querySelector('.carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', () => {
            clearInterval(carouselInterval);
        });
        
        carousel.addEventListener('mouseleave', () => {
            startCarouselInterval();
        });
    }
}

// ===== SINCRONIZAR CARRITO CON PRODUCTOS =====
// Mantener carrito actualizado
function syncCartWithProducts() {
    const products = getProductsWithCompatibility();
    
    const originalCartLength = cart.length;
    cart = cart.filter(item => {
        if (item.isCustom) {
            return true;
        }
        return products.some(p => p.name === item.name && p.category === item.category);
    });
    
    if (cart.length !== originalCartLength) {
        console.log(`🔄 Carrito sincronizado: ${originalCartLength - cart.length} productos removidos`);
        localStorage.setItem('fondaLasFloresCart', JSON.stringify(cart));
        updateCartCount();
    }
    
    cart.forEach(item => {
        if (!item.isCustom) {
            const product = products.find(p => p.name === item.name && p.category === item.category);
            if (product) {
                if (product.price !== item.price) {
                    item.price = product.price;
                }
                if (!item.subcategory && product.subcategory) {
                    item.subcategory = product.subcategory;
                }
                if (!item.description && product.description) {
                    item.description = product.description;
                }
                if (!item.image && product.image) {
                    item.image = product.image;
                }
            }
        }
    });
    
    localStorage.setItem('fondaLasFloresCart', JSON.stringify(cart));
}

// ===== INICIALIZACIÓN CUANDO EL DOM ESTÁ LISTO =====
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar productos
    initializeProducts();
    
    // Sincronizar carrito
    syncCartWithProducts();
    
    // Actualizar contador
    updateCartCount();
    
    // Inicializar carrusel
    initMainCarousel();

    // ===== CONFIGURAR EVENTOS DEL CARRITO =====
    const cartButton = document.querySelector('.cart-button');
    if(cartButton) {
        cartButton.addEventListener('click', openCartModal);
    }
    
    const closeCartBtn = document.querySelector('.close-cart');
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', closeCartModal);
    }
    
    const closeCheckoutBtn = document.querySelector('.close-checkout');
    if (closeCheckoutBtn) {
        closeCheckoutBtn.addEventListener('click', closeCheckoutModal);
    }

    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
    
    const orderBtn = document.getElementById('checkout-form')?.querySelector('button[type="button"]');
    if (orderBtn) {
        orderBtn.addEventListener('click', processOrder);
    }

    // ===== CONFIGURAR EVENTOS DEL CHATBOT =====
    const chatbotButton = document.querySelector('.chatbot-button');
    if (chatbotButton) {
        chatbotButton.addEventListener('click', toggleChatbot);
    }

    const closeChatbotBtn = document.querySelector('.close-chatbot');
    if (closeChatbotBtn) {
        closeChatbotBtn.addEventListener('click', closeChatbot);
    }

    const chatbotInput = document.getElementById('chatbot-input');
    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', handleChatInput);
    }
    
    // ===== SINCRONIZACIÓN AUTOMÁTICA =====
    window.addEventListener('storage', function(e) {
        if (e.key === 'fondaLasFloresProducts') {
            console.log('🔄 Cambios detectados en productos, sincronizando...');
            syncCartWithProducts();
            updateCartDisplay();
        }
    });
    
    setInterval(syncCartWithProducts, 3000);
});

// ===== FUNCIONES  GLOBAL =====
window.addToCart = addToCart;
window.openCartModal = openCartModal;
window.closeCartModal = closeCartModal;
window.closeCheckoutModal = closeCheckoutModal;
window.changeQuantity = changeQuantity;
window.toggleChatbot = toggleChatbot;
window.sendChat = sendChat;
window.handleChatInput = handleChatInput;
window.handleQuickAction = handleQuickAction;
window.showMenu = showMenu;
window.showPrices = showPrices;
window.showHours = showHours;
window.showLocation = showLocation;
window.openMaps = openMaps;
window.startOrderProcess = startOrderProcess;
window.showCategoryProducts = showCategoryProducts;
window.addProductToCart = addProductToCart;
window.finishOrder = finishOrder;
window.initializeProducts = initializeProducts;
window.syncCartWithProducts = syncCartWithProducts;
window.getProductsWithCompatibility = getProductsWithCompatibility;
window.showCartSummary = showCartSummary;
window.showTypingIndicator = showTypingIndicator;
window.removeTypingIndicator = removeTypingIndicator;
window.searchProducts = searchProducts;
window.startOrderWithProduct = startOrderWithProduct;
window.handleCategoryOrProductSelection = handleCategoryOrProductSelection;
window.handleQuantitySelection = handleQuantitySelection;
window.handleMoreProducts = handleMoreProducts;
window.showPromotions = showPromotions;
window.showDeliveryInfo = showDeliveryInfo;
window.showPaymentMethods = showPaymentMethods;
window.showDailySuggestions = showDailySuggestions;
window.showAllergensInfo = showAllergensInfo;
window.showFavorites = showFavorites;
window.showOrderHistory = showOrderHistory;
window.toggleFavorite = toggleFavorite;
window.clearFavorites = clearFavorites;
window.clearHistory = clearHistory;
window.repeatOrder = repeatOrder;
window.getCategoryByName = getCategoryByName;
window.getFunFact = getFunFact;
window.getCategoryIcon = getCategoryIcon;