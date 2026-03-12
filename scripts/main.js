//slider to hero :
const heroSlider = new Splide('.hero-slider', {
    type: 'loop', //السلايدر يعيد نفسه بلا نهاية
    perPage: 1,  //عدد العناصر التي تظهر في الصفحة
    perMove: 1,  //عدد العناصر التي يتحركها السلايدر عند الانتقال.
    autoplay: true, //تشغيل السلايدر تلقائيًا.
    interval: 2000, //المدة بين كل حركة (بالملي ثانية).
    pauseOnHover: false, //إيقاف السلايدر عند وضع الماوس فوقه.
    arrows: false,  //إظهار أو إخفاء الأسهم.
    pagination: false, //لنقاط الصغيرة أسفل السلايدر.
    gap: '20px', //المسافة بين العناصر.
    speed: 800,  //سرعة الانتقال.
    //Responsive  breakpoints:
}).mount();
// _____________________________________________________________________
// change style for navbar when scroll in window ( onscroll event  , properties window.scrollX and window.scrollY)
const navBar = document.querySelector('nav')
const topBtn = document.querySelector('.top-btn');
const barsColor = document.querySelectorAll('nav .nav-bars > div');
document.addEventListener('scroll', () => {
    if (scrollY > 600) {
        navBar.classList.add('active')
        barsColor.forEach((bar) => {
            bar.classList.add('active')
        })

    } else {
        navBar.classList.remove('active');
        barsColor.forEach((bar) => {
            bar.classList.remove('active')
        })
    }
    if (scrollY > 200) {
        topBtn.classList.add('active')
    } else {
        topBtn.classList.remove('active')
    }
    // if (navBar.classList.contains('active')) {
    //     setTimeout(()=>{
    //         navBar.style.transform = 'translateY(0)';
    //     },300)
    // } else {
    //     navBar.style.transform = '';
    // }
})

// _____________________________________________________________________
// control custom arrows to food cards slider:
const cartBtn = document.querySelector('.cart-btn')
const cart = document.querySelector('.cart')
const closeBtn = document.querySelector('.close-btn')

cartBtn.onclick = () => {
    cart.classList.add('active')
    cartBtn.classList.add('active')
}
closeBtn.onclick = () => {
    cart.classList.remove('active')
    cartBtn.classList.remove('active')
}
// _____________________________________________________________________
const navBars = document.querySelector('nav .nav-bars');
const navDropdown = document.querySelector('nav .nav-dropdown');


