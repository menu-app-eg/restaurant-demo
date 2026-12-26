(function(){
  'use strict';
  var top = document.getElementById('top');
  if (top) {
    var onScroll = function(){ top.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, {rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('.card, .about-media, .visit-card').forEach(function(el){ io.observe(el); });
  }
})();
