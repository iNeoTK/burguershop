// ⬇️ CONFIGURACIÓN DEL NEGOCIO - EDITA AQUÍ ⬇️

// 1. WHATSAPP - Cambia este número por tu número de WhatsApp (sin espacios ni caracteres especiales)
const WHATSAPP_NUMBER = "584265779245"

// ⬆️ SOLO NECESITAS CAMBIAR ESTE VALOR ⬆️

const whatsappNumber = WHATSAPP_NUMBER

let cart = []
let selectedPaymentMethod = null
const itemsShown = { 1: 4, 2: 4, 3: 4 } // Controlar cuántos items mostrar por categoría
let receiptImages = {
  "pago-movil": null,
  binance: null,
}

const paymentMethods = {
  "pago-movil": {
    banco: "Banco del Carrito",
    telefono: "04164994627",
    cedula: "V-12345678",
  },
  binance: {
    correo: "usuario@binance.com",
    id: "0000000000",
  },
  paypal: {
    info: "PayPal",
  },
  efectivo: {
    info: "Efectivo",
  },
}

const modal = document.getElementById("cart-modal")
const cartIcon = document.getElementById("cart-icon")
const closeBtn = document.getElementsByClassName("close")[0]
const cartView = document.getElementById("cart-view")
const checkoutForm = document.getElementById("checkout-form")
const paymentSection = document.getElementById("payment-section")
const orderSummary = document.getElementById("order-summary")
const floatingCart = document.getElementById("floating-cart")
const floatingCartCount = document.getElementById("floating-cart-count")

// Abrir modal del carrito
cartIcon.onclick = () => {
  modal.style.display = "block"
}

// Abrir modal del carrito desde el carrito flotante
floatingCart.onclick = () => {
  modal.style.display = "block"
}

// Cerrar modal
closeBtn.onclick = () => {
  closeModal()
}

window.onclick = (event) => {
  if (event.target === modal) {
    closeModal()
  }
}

document.querySelectorAll(".navbar ul li a").forEach((link) => {
  link.addEventListener("click", () => {
    const menuCheckbox = document.getElementById("menu")
    if (menuCheckbox) {
      menuCheckbox.checked = false
    }
  })
})

function closeModal() {
  modal.style.display = "none"
  cartView.style.display = "block"
  checkoutForm.style.display = "none"
  paymentSection.style.display = "none"
  orderSummary.style.display = "none"
  selectedPaymentMethod = null
  receiptImages = { "pago-movil": null, binance: null }
}

document.addEventListener("click", (e) => {
  if (e.target.closest(".buy")) {
    const productBox = e.target.closest(".box-1, .box-2, .box-3")
    const content = productBox.querySelector(".content")
    const name = content.querySelector("h3").textContent
    const price = Number.parseFloat(content.querySelector(".price").textContent.replace("$", ""))

    cart.push({ name, price })
    updateCartUI()

    showNotification(`✅ "${name}" agregado al carrito`)
  }
})

function showNotification(message) {
  const notification = document.createElement("div")
  notification.className = "cart-notification"
  notification.textContent = message
  document.body.appendChild(notification)

  setTimeout(() => {
    notification.classList.add("show")
  }, 10)

  setTimeout(() => {
    notification.classList.remove("show")
    setTimeout(() => {
      notification.remove()
    }, 300)
  }, 2000)
}

// Actualizar la vista del carrito
function updateCartUI() {
  const cartItems = document.getElementById("cart-items")
  const cartCount = document.getElementById("cart-count")
  const totalPrice = document.getElementById("total-price")

  cartItems.innerHTML = ""
  let total = 0

  cart.forEach((item, index) => {
    total += item.price
    const itemDiv = document.createElement("div")
    itemDiv.className = "cart-item"
    itemDiv.innerHTML = `
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>$${item.price.toFixed(2)}</p>
      </div>
      <span class="remove-item" onclick="removeItem(${index})">Eliminar</span>
    `
    cartItems.appendChild(itemDiv)
  })

  cartCount.textContent = cart.length
  floatingCartCount.textContent = cart.length
  totalPrice.textContent = `$${total.toFixed(2)}`
}

// Eliminar producto del carrito
function removeItem(index) {
  cart.splice(index, 1)
  updateCartUI()
}

// Proceder al checkout
document.getElementById("checkout-btn").onclick = () => {
  if (cart.length === 0) {
    alert("Tu carrito está vacío")
    return
  }
  cartView.style.display = "none"
  checkoutForm.style.display = "block"
  orderSummary.style.display = "block"
  updateOrderSummary()
}

