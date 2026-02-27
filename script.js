     // Product Data
        const products = [
            {
                id: 1,
                name: "Cyber-Tech Jacket",
                category: "outerwear",
                price: 285,
                image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
                hoverImage: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=600&q=80",
                sizes: ["S", "M", "L", "XL"],
                description: "Water-resistant technical shell with hidden ventilation zippers and 6 pockets.",
                badge: "NEW"
            },
            {
                id: 2,
                name: "Void Hoodie",
                category: "tops",
                price: 145,
                image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
                hoverImage: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=600&q=80",
                sizes: ["S", "M", "L", "XL", "XXL"],
                description: "Oversized fit, 100% organic cotton, garment-dyed with neon accent stitching.",
                badge: "BESTSELLER"
            },
            {
                id: 3,
                name: "Utility Cargo Pants",
                category: "bottoms",
                price: 175,
                image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=600&q=80",
                hoverImage: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=600&q=80",
                sizes: ["28", "30", "32", "34", "36"],
                description: "Modular cargo system with detachable pockets. Relaxed tapered fit.",
                badge: "BESTSELLER"
            },
            {
                id: 4,
                name: "Neon Mesh Tee",
                category: "tops",
                price: 65,
                image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80",
                hoverImage: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80",
                sizes: ["S", "M", "L", "XL"],
                description: "Breathable mesh construction with reflective logo print.",
                badge: "SALE"
            },
            {
                id: 5,
                name: "Tactical Vest",
                category: "outerwear",
                price: 195,
                image: "https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?auto=format&fit=crop&w=600&q=80",
                hoverImage: "https://images.unsplash.com/photo-1504194921103-f8b80cadd5e4?auto=format&fit=crop&w=600&q=80",
                sizes: ["M", "L", "XL"],
                description: "Lightweight tactical vest with MOLLE webbing and hidden carry pocket.",
                badge: "new"
            },
            {
                id: 6,
                name: "Cyber Sneakers",
                category: "accessories",
                price: 220,
                image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
                hoverImage: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=600&q=80",
                sizes: ["8", "9", "10", "11", "12"],
                description: "Responsive cushioning with reflective overlays and neon sole accent.",
                badge: "NEW"
            },
            {
                id: 7,
                name: "Tech Runner Shorts",
                category: "bottoms",
                price: 85,
                image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=600&q=80",
                hoverImage: "https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&w=600&q=80",
                sizes: ["S", "M", "L", "XL"],
                description: "4-way stretch with zippered pockets and moisture-wicking fabric.",
                badge: "new"
            },
            {
                id: 8,
                name: "Utility Backpack",
                category: "accessories",
                price: 165,
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
                hoverImage: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=600&q=80",
                sizes: ["ONE SIZE"],
                description: "25L capacity with laptop compartment and water-resistant coating.",
                badge: "BESTSELLER"
            }
        ];

        // Cart State
        let cart = [];
        
        // Initialize
        document.addEventListener('DOMContentLoaded', () => {
            // Remove loader
            setTimeout(() => {
                document.getElementById('loader').classList.add('hidden');
            }, 2000);

            // Render products
            renderProducts('all');
            
            // Setup event listeners
            setupEventListeners();
            
            // GSAP animations
            initAnimations();
        });

        function renderProducts(filter) {
            const grid = document.getElementById('productGrid');
            const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
            
            document.getElementById('productCount').textContent = filtered.length;
            grid.innerHTML = '';
            
            filtered.forEach((product, index) => {
                const card = document.createElement('div');
                card.className = 'product-card group';
                card.innerHTML = `
                    <div class="relative overflow-hidden bg-[#1a1a1a] rounded-lg mb-4">
                        ${product.badge ? `<span class="absolute top-4 left-4 z-10 px-3 py-1 bg-[#ccff00] text-black text-xs font-bold uppercase tracking-wider">${product.badge}</span>` : ''}
                        <div class="aspect-[3/4] overflow-hidden">
                            <img src="${product.image}" alt="${product.name}" class="product-image w-full h-full object-cover">
                        </div>
                        <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <button onclick="openQuickView(${product.id})" class="px-6 py-3 bg-white text-black font-bold uppercase text-sm tracking-wider hover:bg-[#ccff00] transition-colors">
                                Quick View
                            </button>
                        </div>
                        <button onclick="addToCart(${product.id})" class="quick-add absolute bottom-4 left-4 right-4 py-3 bg-[#ccff00] text-black font-bold uppercase text-sm tracking-wider hover:bg-white transition-colors">
                            Add to Cart
                        </button>
                    </div>
                    <div class="flex justify-between items-start">
                        <div>
                            <h3 class="font-medium text-lg mb-1 group-hover:text-[#ccff00] transition-colors">${product.name}</h3>
                            <p class="text-gray-500 text-sm capitalize">${product.category}</p>
                        </div>
                        <span class="font-display font-bold text-xl">$${product.price}</span>
                    </div>
                `;
                grid.appendChild(card);
                
                // Animate in
                gsap.from(card, {
                    y: 30,
                    opacity: 0,
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: "power2.out"
                });
            });
        }

        function setupEventListeners() {
            // Filter buttons
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                    e.target.classList.add('active');
                    renderProducts(e.target.dataset.filter);
                });
            });

            // Cart toggle
            document.getElementById('cartBtn').addEventListener('click', openCart);
            document.getElementById('closeCart').addEventListener('click', closeCart);
            document.getElementById('cartOverlay').addEventListener('click', closeCart);

            // Mobile menu
            const menuToggle = document.getElementById('menuToggle');
            const mobileMenu = document.getElementById('mobileMenu');
            
            menuToggle.addEventListener('click', () => {
                menuToggle.classList.toggle('active');
                mobileMenu.classList.toggle('open');
                document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
            });

            document.querySelectorAll('.mobile-link').forEach(link => {
                link.addEventListener('click', () => {
                    menuToggle.classList.remove('active');
                    mobileMenu.classList.remove('open');
                    document.body.style.overflow = '';
                });
            });

            // Navbar scroll
            window.addEventListener('scroll', () => {
                const navbar = document.getElementById('navbar');
                if (window.scrollY > 50) {
                    navbar.classList.add('bg-[#0a0a0a]/95', 'backdrop-blur-md');
                } else {
                    navbar.classList.remove('bg-[#0a0a0a]/95', 'backdrop-blur-md');
                }
            }, { passive: true });
        }

        function addToCart(productId, size = null) {
            const product = products.find(p => p.id === productId);
            if (!product) return;

            // If no size provided and product has multiple sizes, open quick view
            if (!size && product.sizes.length > 1) {
                openQuickView(productId);
                return;
            }

            const existingItem = cart.find(item => item.id === productId && item.size === (size || product.sizes[0]));
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    ...product,
                    size: size || product.sizes[0],
                    quantity: 1
                });
            }

            updateCart();
            showToast(`${product.name} added to cart`);
            closeQuickView();
        }

        function removeFromCart(index) {
            cart.splice(index, 1);
            updateCart();
        }

        function updateQuantity(index, change) {
            cart[index].quantity += change;
            if (cart[index].quantity <= 0) {
                removeFromCart(index);
            } else {
                updateCart();
            }
        }

        function updateCart() {
            const cartItems = document.getElementById('cartItems');
            const cartCount = document.getElementById('cartCount');
            const cartBadge = document.getElementById('cartBadge');
            const cartSubtotal = document.getElementById('cartSubtotal');
            const cartTotal = document.getElementById('cartTotal');
            const emptyCart = document.getElementById('emptyCart');

            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

            cartCount.textContent = totalItems;
            cartBadge.textContent = totalItems;
            cartBadge.classList.toggle('hidden', totalItems === 0);
            cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
            cartTotal.textContent = `$${subtotal.toFixed(2)}`;

            if (cart.length === 0) {
                emptyCart.style.display = 'block';
                cartItems.innerHTML = '';
                cartItems.appendChild(emptyCart);
            } else {
                emptyCart.style.display = 'none';
                cartItems.innerHTML = cart.map((item, index) => `
                    <div class="flex gap-4 mb-6 pb-6 border-b border-white/10">
                        <img src="${item.image}" alt="${item.name}" class="w-20 h-24 object-cover rounded">
                        <div class="flex-1">
                            <div class="flex justify-between items-start mb-1">
                                <h4 class="font-medium">${item.name}</h4>
                                <button onclick="removeFromCart(${index})" class="text-gray-500 hover:text-red-500 transition-colors">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                                </button>
                            </div>
                            <p class="text-sm text-gray-500 mb-2">Size: ${item.size}</p>
                            <div class="flex justify-between items-center">
                                <div class="flex items-center gap-2 border border-white/20 rounded">
                                    <button onclick="updateQuantity(${index}, -1)" class="w-8 h-8 flex items-center justify-center hover:bg-white/10 transition-colors">-</button>
                                    <span class="w-8 text-center text-sm">${item.quantity}</span>
                                    <button onclick="updateQuantity(${index}, 1)" class="w-8 h-8 flex items-center justify-center hover:bg-white/10 transition-colors">+</button>
                                </div>
                                <span class="font-bold">$${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                `).join('');
            }
        }

        function openCart() {
            document.getElementById('cartSidebar').classList.add('open');
            document.getElementById('cartOverlay').classList.add('open');
            document.body.style.overflow = 'hidden';
        }

        function closeCart() {
            document.getElementById('cartSidebar').classList.remove('open');
            document.getElementById('cartOverlay').classList.remove('open');
            document.body.style.overflow = '';
        }

        function openQuickView(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;

            const modal = document.getElementById('quickViewModal');
            const content = document.getElementById('quickViewContent');
            
            content.innerHTML = `
                <div class="zoom-container bg-[#1a1a1a] relative">
                    <img src="${product.image}" alt="${product.name}" class="zoom-image w-full h-full object-cover absolute inset-0">
                </div>
                <div class="p-8 md:p-12 flex flex-col justify-center overflow-y-auto">
                    ${product.badge ? `<span class="inline-block px-3 py-1 bg-[#ccff00] text-black text-xs font-bold uppercase tracking-wider mb-4 w-fit">${product.badge}</span>` : ''}
                    <h2 class="font-display text-4xl md:text-5xl font-bold mb-2">${product.name}</h2>
                    <p class="text-2xl font-display text-[#ccff00] mb-6">$${product.price}</p>
                    <p class="text-gray-400 mb-8 leading-relaxed">${product.description}</p>
                    
                    <div class="mb-8">
                        <label class="block text-sm font-medium mb-3 uppercase tracking-wider">Select Size</label>
                        <div class="flex flex-wrap gap-2">
                            ${product.sizes.map(size => `
                                <button class="size-btn w-12 h-12 border border-white/20 font-medium text-sm" onclick="selectSize(this)">${size}</button>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="flex gap-4 mb-8">
                        <button onclick="addToCart(${product.id}, getSelectedSize())" class="flex-1 py-4 bg-[#ccff00] text-black font-bold uppercase tracking-wider hover:bg-white transition-colors">
                            Add to Cart
                        </button>
                        <button class="w-14 h-14 border border-white/20 flex items-center justify-center hover:border-[#ccff00] hover:text-[#ccff00] transition-colors">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                        </button>
                    </div>
                    
                    <div class="space-y-2 text-sm text-gray-500 border-t border-white/10 pt-6">
                        <p>• Free shipping on orders over $200</p>
                        <p>• 30-day hassle-free returns</p>
                        <p>• Ships within 24 hours</p>
                    </div>
                </div>
            `;
            
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            
            // Select first size by default
            const firstSize = content.querySelector('.size-btn');
            if (firstSize) firstSize.classList.add('selected');
        }

        function closeQuickView() {
            document.getElementById('quickViewModal').classList.add('hidden');
            document.body.style.overflow = '';
        }

        function selectSize(btn) {
            document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
        }

        function getSelectedSize() {
            const selected = document.querySelector('.size-btn.selected');
            return selected ? selected.textContent : null;
        }

        function showToast(message) {
            const toast = document.getElementById('toast');
            document.getElementById('toastMessage').textContent = message;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 3000);
        }

        function checkout() {
            if (cart.length === 0) {
                showToast('Your cart is empty');
                return;
            }
            showToast('Redirecting to checkout...');
            // In real app, would redirect to Stripe/checkout page
        }

        function initAnimations() {
            if (typeof gsap === 'undefined') return;
            
            gsap.registerPlugin(ScrollTrigger);
            
            // Hero parallax
            gsap.to('video', {
                scrollTrigger: {
                    trigger: 'section',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true
                },
                y: 200,
                scale: 1.1
            });
        }

        // Close modals on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeQuickView();
                closeCart();
            }
        });