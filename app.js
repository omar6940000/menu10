/*
  =========================================
  Premium Futuristic Arabic Restaurant Menu
  Vue.js & GSAP Interactive Engine
  =========================================
*/

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

const { createApp, ref, computed, onMounted } = Vue;

const app = createApp({
  setup() {
    // Reactive States
    const activeCategory = ref('all');
    const activeDietFilter = ref('');
    const searchQuery = ref('');
    const selectedItem = ref(null);
    const isCartOpen = ref(false);
    const isMobileMenuOpen = ref(false);
    const qtyCounter = ref(1);
    const cart = ref([]);

    // Full Premium Arabic Futuristic Menu Database
    const menuItems = ref([
      // --- APPETIZERS ---
      {
        id: 'app-1',
        title: 'حمص المزعفران والترفل',
        category: 'appetizer',
        description: 'حمص مخفوق ناعم وممزوج بزيت الزعفران العضوي، لآلئ الكمأة البيضاء، ورقائق السمسم المحمص مع لمسة رقائق الذهب عيار 24 القابلة للأكل.',
        price: 45,
        image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7e41?auto=format&fit=crop&w=800&q=80',
        rating: 4.9,
        calories: 220,
        prepTime: '8 دقائق',
        nutrients: { protein: '8g', carbs: '24g', fat: '12g' },
        flavorProfile: { sweetness: 15, spiciness: 10, aroma: 95, crunchiness: 40 },
        tags: ['signature', 'vegetarian']
      },
      {
        id: 'app-2',
        title: 'كرات اللبنة الفاخرة بالذهب',
        category: 'appetizer',
        description: 'كرات من لبنة حليب الماعز المدخنة يدوياً، مغلفة بغبار الفستق الحلبي الحلبي والزعتر البري النادر، مع قطرات من عسل الزهور الجبلية البرية.',
        price: 52,
        image: 'https://images.unsplash.com/photo-1547058886-f33d31af0685?auto=format&fit=crop&w=800&q=80',
        rating: 4.8,
        calories: 180,
        prepTime: '6 دقائق',
        nutrients: { protein: '11g', carbs: '8g', fat: '14g' },
        flavorProfile: { sweetness: 35, spiciness: 5, aroma: 85, crunchiness: 60 },
        tags: ['chef-special', 'vegetarian', 'gluten-free']
      },
      {
        id: 'app-3',
        title: 'ورق عنب مفكك بتبخير الصنوبر',
        category: 'appetizer',
        description: 'تفسير عصري لورق العنب التقليدي، يُقدم دافئاً مع رغوة الليمون والمستكة، دبس الرمان الكريستالي، ومقرمشات السماق الطائرة.',
        price: 48,
        image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=800&q=80',
        rating: 4.7,
        calories: 160,
        prepTime: '10 دقائق',
        nutrients: { protein: '4g', carbs: '28g', fat: '6g' },
        flavorProfile: { sweetness: 50, spiciness: 15, aroma: 75, crunchiness: 45 },
        tags: ['signature', 'vegan']
      },
      {
        id: 'app-4',
        title: 'كبة الواغيو المدخنة',
        category: 'appetizer',
        description: 'غلاف مقرمش من البرغل والأعشاب، محشو بلحم بقري واغيو الفاخر المفروم ناعماً والمطهو ببطء مع زبدة الصنوبر، ومبخر بقطع خشب الزيتون.',
        price: 68,
        image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=800&q=80',
        rating: 5.0,
        calories: 340,
        prepTime: '12 دقيقة',
        nutrients: { protein: '22g', carbs: '18g', fat: '20g' },
        flavorProfile: { sweetness: 10, spiciness: 30, aroma: 98, crunchiness: 90 },
        tags: ['chef-special']
      },

      // --- MAINS ---
      {
        id: 'main-1',
        title: 'كبسة ريش الغنم الفلكية',
        category: 'main',
        description: 'ريش غنم متبلة ببهاراتنا السرية ومطهوة ببطء لمدة 24 ساعة، تعلو أرز بسمتي مدخن بهواء الهيل والزعفران، ومزينة بشرائح الكمأة المقلية.',
        price: 185,
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
        rating: 5.0,
        calories: 820,
        prepTime: '20 دقيقة',
        nutrients: { protein: '58g', carbs: '72g', fat: '38g' },
        flavorProfile: { sweetness: 20, spiciness: 40, aroma: 100, crunchiness: 50 },
        tags: ['signature', 'gluten-free']
      },
      {
        id: 'main-2',
        title: 'طاجن ثمار البحر السماوي',
        category: 'main',
        description: 'مزيج فاخر من روبيان الخليج، سمك القاروص المحلي، وبلح البحر، مطهو في وعاء فخاري حراري مع الليمون المخلل النادر ورغوة الكزبرة الغنية.',
        price: 165,
        image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=800&q=80',
        rating: 4.9,
        calories: 540,
        prepTime: '18 دقيقة',
        nutrients: { protein: '46g', carbs: '15g', fat: '22g' },
        flavorProfile: { sweetness: 15, spiciness: 55, aroma: 90, crunchiness: 30 },
        tags: ['chef-special', 'gluten-free']
      },
      {
        id: 'main-3',
        title: 'شيش طاووق الترفل الأسود',
        category: 'main',
        description: 'مكعبات دجاج بري عضوي متبلة بالزبادي وجوزة الطيب والمستكة، مشوية على الفحم الساخن، وتُقدم على وسادة من كريمة ثوم الترفل الأسود والزعتر العطري.',
        price: 110,
        image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=800&q=80',
        rating: 4.8,
        calories: 460,
        prepTime: '15 دقيقة',
        nutrients: { protein: '38g', carbs: '12g', fat: '18g' },
        flavorProfile: { sweetness: 5, spiciness: 25, aroma: 92, crunchiness: 40 },
        tags: ['signature']
      },
      {
        id: 'main-4',
        title: 'فريكة القرع المكرمل والماسترد',
        category: 'main',
        description: 'فريكة خضراء مدخنة من ريف الشام، مطبوخة بمرق الخضار العطري، مع مكعبات اليقطين المشوي بعسل القيقب ومزينة بالبصل المكرمل وجوز البقان المقرمش.',
        price: 95,
        image: 'https://images.unsplash.com/photo-1547058886-f33d31af0685?auto=format&fit=crop&w=800&q=80',
        rating: 4.7,
        calories: 380,
        prepTime: '14 دقيقة',
        nutrients: { protein: '12g', carbs: '58g', fat: '9g' },
        flavorProfile: { sweetness: 65, spiciness: 10, aroma: 80, crunchiness: 75 },
        tags: ['vegan', 'vegetarian']
      },

      // --- DESSERTS ---
      {
        id: 'des-1',
        title: 'بقلاوة الفستق بالذهب والورد',
        category: 'dessert',
        description: 'طبقات متناهية الرقة من عجين الفيلو المقرمش، محشوة بالكامل بفستق حلب النقي المطحون، مع رذاذ من ماء الورد الجوري وغبار الذهب النقي عيار 24.',
        price: 65,
        image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80',
        rating: 5.0,
        calories: 310,
        prepTime: '5 دقائق',
        nutrients: { protein: '6g', carbs: '35g', fat: '16g' },
        flavorProfile: { sweetness: 95, spiciness: 0, aroma: 90, crunchiness: 98 },
        tags: ['signature', 'vegetarian']
      },
      {
        id: 'des-2',
        title: 'كعكة حليب الزعفران والهيل',
        category: 'dessert',
        description: 'كيكة إسفنجية خفيفة غارقة في مزيج الحليب المكثف الممزوج بالزعفران الإيراني الأصيل والهيل الأخضر، تعلوها سحابة كريمية وبتلات ورد صالحة للأكل.',
        price: 58,
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
        rating: 4.9,
        calories: 290,
        prepTime: '4 دقائق',
        nutrients: { protein: '5g', carbs: '42g', fat: '11g' },
        flavorProfile: { sweetness: 85, spiciness: 5, aroma: 95, crunchiness: 10 },
        tags: ['chef-special', 'vegetarian']
      },

      // --- DRINKS ---
      {
        id: 'dr-1',
        title: 'إكسير الكركديه والورد المدخن',
        category: 'drink',
        description: 'مزيج بارد منعش من أوراق الكركديه العضوية، منقوع مع ماء الورد الجبلي، الليمون الصقلي الأخضر، ويُقدم مع سحابة من ضباب الروزماري المدخن تفاعلياً.',
        price: 38,
        image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=800&q=80',
        rating: 4.9,
        calories: 90,
        prepTime: '3 دقائق',
        nutrients: { protein: '0g', carbs: '22g', fat: '0g' },
        flavorProfile: { sweetness: 70, spiciness: 0, aroma: 100, crunchiness: 0 },
        tags: ['signature', 'vegan', 'gluten-free']
      },
      {
        id: 'dr-2',
        title: 'قهوة الزعفران واللاتيه الذهبي',
        category: 'drink',
        description: 'جرعة مزدوجة من قهوة أرابيكا الفاخرة المحمصة محلياً، ممزوجة بحليب الشوفان الساخن المعزز ببتلات الزعفران النقي ونكتار الهيل المحلى ببطء.',
        price: 34,
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
        rating: 4.8,
        calories: 140,
        prepTime: '4 دقائق',
        nutrients: { protein: '3g', carbs: '18g', fat: '4g' },
        flavorProfile: { sweetness: 50, spiciness: 10, aroma: 98, crunchiness: 0 },
        tags: ['chef-special', 'vegetarian']
      }
    ]);

    // Offers / Combo Meals Dataset
    const offers = ref([
      {
        id: 'offer-1',
        tag: 'تجربة التذوق الفاخرة',
        title: 'قائمة عشاء مجرة النكهات الثنائية',
        description: 'مزيج ملكي مصمم خصيصاً للمشاركة، يشمل حمص المزعفران والترفل، ريش الغنم الفلكية الفاخرة، وبقلاوة الفستق بالذهب، مع إكسيرين من مشروب الكركديه الفواح.',
        oldPrice: 336,
        newPrice: 280,
        image: 'https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=800&q=80'
      },
      {
        id: 'offer-2',
        tag: 'توليفة الطاهي الخاصة',
        title: 'ثنائية الكبة المدخنة وطاجن ثمار البحر',
        description: 'توليفة مدهشة تجمع بين نكهات البر والبحر المتكاملة. تشمل طبق كبة الواغيو المدخنة الفاخر وطاجن ثمار البحر السماوي، متبوعة بكعكة حليب الزعفران العذبة.',
        oldPrice: 291,
        newPrice: 245,
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'
      }
    ]);

    // Computed Properties for filtering logic
    const filteredItems = computed(() => {
      return menuItems.value.filter(item => {
        // Category Filter
        const matchesCategory = activeCategory.value === 'all' || item.category === activeCategory.value;
        
        // Search Query Filter
        const matchesSearch = item.title.includes(searchQuery.value) || 
                              item.description.includes(searchQuery.value);
        
        // Advanced Diet Tags Filter
        const matchesDiet = !activeDietFilter.value || item.tags.includes(activeDietFilter.value);

        return matchesCategory && matchesSearch && matchesDiet;
      });
    });

    const cartTotal = computed(() => {
      return cart.value.reduce((total, item) => total + (item.price * item.quantity), 0);
    });

    const cartCount = computed(() => {
      return cart.value.reduce((total, item) => total + item.quantity, 0);
    });

    // Interaction Methods
    const selectCategory = (category) => {
      activeCategory.value = category;
      // Triggers GSAP scale-in transition on menu grid items
      setTimeout(() => {
        gsap.fromTo('.food-card', 
          { opacity: 0, scale: 0.95, y: 15 },
          { opacity: 1, scale: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power2.out', clearProps: 'all' }
        );
      }, 50);
    };

    const toggleDietFilter = (filter) => {
      if (activeDietFilter.value === filter) {
        activeDietFilter.value = '';
      } else {
        activeDietFilter.value = filter;
      }
      setTimeout(() => {
        gsap.fromTo('.food-card', 
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.04, ease: 'power1.out', clearProps: 'all' }
        );
      }, 50);
    };

    const openDetailsModal = (item) => {
      selectedItem.value = item;
      qtyCounter.value = 1;
      document.body.style.overflow = 'hidden';
    };

    const closeDetailsModal = () => {
      selectedItem.value = null;
      document.body.style.overflow = '';
    };

    const incrementQty = () => {
      qtyCounter.value++;
    };

    const decrementQty = () => {
      if (qtyCounter.value > 1) {
        qtyCounter.value--;
      }
    };

    const addToCart = (item, customQty = null) => {
      const qty = customQty || qtyCounter.value;
      const existing = cart.value.find(cartItem => cartItem.id === item.id);
      
      if (existing) {
        existing.quantity += qty;
      } else {
        cart.value.push({
          ...item,
          quantity: qty
        });
      }
      
      // Animate cart icon pulsing in navbar
      gsap.fromTo('.nav-btn-icon .cart-count', 
        { scale: 0.6 }, 
        { scale: 1.3, duration: 0.2, yoyo: true, repeat: 1, ease: 'bounce.out' }
      );

      // Simple premium alert dialog
      showMiniNotification(`${item.title} تمت إضافته إلى سلتك`);

      if (customQty === null) {
        closeDetailsModal();
      }
    };

    const addOfferToCart = (offer) => {
      // Create special offer package dummy item
      const offerItem = {
        id: offer.id,
        title: offer.title,
        price: offer.newPrice,
        image: offer.image
      };
      addToCart(offerItem, 1);
    };

    const removeFromCart = (itemId) => {
      cart.value = cart.value.filter(item => item.id !== itemId);
    };

    const clearCart = () => {
      cart.value = [];
    };

    const triggerCheckout = () => {
      if (cart.value.length === 0) return;
      showMiniNotification('جاري تحضير طلبك المستقبلي في مطابخنا الفاخرة...');
      cart.value = [];
      isCartOpen.value = false;
    };

    const toggleCart = () => {
      isCartOpen.value = !isCartOpen.value;
    };

    const toggleMobileMenu = () => {
      isMobileMenuOpen.value = !isMobileMenuOpen.value;
    };

    // Beautiful micro-notifications helper
    const showMiniNotification = (message) => {
      const el = document.createElement('div');
      el.className = 'glass-panel';
      el.style.position = 'fixed';
      el.style.bottom = '2rem';
      el.style.left = '50%';
      el.style.transform = 'translateX(-50%)';
      el.style.padding = '1rem 2rem';
      el.style.borderRadius = '50px';
      el.style.fontSize = '0.95rem';
      el.style.fontWeight = '700';
      el.style.color = '#1d1b18';
      el.style.border = '1px solid rgba(176, 145, 90, 0.3)';
      el.style.boxShadow = '0 15px 45px rgba(29, 27, 24, 0.1)';
      el.style.zIndex = '99999';
      el.style.textAlign = 'center';
      el.style.direction = 'rtl';
      el.innerText = message;
      document.body.appendChild(el);

      gsap.fromTo(el, 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.7)' }
      );

      setTimeout(() => {
        gsap.to(el, {
          opacity: 0,
          y: -20,
          duration: 0.4,
          onComplete: () => el.remove()
        });
      }, 3000);
    };

    // Lifecycles & GSAP Animations Triggering
    onMounted(() => {
      // 1. Hide Loading Screen
      const loader = document.querySelector('.loader-overlay');
      if (loader) {
        setTimeout(() => {
          gsap.to(loader, {
            opacity: 0,
            pointerEvents: 'none',
            duration: 1.2,
            ease: 'power3.out',
            onComplete: () => {
              loader.style.display = 'none';
              // Trigger cinematic entrance after loader fades
              triggerHeroAnimations();
            }
          });
        }, 2200); // realistic premium experience
      } else {
        triggerHeroAnimations();
      }

      // Initialize Swiper.js for Featured Slider
      new Swiper('.featured-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        centeredSlides: true,
        autoplay: {
          delay: 4500,
          disableOnInteraction: false,
        },
        pagination: {
          el: '.featured-swiper-pagination',
          clickable: true,
        },
        breakpoints: {
          1024: {
            slidesPerView: 1.2,
            spaceBetween: 40,
          }
        }
      });

      // Mouse-move dynamic parallax visual effect on Hero element
      const heroContainer = document.querySelector('.hero-section');
      const interactiveDish = document.querySelector('.hero-dish-img');
      const floatBadges = document.querySelectorAll('.floating-badge');

      if (heroContainer) {
        heroContainer.addEventListener('mousemove', (e) => {
          const { clientX, clientY } = e;
          const xPos = (clientX / window.innerWidth - 0.5) * 30;
          const yPos = (clientY / window.innerHeight - 0.5) * 30;

          if (interactiveDish) {
            gsap.to(interactiveDish, {
              x: xPos * 0.4,
              y: yPos * 0.4,
              rotation: xPos * 0.1,
              duration: 1,
              ease: 'power2.out'
            });
          }

          floatBadges.forEach((badge, index) => {
            const factor = (index + 1) * 0.5;
            gsap.to(badge, {
              x: -xPos * factor,
              y: -yPos * factor,
              duration: 1.2,
              ease: 'power2.out'
            });
          });
        });
      }
    });

    const triggerHeroAnimations = () => {
      const tl = gsap.timeline();

      // Nav Entrance
      tl.fromTo('.navbar-container', 
        { y: -50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'power4.out' }
      );

      // Title & Tags reveals
      tl.fromTo('.hero-tag',
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.5)' },
        '-=0.8'
      );

      tl.fromTo('.hero-title span',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power4.out' },
        '-=0.6'
      );

      tl.fromTo('.hero-desc',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
        '-=0.8'
      );

      tl.fromTo('.hero-actions .btn',
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'back.out(1.2)' },
        '-=0.8'
      );

      // Hero Center Dish scale reveal
      tl.fromTo('.layered-hero-container',
        { scale: 0.7, opacity: 0, rotation: -20 },
        { scale: 1, opacity: 1, rotation: 0, duration: 1.5, ease: 'power4.out' },
        '-=1.2'
      );

      // Badges reveal
      tl.fromTo('.floating-badge',
        { scale: 0.5, opacity: 0, y: 30 },
        { scale: 1, opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'back.out(1.4)' },
        '-=1.0'
      );

      // Setup ScrollTrigger for headers and grid sections
      gsap.utils.toArray('.section-header').forEach((header) => {
        gsap.fromTo(header,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: header,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          }
        );
      });

      gsap.fromTo('.menu-grid',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.menu-grid',
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );

      gsap.fromTo('.offers-container',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.offers-container',
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );
    };

    return {
      activeCategory,
      activeDietFilter,
      searchQuery,
      selectedItem,
      isCartOpen,
      isMobileMenuOpen,
      qtyCounter,
      cart,
      menuItems,
      offers,
      filteredItems,
      cartTotal,
      cartCount,
      selectCategory,
      toggleDietFilter,
      openDetailsModal,
      closeDetailsModal,
      incrementQty,
      decrementQty,
      addToCart,
      addOfferToCart,
      removeFromCart,
      clearCart,
      triggerCheckout,
      toggleCart,
      toggleMobileMenu
    };
  }
});

// Mount Vue
app.mount('#app');
