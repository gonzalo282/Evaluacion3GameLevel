/**
 * Suite de Pruebas Adicionales - Utilidades y Funciones
 */

describe('Pruebas de Utilidades y Funciones', () => {
  
  // PRUEBA EXTRA 1: Verificar formateo de precios
  test('Extra 1: Formateo de precios chilenos', () => {
    const formatPrice = (price: number) => {
      return `$${price.toLocaleString('es-CL')}`
    }
    
    expect(formatPrice(500000)).toBe('$500.000')
    expect(formatPrice(1000)).toBe('$1.000')
    expect(formatPrice(1500000)).toBe('$1.500.000')
  })

  // PRUEBA EXTRA 2: Validación de códigos de producto
  test('Extra 2: Códigos de producto deben ser alfanuméricos', () => {
    const isValidCode = (code: string) => {
      return /^[a-zA-Z0-9]+$/.test(code)
    }
    
    expect(isValidCode('001')).toBe(true)
    expect(isValidCode('ABC123')).toBe(true)
    expect(isValidCode('PS5-001')).toBe(false)
    expect(isValidCode('')).toBe(false)
  })

  // PRUEBA EXTRA 3: Validación de email
  test('Extra 3: Validar formato de email', () => {
    const isValidEmail = (email: string) => {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    }
    
    expect(isValidEmail('usuario@gmail.com')).toBe(true)
    expect(isValidEmail('test@example.com')).toBe(true)
    expect(isValidEmail('invalido')).toBe(false)
    expect(isValidEmail('sin@dominio')).toBe(false)
  })

  // PRUEBA EXTRA 4: Cálculo de total del carrito
  test('Extra 4: Calcular total de productos en carrito', () => {
    const calculateTotal = (items: Array<{precio: number, cantidad: number}>) => {
      return items.reduce((total, item) => total + (item.precio * item.cantidad), 0)
    }
    
    const cart = [
      { precio: 100000, cantidad: 2 },
      { precio: 50000, cantidad: 1 },
      { precio: 75000, cantidad: 3 }
    ]
    
    expect(calculateTotal(cart)).toBe(475000)
    expect(calculateTotal([])).toBe(0)
  })

  // PRUEBA EXTRA 5: Aplicar descuento
  test('Extra 5: Aplicar descuento porcentual', () => {
    const applyDiscount = (price: number, discount: number) => {
      return price - (price * discount / 100)
    }
    
    expect(applyDiscount(100000, 10)).toBe(90000)
    expect(applyDiscount(50000, 20)).toBe(40000)
    expect(applyDiscount(200000, 0)).toBe(200000)
  })

  // PRUEBA EXTRA 6: Validar stock disponible
  test('Extra 6: Verificar disponibilidad de stock', () => {
    const isInStock = (stock: number, requested: number) => {
      return stock >= requested && stock > 0
    }
    
    expect(isInStock(10, 5)).toBe(true)
    expect(isInStock(5, 5)).toBe(true)
    expect(isInStock(3, 5)).toBe(false)
    expect(isInStock(0, 1)).toBe(false)
  })

  // PRUEBA EXTRA 7: Filtrar productos por categoría
  test('Extra 7: Filtrar productos por categoría', () => {
    const products = [
      { nombre: 'PS5', categoria: 'consolas' },
      { nombre: 'FIFA 24', categoria: 'juegos' },
      { nombre: 'Xbox', categoria: 'consolas' },
      { nombre: 'Control', categoria: 'accesorios' }
    ]
    
    const filterByCategory = (prods: typeof products, cat: string) => {
      return prods.filter(p => p.categoria === cat)
    }
    
    const consolas = filterByCategory(products, 'consolas')
    expect(consolas.length).toBe(2)
    expect(consolas[0].nombre).toBe('PS5')
  })

  // PRUEBA EXTRA 8: Búsqueda de productos
  test('Extra 8: Buscar productos por nombre', () => {
    const products = [
      { nombre: 'PlayStation 5' },
      { nombre: 'Xbox Series X' },
      { nombre: 'Nintendo Switch' }
    ]
    
    const searchProducts = (prods: typeof products, query: string) => {
      return prods.filter(p => 
        p.nombre.toLowerCase().includes(query.toLowerCase())
      )
    }
    
    const results = searchProducts(products, 'play')
    expect(results.length).toBe(1)
    expect(results[0].nombre).toBe('PlayStation 5')
  })

  // PRUEBA EXTRA 9: Ordenar productos por precio
  test('Extra 9: Ordenar productos por precio ascendente', () => {
    const products = [
      { nombre: 'A', precio: 500000 },
      { nombre: 'B', precio: 200000 },
      { nombre: 'C', precio: 350000 }
    ]
    
    const sortByPrice = (prods: typeof products) => {
      return [...prods].sort((a, b) => a.precio - b.precio)
    }
    
    const sorted = sortByPrice(products)
    expect(sorted[0].precio).toBe(200000)
    expect(sorted[2].precio).toBe(500000)
  })

  // PRUEBA EXTRA 10: Validar teléfono chileno
  test('Extra 10: Validar formato de teléfono chileno', () => {
    const isValidPhone = (phone: string) => {
      return /^\+56\s?9\s?\d{8}$/.test(phone)
    }
    
    expect(isValidPhone('+56 9 87654321')).toBe(true)
    expect(isValidPhone('+56987654321')).toBe(true)
    expect(isValidPhone('+56 8 87654321')).toBe(false)
    expect(isValidPhone('987654321')).toBe(false)
  })
})
