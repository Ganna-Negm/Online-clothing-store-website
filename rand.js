window.onload=function(){
      let options=document.querySelector('#options');
    let icon=document.querySelector('.bx-home-alt');
    icon.addEventListener('click',()=>{
        options.classList.toggle('hidden');
    }) 
    let menu=document.querySelector('#menus');
    menu.style.background='grey';
    menu.style.width='100%';  
    let men=document.querySelector('#men');
    men.style.background='grey';
    men.style.width='100%';
    let buttonup=document.querySelector('#up-btn');
    buttonup.onclick=function(){
        scroll({
            top:0,
            left:0,
            behavior:"smooth"

        });
    } 
  let cartCount = parseInt(localStorage.getItem('cartCount')) || 0;

const cartCountElement = document.getElementById('cart-count');
const addToCartButtons = document.querySelectorAll('.btn-cart');
const resetButton = document.getElementById('reset-cart');

// أول ما الصفحة تفتح يظهر العدد المخزن
cartCountElement.textContent = cartCount;

// عند الضغط على زر "إضافة للسلة"
addToCartButtons.forEach(button => {
  button.addEventListener('click', () => {
    cartCount++;
    cartCountElement.textContent = cartCount;
    localStorage.setItem('cartCount', cartCount);
  });
});

// عند الضغط على زر "Reset"
resetButton.addEventListener('click', () => {
  cartCount = 0;
  cartCountElement.textContent = cartCount;
  localStorage.setItem('cartCount', cartCount);
});

}