navBars.onclick = () => {
    navBars.classList.toggle('active');
    navDropdown.classList.toggle('active');
}
// _____________________________________________________________________
document.addEventListener('scroll', () => {
    if (scrollY > 600) {
        navDropdown.style.backgroundColor = "white"
        navDropdown.style.boxShadow = "0 2px 5px var(--dark-color)";
    } else {
        navDropdown.style.backgroundColor = "transparent"
        navDropdown.style.boxShadow = "0 2px 5px transparent";
    }
})
// _____________________________________________________________________
const allProducts = [
    {
        proName: 'Fried Chicken',
        proCat: 'Chicken',
        proPrice: 20.00,
        proAmount: 1,
        isSuper: true,
        proImg: "./assets/images/chicken-1.png"
    },
    {
        proName: 'Grilled Chicken',
        proCat: 'Chicken',
        proPrice: 25.00,
        proAmount: 1,
        isSuper: false,
        proImg: "./assets/images/chicken-2.png"
    },
    {
        proName: 'Sweet & Sour',
        proCat: 'Chicken',
        proPrice: 19.00,
        proAmount: 1,
        isSuper: false,
        proImg: "./assets/images/chickin-3.jpg"
    },
    {
        proName: 'Asian Chicken',
        proCat: 'Chicken',
        proPrice: 30.00,
        proAmount: 1,
        isSuper: false,
        proImg: "./assets/images/chickin-4.jpg"
    },
    {
        proName: 'Roasted Chicken',
        proCat: 'Chicken',
        proPrice: 26.00,
        proAmount: 1,
        isSuper: false,
        proImg: "./assets/images/chickin-5.jpeg"
    },
    {
        proName: 'Special Burger',
        proCat: 'Burger',
        proPrice: 10.00,
        proAmount: 1,
        isSuper: true,
        proImg: "./assets/images/burger-1.png"
    },
    {
        proName: 'Prime Burger',
        proCat: 'Burger',
        proPrice: 12.00,
        proAmount: 1,
        isSuper: false,
        proImg: "./assets/images/burger-2.png"
    },
    {
        proName: 'Double Burger',
        proCat: 'Burger',
        proPrice: 20.00,
        proAmount: 1,
        isSuper: false,
        proImg: "./assets/images/burger-3.png"
    },
    {
        proName: 'Cheese Burger',
        proCat: 'Burger',
        proPrice: 14.00,
        proAmount: 1,
        isSuper: true,
        proImg: "./assets/images/res-5.jpg"
    },
    {
        proName: 'Beef Burger',
        proCat: 'Burger',
        proPrice: 18.00,
        proAmount: 1,
        isSuper: false,
        proImg: "./assets/images/burger-4.png"
    },
    {
        proName: 'Mashrom Pizza',
        proCat: 'Pizza',
        proPrice: 30.00,
        proAmount: 1,
        isSuper: false,
        proImg: "./assets/images/pizza-1.jpeg"
    },
    {
        proName: 'Susage Pizza',
        proCat: 'Pizza',
        proPrice: 28.00,
        proAmount: 1,
        isSuper: true,
        proImg: "./assets/images/pizza-2.jpg"
    },
    {
        proName: 'Margrita Pizza',
        proCat: 'Pizza',
        proPrice: 19.00,
        proAmount: 1,
        isSuper: true,
        proImg: "./assets/images/pizza-3.jpg"
    },
    {
        proName: 'veges Pizza',
        proCat: 'Pizza',
        proPrice: 18.50,
        proAmount: 1,
        isSuper: false,
        proImg: "./assets/images/pizza-4.png"
    },
    {
        proName: 'peproni Pizza',
        proCat: 'Pizza',
        proPrice: 23.00,
        proAmount: 1,
        isSuper: false,
        proImg: "./assets/images/pizza-5.png"
    }
]


let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
const aside = document.querySelector('.cart .cart-container aside')
const cartMessage = document.querySelector('.cart .cart-info>span')
const total = document.querySelector('.cart .total b')
const toaster = document.querySelector('.toaster')
const toasterProName = document.querySelector('.toaster .message span')
const toasterMessage = document.querySelector('.toaster .message b')
const toasterIcon = document.querySelector('.toaster .icon')
const delWarning = document.querySelector('.del-warning')
const delProName = document.querySelector('.del-warning .message span')
const confirmDelete = document.querySelector('.del-warning .actions button:nth-of-type(1)')
const cancelDelete = document.querySelector('.del-warning .actions button:nth-of-type(2)')
let deleteIndex
const superList = document.querySelector('.super-list')


allProducts.forEach((value, index) => {
    if (value.isSuper) {
        superList.innerHTML += `
<div class="splide__slide">
    <div class="card">
        <div class="card-img">
            <img src="${value.proImg}" alt="">
        </div>
        <div class="card-body">
            <span>${value.proName}</span>
            <p>Product Price : $${value.proPrice.toFixed(2)}</p>
            <button onclick="addToCart(${index})">
                add to cart <i class="fa-solid fa-cart-shopping"></i>
            </button>
        </div>
    </div>
</div>
`
    }
})