// Volver al carrito desde el checkout
document.getElementById("back-to-cart").onclick = () => {
  cartView.style.display = "block"
  checkoutForm.style.display = "none"
  orderSummary.style.display = "none"
}

// Continuar a la sección de pagos
document.getElementById("continue-to-payment").onclick = () => {
  const name = document.getElementById("customer-name").value.trim()
  const address = document.getElementById("customer-address").value.trim()

  if (!name || !address) {
    alert("Por favor completa nombre y dirección")
    return
  }

  checkoutForm.style.display = "none"
  paymentSection.style.display = "block"
}

// Volver al checkout desde pagos
document.getElementById("back-to-checkout").onclick = () => {
  paymentSection.style.display = "none"
  checkoutForm.style.display = "block"
  selectedPaymentMethod = null
  document.getElementById("payment-details").style.display = "none"
  receiptImages = { "pago-movil": null, binance: null }
}

// Seleccionar método de pago
document.querySelectorAll(".payment-method-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".payment-method-btn").forEach((b) => b.classList.remove("active"))
    btn.classList.add("active")
    selectedPaymentMethod = btn.getAttribute("data-method")

    document.querySelectorAll(".payment-details-content").forEach((detail) => (detail.style.display = "none"))
    document.getElementById(selectedPaymentMethod + "-details").style.display = "block"
    document.getElementById("payment-details").style.display = "block"
  })
})

