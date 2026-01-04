const image = document.querySelector('.photo');
const i = document.querySelector('i');

image.addEventListener('dblclick',function(){
    i.style.opacity = 1;
    i.style.transform = 'scale(1) rotate(0deg)';
    setTimeout(() => {
        i.style.transform = 'translateY(-300%) scale(1) rotate(60deg)';
    }, 800);
    setTimeout(() => {
        i.style.opacity = 0;
        
    }, 1000);
    setTimeout(() => {
        i.style.transform = 'scale(0) rotate(-60deg)';
    }, 1200);
});