//slider to food cards :
const superSlider = new Splide('.super-slider', {
    type: 'loop', //السلايدر يعيد نفسه بلا نهاية
    perPage: 4,  //عدد العناصر التي تظهر في الصفحة
    perMove: 1,  //عدد العناصر التي يتحركها السلايدر عند الانتقال.
    arrows: false,  //إظهار أو إخفاء الأسهم.
    pagination: false, //لنقاط الصغيرة أسفل السلايدر.
    //Responsive  breakpoints:
    breakpoints: {
        1400: {
            perPage: 4,
        },
        1200: {
            perPage: 4,
        },
        1029.33: {
            perPage: 4,
        },
        992: {
            perPage: 4,
        },
        958: {
            perPage: 3,
        },
        890: {
            perPage: 3,
        },
        768: {
            perPage: 3,
        },
        718: {
            perPage: 2,
        },
        576: {
            perPage: 2,
        },
        480: {
            perPage: 2,
        },
        450: {
            perPage: 2,
        },
        370: {
            perPage: 1,
        }
    }
}).mount();

document.querySelector(".slider-control .prev-btn").addEventListener("click", function () {
    superSlider.go('<');
});

document.querySelector(".slider-control .next-btn").addEventListener("click", function () {
    superSlider.go('>');
});


function addToCart(index) {
    let isfind = cartItems.find((item) => item.proName == allProducts[index].proName)

    if (!isfind) {
        cartItems.push(allProducts[index])
        toasterMessage.innerHTML = "is added succesfully to your cart"
        toasterIcon.innerHTML = ` <i class="fa-solid fa-circle-check"></i>`
        toasterIcon.style.color = "var(--success-color)";
    } else {
        toasterMessage.innerHTML = "is already exist in your cart"
        toasterIcon.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i>`
        toasterIcon.style.color = "var(--danger-color)";
    }
    toaster.classList.add('active')
    toasterProName.innerHTML = `(${allProducts[index].proName})`
    setTimeout(() => {
        toaster.classList.remove('active')
    }, 1300)
    displayCartItems()
}

function displayCartItems() {
    if (cartItems.length == 0) {
        cartMessage.style.display = 'block'
    } else {
        cartMessage.style.display = 'none'
    }
    let iteam = ''
    let totalPrice = 0;
    cartItems.forEach((value, index) => {
        totalPrice += value.proPrice * value.proAmount
        iteam += `
               <div class="cartItem">
                    <img src="${value.proImg}" alt="">
                    <div class="cartItem-info">
                        <h2>${value.proName}</h2>
                        <span>$${value.proPrice.toFixed(2)}</span>
                    </div>
                    <div class="cartItem-actions">
                        <button onclick="handleAmount(${index},'plus')"><i class="fa-solid fa-plus"></i></button>
                        <span>(${value.proAmount})</span>
                        <button onclick="handleAmount(${index},'minus')"><i class="fa-solid fa-minus"></i></button>
                    </div>
                    <button onclick="handleDeleteProduct(${index})"><i class="fa-solid fa-trash-can"></i></button>
                </div>
       `
    })
    aside.innerHTML = iteam
    total.innerHTML = `$${totalPrice.toFixed(2)}`
    localStorage.setItem('cartItems', JSON.stringify(cartItems))
}
displayCartItems()


function handleDeleteProduct(index) {
    delWarning.classList.add('active')
    delProName.innerHTML = `(${cartItems[index].proName})`
    deleteIndex = index;
}

cancelDelete.addEventListener('click', () => {
    delWarning.classList.remove('active')
})

confirmDelete.addEventListener('click', () => {
    deleteProduct(deleteIndex)
    delWarning.classList.remove('active')
})
function deleteProduct(index) {
    cartItems.splice(index, 1)
    displayCartItems()
}

function handleAmount(index, action) {
    if (action == "plus") {
        ++cartItems[index].proAmount
    } else {
        if (cartItems[index].proAmount == 1) {
            cartItems[index].proAmount = 1
        } else {
            --cartItems[index].proAmount
        }
    }
    displayCartItems()
}