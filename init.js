// init.js - Inicialización de datos 
(function() {
    console.log('🔄 Ejecutando init.js...');
    
    // Verificar si ya existen los productos
    if (!localStorage.getItem('fondaLasFloresProducts')) {
        console.log('📦 Creando datos iniciales...');
        
        const initialProducts = [
            // Moles (2 productos)
            { id: 1, name: "Pollo en Mole Poblano", category: "Moles", subcategory: "Moles Poblano", price: 120, description: "Delicioso pollo en mole poblano tradicional" },
            { id: 2, name: "Costilla de Puerco en Salsa Verde", category: "Moles", subcategory: "Moles Verde", price: 130, description: "Costilla de puerco en salsa verde con nopales" },
            
            // Caldos (3 productos)
            { id: 3, name: "Caldo de Pollo", category: "Caldo de Pollo/Res", subcategory: "Caldo de Pollo", price: 80, description: "Caldo de pollo con verduras" },
            { id: 4, name: "Caldo de Res", category: "Caldo de Pollo/Res", subcategory: "Caldo de Res", price: 90, description: "Caldo de res con hueso y verduras" },
            { id: 5, name: "Menudo (Pancita)", category: "Caldo de Pollo/Res", subcategory: "Menudo", price: 85, description: "Menudo rojo tradicional" },
            
            // Para Preparar (11 productos)
            { id: 6, name: "Milanesa de Pollo", category: "Para Preparar", subcategory: "Milanesas", price: 95, description: "Milanesa de pollo empanizada" },
            { id: 7, name: "Milanesa de Res", category: "Para Preparar", subcategory: "Milanesas", price: 110, description: "Milanesa de res empanizada" },
            { id: 8, name: "Huevos a la Mexicana", category: "Para Preparar", subcategory: "Huevos", price: 70, description: "Huevos revueltos con jitomate, cebolla y chile" },
            { id: 9, name: "Huevos con Salchicha", category: "Para Preparar", subcategory: "Huevos", price: 75, description: "Huevos con salchicha" },
            { id: 10, name: "Huevos con Jamón", category: "Para Preparar", subcategory: "Huevos", price: 75, description: "Huevos con jamón" },
            { id: 11, name: "Huevos con Tocino", category: "Para Preparar", subcategory: "Huevos", price: 80, description: "Huevos con tocino crujiente" },
            { id: 12, name: "Huevos Estrellados", category: "Para Preparar", subcategory: "Huevos", price: 65, description: "Huevos estrellados al comal" },
            { id: 13, name: "Huevos con Chorizo", category: "Para Preparar", subcategory: "Huevos", price: 75, description: "Huevos con chorizo" },
            { id: 14, name: "Huevos Revueltos", category: "Para Preparar", subcategory: "Huevos", price: 65, description: "Huevos revueltos simples" },
            { id: 15, name: "Filete de Pescado Empanizado", category: "Para Preparar", subcategory: "Pescados", price: 120, description: "Filete de pescado empanizado" },
            { id: 16, name: "Bistec de Res Encebollado", category: "Para Preparar", subcategory: "Bistecs", price: 115, description: "Bistec de res con cebolla" },
            
            // Tacos/Gorditas (5 productos base)
            { id: 17, name: "Gorditas de Migajas", category: "Tacos/Gorditas", subcategory: "Gorditas", price: 65, description: "Gorditas rellenas de migajas" },
            { id: 18, name: "Gorditas", category: "Tacos/Gorditas", subcategory: "Gorditas", price: 25, description: "Gorditas de maíz" },
            { id: 19, name: "Sopes", category: "Tacos/Gorditas", subcategory: "Sopes", price: 70, description: "Sopes con frijol y queso" },
            { id: 20, name: "Quesadillas", category: "Tacos/Gorditas", subcategory: "Quesadillas", price: 60, description: "Quesadillas de maíz" },
            { id: 21, name: "Tacos", category: "Tacos/Gorditas", subcategory: "Tacos", price: 15, description: "Tacos de maíz" },
            
            // Tortas/Hamburguesas (17 productos)
            { id: 22, name: "Torta de Salchicha", category: "Tortas/Hamburguesas", subcategory: "Tortas", price: 70, description: "Torta de salchicha" },
            { id: 23, name: "Torta de Jamón", category: "Tortas/Hamburguesas", subcategory: "Tortas", price: 70, description: "Torta de jamón" },
            { id: 24, name: "Torta de Chorizo", category: "Tortas/Hamburguesas", subcategory: "Tortas", price: 75, description: "Torta de chorizo" },
            { id: 25, name: "Torta de Milanesa de Res", category: "Tortas/Hamburguesas", subcategory: "Tortas", price: 90, description: "Torta de milanesa de res" },
            { id: 26, name: "Torta de Milanesa de Pollo", category: "Tortas/Hamburguesas", subcategory: "Tortas", price: 90, description: "Torta de milanesa de pollo" },
            { id: 27, name: "Torta de Huevo", category: "Tortas/Hamburguesas", subcategory: "Tortas", price: 65, description: "Torta de huevo" },
            { id: 28, name: "Torta de Pierna Adobada de Puerco", category: "Tortas/Hamburguesas", subcategory: "Tortas", price: 85, description: "Torta de pierna adobada" },
            { id: 29, name: "Torta Combinada (Cubana)", category: "Tortas/Hamburguesas", subcategory: "Tortas", price: 110, description: "Torta cubana con varios ingredientes" },
            { id: 30, name: "Hamburguesa Clásica", category: "Tortas/Hamburguesas", subcategory: "Hamburguesas", price: 85, description: "Hamburguesa clásica" },
            { id: 31, name: "Hamburguesa Especial", category: "Tortas/Hamburguesas", subcategory: "Hamburguesas", price: 120, description: "Hamburguesa especial con extras" },
            { id: 32, name: "Sincronizadas", category: "Tortas/Hamburguesas", subcategory: "Sincronizadas", price: 75, description: "Sincronizadas de jamón y queso" },
            { id: 33, name: "Sincronizadas Especiales", category: "Tortas/Hamburguesas", subcategory: "Sincronizadas", price: 90, description: "Sincronizadas especiales" },
            { id: 34, name: "Sándwich de Pollo", category: "Tortas/Hamburguesas", subcategory: "Sándwiches", price: 65, description: "Sándwich de pollo" },
            { id: 35, name: "Sándwich Club", category: "Tortas/Hamburguesas", subcategory: "Sándwiches", price: 95, description: "Sándwich club" },
            { id: 36, name: "Salchipapas", category: "Tortas/Hamburguesas", subcategory: "Salchipapas", price: 80, description: "Salchipapas con papas fritas" },
            { id: 37, name: "Salchipapas Especiales", category: "Tortas/Hamburguesas", subcategory: "Salchipapas", price: 110, description: "Salchipapas especiales" },
            { id: 38, name: "Torta de Pierna Adobada", category: "Tortas/Hamburguesas", subcategory: "Tortas", price: 85, description: "Torta de pierna adobada de puerco" },
            
            // Bebidas (11 productos)
            { id: 39, name: "Licuado de Plátano", category: "Bebidas", subcategory: "Licuados", price: 35, description: "Licuado de plátano natural" },
            { id: 40, name: "Licuado de Fresa", category: "Bebidas", subcategory: "Licuados", price: 35, description: "Licuado de fresa natural" },
            { id: 41, name: "Licuado de Chocolate", category: "Bebidas", subcategory: "Licuados", price: 35, description: "Licuado de chocolate" },
            { id: 42, name: "Limonada", category: "Bebidas", subcategory: "Aguas", price: 25, description: "Limonada natural" },
            { id: 43, name: "Naranjada", category: "Bebidas", subcategory: "Aguas", price: 30, description: "Naranjada natural" },
            { id: 44, name: "Vaso de Leche", category: "Bebidas", subcategory: "Leche", price: 20, description: "Vaso de leche" },
            { id: 45, name: "Café de Olla", category: "Bebidas", subcategory: "Cafés", price: 25, description: "Café de olla tradicional" },
            { id: 46, name: "Agua para Nescafé", category: "Bebidas", subcategory: "Cafés", price: 15, description: "Agua caliente para Nescafé" },
            { id: 47, name: "Jugo de Naranja Natural", category: "Bebidas", subcategory: "Jugos Naturales", price: 40, description: "Jugo de naranja natural recién exprimido" },
            { id: 48, name: "Refresco", category: "Bebidas", subcategory: "Refrescos", price: 30, description: "Refresco en lata" },
            { id: 49, name: "Agua de Sabor del Día", category: "Bebidas", subcategory: "Aguas", price: 25, description: "Agua de sabor del día" }
        ];
        
        localStorage.setItem('fondaLasFloresProducts', JSON.stringify(initialProducts));
        console.log('✅ Datos iniciales creados en localStorage - 49 productos con subcategorías');
        
        // Inicializar estructura de categorías si no existe
        if (!localStorage.getItem('fondaLasFloresCategories')) {
            const initialCategories = [
                {
                    id: 1,
                    name: "Moles",
                    subcategories: ["Moles Poblano", "Moles Verde", "Especialidades"]
                },
                {
                    id: 2,
                    name: "Caldo de Pollo/Res",
                    subcategories: ["Caldo de Pollo", "Caldo de Res", "Menudo"]
                },
                {
                    id: 3,
                    name: "Para Preparar", 
                    subcategories: ["Milanesas", "Huevos", "Pescados", "Bistecs"]
                },
                {
                    id: 4,
                    name: "Tacos/Gorditas",
                    subcategories: ["Tacos", "Gorditas", "Sopes", "Quesadillas"]
                },
                {
                    id: 5,
                    name: "Tortas/Hamburguesas",
                    subcategories: ["Tortas", "Hamburguesas", "Sincronizadas", "Sándwiches", "Salchipapas"]
                },
                {
                    id: 6,
                    name: "Bebidas",
                    subcategories: ["Licuados", "Jugos Naturales", "Aguas", "Refrescos", "Cafés", "Leche"]
                }
            ];
            localStorage.setItem('fondaLasFloresCategories', JSON.stringify(initialCategories));
            console.log('✅ Estructura de categorías inicializada');
        }
        
        // También inicializar el carrito vacío si no existe
        if (!localStorage.getItem('fondaLasFloresCart')) {
            localStorage.setItem('fondaLasFloresCart', JSON.stringify([]));
            console.log('🛒 Carrito inicializado');
        }
    } else {
        console.log('ℹ️ Los productos ya están inicializados en localStorage');
        
        // Si ya existen productos, verificar si tienen subcategorías
        const existingProducts = JSON.parse(localStorage.getItem('fondaLasFloresProducts')) || [];
        
        // Si los productos existentes no tienen subcategorías, agregarlas
        let needsUpdate = false;
        const updatedProducts = existingProducts.map(product => {
            if (!product.subcategory) {
                needsUpdate = true;
                // Asignar subcategoría por defecto basada en la categoría
                let defaultSubcategory = product.category;
                
                // Mapeo de subcategorías por defecto
                const subcategoryMap = {
                    "Moles": "Moles Poblano",
                    "Caldo de Pollo/Res": "Caldo de Pollo", 
                    "Para Preparar": "Milanesas",
                    "Tacos/Gorditas": "Tacos",
                    "Tortas/Hamburguesas": "Tortas",
                    "Bebidas": "Licuados",
                    "Menudo": "Menudo"
                };
                
                if (subcategoryMap[product.category]) {
                    defaultSubcategory = subcategoryMap[product.category];
                }
                
                return {
                    ...product,
                    subcategory: defaultSubcategory,
                    description: product.description || `${product.name} - Fonda Las Flores`
                };
            }
            return product;
        });
        
        if (needsUpdate) {
            localStorage.setItem('fondaLasFloresProducts', JSON.stringify(updatedProducts));
            console.log('🔄 Productos actualizados con subcategorías');
        }
        
        console.log(`📊 ${existingProducts.length} productos cargados desde localStorage`);
    }
})();