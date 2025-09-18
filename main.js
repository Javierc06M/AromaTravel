    function cartData() {
    return {
        cart: [],
        openCart: false,

        addToCart(name, price) {
        const existingItem = this.cart.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({ name, price, quantity: 1 });
        }
        },

        removeFromCart(index) {
        this.cart.splice(index, 1);
        },

        updateQuantity(index, newQuantity) {
        if (newQuantity <= 0) {
            this.removeFromCart(index);
        } else {
            this.cart[index].quantity = newQuantity;
        }
        },

        getTotalItems() {
        return this.cart.reduce((total, item) => total + item.quantity, 0);
        },

        getTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        },

        // 🚀 Función principal para enviar el pedido a WhatsApp
        sendToWhatsApp() {
            if (this.cart.length === 0) return;

            let message = "¡Hola! Me interesa hacer el siguiente pedido de *AromaTravel*:\n\n";

            this.cart.forEach(item => {
                const imageUrl = this.getImageUrl(item.name);

                message += `🛒 *${item.name}*\n`;
                message += `   Cantidad: ${item.quantity}\n`;
                message += `   Precio unitario: S/ ${item.price.toFixed(2)}\n`;
                message += `   Subtotal: S/ ${(item.price * item.quantity).toFixed(2)}\n`;
                message += `   📷 Imagen: ${imageUrl}\n\n`;
            });

            message += `💰 *TOTAL: S/ ${this.getTotal().toFixed(2)}*\n\n`;
            message += "¿Podrían confirmarme la disponibilidad y el proceso de entrega?\n";
            message += "¡Gracias! 😊";

            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/51961883807?text=${encodedMessage}`;

            window.open(whatsappUrl, '_blank');

            this.cart = [];
            this.openCart = false;
            },


        // 📌 Aquí defines las imágenes para cada producto
        getImageUrl(name) {
        switch (name) {
            case "Almohada Aromática":
            return "https://tuservidor.com/img/img1.webp";
            case "Cápsula Lavanda":
            return "https://tuservidor.com/img/img2.jpg";
            case "Cápsula Eucalipto":
            return "https://tuservidor.com/img/img3.jpg";
            default:
            return "https://tuservidor.com/img/default.jpg";
        }
        }
    }
    }

  function initAOS() {
    const isMobile = window.innerWidth < 768; // breakpoint para móviles

    AOS.init({
      duration: 600, // más suave
      easing: 'ease-in-out',
      once: true, // solo animar una vez
      offset: isMobile ? 80 : 150, // reduce el offset en móviles
      anchorPlacement: isMobile ? 'top-center' : 'top-bottom'
    });
  }

  // inicializar
  document.addEventListener("DOMContentLoaded", () => {
    initAOS();
  });

  // refrescar si cambia el tamaño de pantalla
  window.addEventListener("resize", () => {
    AOS.refresh();
  });

   function imageModal() {
    return {
      isOpen: false,
      zoom: false,
      currentImage: '',

      openModal(src) {
        this.currentImage = src;
        this.isOpen = true;
        this.zoom = false;
      },
      closeModal() {
        this.isOpen = false;
        this.zoom = false;
      },
      toggleZoom() {
        this.zoom = !this.zoom;
      }
    }
  }