document.getElementById("confirm-payment").onclick = () => {
  if (!selectedPaymentMethod) {
    alert("Por favor selecciona un método de pago")
    return
  }

  const name = document.getElementById("customer-name").value.trim()
  const address = document.getElementById("customer-address").value.trim()
  const phone = document.getElementById("customer-phone").value.trim()

  let paymentInfo = ""
  let isValid = true

  if (selectedPaymentMethod === "pago-movil") {
    const reference = document.getElementById("pago-movil-reference").value.trim()

    if (!reference) {
      alert("Por favor completa la referencia de Pago Móvil")
      isValid = false
    } else {
      paymentInfo = `\n*Método de Pago:* Pago Móvil\n*Referencia (últimos 4 dígitos):* ${reference}`
    }
  } else if (selectedPaymentMethod === "binance") {
    const reference = document.getElementById("binance-reference").value.trim()

    if (!reference) {
      alert("Por favor completa la referencia de Binance")
      isValid = false
    } else {
      paymentInfo = `\n*Método de Pago:* Binance\n*Referencia (últimos 4 dígitos):* ${reference}`
    }
  } else if (selectedPaymentMethod === "paypal") {
    paymentInfo = `\n*Método de Pago:* PayPal\n*Estado:* Pendiente de confirmación`
  } else if (selectedPaymentMethod === "efectivo") {
    paymentInfo = `\n*Método de Pago:* Efectivo\n*Estado:* Cancelar al momento de la entrega`
  }

  if (!isValid) return

  let message = `*Nuevo Pedido* 🍔\n\n`
  message += `*Cliente:* ${name}\n`
  message += `*Dirección:* ${address}\n`
  if (phone) {
    message += `*Teléfono:* ${phone}\n`
  }
  message += `\n*Productos:*\n`

  let total = 0
  cart.forEach((item) => {
    message += `• ${item.name} - $${item.price.toFixed(2)}\n`
    total += item.price
  })

  message += `\n*Total: $${total.toFixed(2)}*`
  message += paymentInfo

  if (selectedPaymentMethod === "pago-movil" || selectedPaymentMethod === "binance") {
    message += `\n\n📸 *COMPROBANTE DE PAGO*`
    message += `\n_Por favor, envía la captura o foto del comprobante en el siguiente mensaje._`
  }

  // Reset cart and forms
  cart = []
  updateCartUI()
  document.getElementById("customer-form").reset()
  document.getElementById("pago-movil-form").reset()
  document.getElementById("binance-form").reset()

  selectedPaymentMethod = null
  receiptImages = { "pago-movil": null, binance: null }

  // Reset views
  cartView.style.display = "block"
  checkoutForm.style.display = "none"
  paymentSection.style.display = "none"
  orderSummary.style.display = "none"

  // Open WhatsApp
  const encodedMessage = encodeURIComponent(message)
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`
  window.open(whatsappUrl, "_blank")

  setTimeout(() => {
    alert("✅ ¡Pedido enviado por WhatsApp! El negocio se pondrá en contacto contigo pronto.")
  }, 500)

  closeModal()
}

// Actualizar resumen del pedido
function updateOrderSummary() {
  const summaryItems = document.getElementById("summary-items")
  const summaryTotal = document.getElementById("summary-total")

  summaryItems.innerHTML = ""
  let total = 0

  cart.forEach((item) => {
    total += item.price
    const itemDiv = document.createElement("div")
    itemDiv.className = "summary-item"
    itemDiv.innerHTML = `
      <span class="item-name">${item.name}</span>
      <span>$${item.price.toFixed(2)}</span>
    `
    summaryItems.appendChild(itemDiv)
  })

  summaryTotal.textContent = `$${total.toFixed(2)}`
}

document.getElementById("load-more-1").addEventListener("click", () => {
  loadMoreItems("box-1", "box-container-1", 1)
})

document.getElementById("load-more-2").addEventListener("click", () => {
  loadMoreItems("box-2", "box-container-2", 2)
})

document.getElementById("load-more-3")?.addEventListener("click", () => {
  loadMoreItems("box-3", "box-container-1", 3)
})

document.getElementById("load-less-1").addEventListener("click", () => {
  loadLessItems("box-1", "load-less-1", 1)
})

document.getElementById("load-less-2").addEventListener("click", () => {
  loadLessItems("box-2", "load-less-2", 2)
})

document.getElementById("load-less-3")?.addEventListener("click", () => {
  loadLessItems("box-3", "load-less-3", 3)
})

function loadMoreItems(boxClass, containerClass, category) {
  const items = document.querySelectorAll(`.${boxClass}`)
  const currentShown = itemsShown[category]
  const newCount = Math.min(currentShown + 4, items.length)

  for (let i = currentShown; i < newCount; i++) {
    if (items[i]) {
      items[i].style.display = "inline-block"
    }
  }

  itemsShown[category] = newCount

  const loadLessBtn = document.getElementById(`load-less-${category}`)
  if (loadLessBtn && newCount > 4) {
    loadLessBtn.style.display = "inline-block"
  }

  if (newCount >= items.length) {
    if (category === 1) {
      document.getElementById("load-more-1").style.display = "none"
    } else if (category === 2) {
      document.getElementById("load-more-2").style.display = "none"
    } else if (category === 3) {
      document.getElementById("load-more-3").style.display = "none"
    }
  }
}

function loadLessItems(boxClass, loadLessId, category) {
  const items = document.querySelectorAll(`.${boxClass}`)
  const currentShown = itemsShown[category]
  const newCount = Math.max(4, currentShown - 4)

  for (let i = newCount; i < currentShown; i++) {
    if (items[i]) {
      items[i].style.display = "none"
    }
  }

  itemsShown[category] = newCount

  if (newCount <= 4) {
    document.getElementById(loadLessId).style.display = "none"
  }

  if (currentShown >= items.length) {
    if (category === 1) {
      document.getElementById("load-more-1").style.display = "inline-block"
    } else if (category === 2) {
      document.getElementById("load-more-2").style.display = "inline-block"
    } else if (category === 3) {
      document.getElementById("load-more-3").style.display = "inline-block"
    }
  }
}

document.getElementById("contact-form")?.addEventListener("submit", async (e) => {
  e.preventDefault()

  const form = e.target
  const name = form.querySelector('input[type="text"]').value.trim()
  const message = form.querySelector("textarea").value.trim()

  if (!name || !message) {
    alert("Por favor completa todos los campos del formulario.")
    return
  }

  // Build WhatsApp message
  const contactMessage = `*Nuevo Mensaje de Contacto* 📧\n\n*Nombre:* ${name}\n*Mensaje:*\n${message}\n\n_Este es un mensaje de contacto desde tu sitio web._`

  const encodedContactMessage = encodeURIComponent(contactMessage)
  const whatsappContactUrl = `https://wa.me/${whatsappNumber}?text=${encodedContactMessage}`

  // Open WhatsApp
  window.open(whatsappContactUrl, "_blank")

  // Success feedback
  alert(`¡Mensaje enviado por WhatsApp! El negocio se pondrá en contacto contigo pronto.`)

  // Reset form
  form.reset()
})

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"))
    tab.classList.add("active")

    const tabId = tab.id
    document.querySelectorAll(".tab-content").forEach((content) => {
      content.classList.remove("visible")
    })

    if (tabId === "pro1") {
      document.querySelector(".pro1").classList.add("visible")
    } else if (tabId === "pro2") {
      document.querySelector(".pro2").classList.add("visible")
    } else if (tabId === "pro3") {
      document.querySelector(".pro3").classList.add("visible")
    }
  })
})

document.querySelector(".pro1").classList.add("visible")
