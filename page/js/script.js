$(document).ready(function() {


    function normalizeColorIntensity(){
        let blackColor = $('body').css('background-color');

        if(tinycolor(blackColor).isLight()){
            $('.wrapper__block--overlay').css({'background':'rgba(255,255,255,0.65)','color':'#333'});
            $('.headForm').css({'background':'rgba(0,0,0,0.65)','color':'#fff'});
            $('.colorAbg').css({'color':'#222'});
        }else{
            $('.wrapper__block--overlay').css({'background':'rgba(0,0,0,0.65)','color':'#fff'});
            $('.navbar').removeClass('navbar-light').removeClass('bg-light');
            $('.navbar').addClass('navbar-dark').addClass('bg-dark');
            $('.headForm').css({'background':'rgba(255,255,255,0.65)','color':'#222'});
            $('.colorAbg').css({'color':'#fff'});
        }


    }
    normalizeColorIntensity();

document.addEventListener("DOMContentLoaded", function () {
    function getElementClass(selector) {
        const element = document.querySelector(selector);
        return element ? element.className : null;
    }

    function getComputedFlexDirection(selector) {
        const element = document.querySelector(selector);
        return element ? window.getComputedStyle(element).getPropertyValue('flex-direction') : null;
    }

    let random = getElementClass('#randomV');
    let maps = getElementClass('#maps');

    if (getComputedFlexDirection('.other__head') === 'column') {
        document.querySelectorAll('.title__head').forEach(el => {
            el.style.marginBottom = '30px';
            el.style.textAlign = 'center';
        });
    }

    if (random === '1' || random === '3') {
        const wrapperRow = document.querySelector('.wrapper__content .row');
        if (wrapperRow) {
            if (wrapperRow.classList.contains('flex-row')) {
                document.querySelectorAll('.contentImage').forEach(el => {
                    el.style.clipPath = 'polygon(0 0, 86% 0%, 100% 100%, 14% 100%)';
                });
            } else if (wrapperRow.classList.contains('flex-row-reverse')) {
                document.querySelectorAll('.contentImage').forEach(el => {
                    el.style.clipPath = 'polygon(14% 0%, 100% 0%, 86% 100%, 0% 100%)';
                });
            }
        }

        document.querySelectorAll('.stst').forEach(el => {
            el.style.width = '50%';
            el.style.flex = '0 0 auto';
        });
    } else {
        document.querySelectorAll('.wrapper__gallery img').forEach(el => {
            el.style.opacity = '0.7';
        });
    }
});


    document.addEventListener("DOMContentLoaded", function () {
        let maps = getElementClass('#maps');
        function hasClass(element, className) {
            return element && element.classList.contains(className);
        }
    
        function getComputedFlexDirection(selector) {
            const element = document.querySelector(selector);
            return element ? window.getComputedStyle(element).getPropertyValue('flex-direction') : null;
        }
    
        const wrapperContentRow = document.querySelector('.wrapper__content .row');
        if (hasClass(wrapperContentRow, 'flex-column') || hasClass(wrapperContentRow, 'flex-column-reverse')) {
            wrapperContentRow.style.alignItems = 'center';
            wrapperContentRow.style.gap = '50px';
    
            document.querySelectorAll('.wrapper__content .row > div').forEach(el => {
                el.style.maxWidth = '70%';
            });
    
            document.querySelector('.wrapper__content').style.textAlign = 'center';
        }
    
        if (getComputedFlexDirection('.wrapper__stats .row') === 'column') {
            const firstChild = document.querySelector('.wrapper__stats .row > div:first-child');
            if (firstChild) {
                firstChild.style.width = '100%';
                firstChild.style.marginBottom = '40px';
            }
    
            document.querySelectorAll('.wrapper__stats h1').forEach(el => {
                el.style.textAlign = 'center';
            });
        }
    
        if (getComputedFlexDirection('.flexCount') === 'column-reverse') {
            const gallery = document.querySelector('.wrapper__gallery');
            if (gallery) {
                gallery.style.paddingTop = '0px';
            }
        }
    
        const wrapperContactRow = document.querySelector('.wrapper__contact .row');
        if (hasClass(wrapperContactRow, 'flex-column') || hasClass(wrapperContactRow, 'flex-column-reverse')) {
            wrapperContactRow.style.gap = '50px';
    
            document.querySelectorAll('.contact--box').forEach(el => {
                el.style.flexDirection = 'row';
                el.style.alignItems = 'center';
                el.style.justifyContent = 'center';
            });
    
            document.querySelectorAll('.contact--box > div').forEach(el => {
                el.style.width = '30%';
                el.style.alignItems = 'center';
            });
    
            const mapIframe = document.querySelector('.wrapper__contact iframe');
            if (mapIframe) {
                mapIframe.style.height = maps; 
            }
    
            document.querySelectorAll('.wrapper__contact h1').forEach(el => {
                el.style.display = 'none';
            });
        }
    });
    





});
