(function(){
  // loader failsafe — exits even if a library fails
  var loader=document.getElementById('loader');
  function done(){ if(loader) loader.classList.add('done'); }
  window.addEventListener('load',function(){ setTimeout(done,500); });
  setTimeout(done,2200);

  if(!window.gsap){ document.querySelectorAll('.line>span').forEach(function(s){s.style.transform='none';}); return; }
  gsap.registerPlugin(ScrollTrigger);

  // Lenis — reference settings: wheelMultiplier 1, driven by GSAP ticker
  var lenis=null;
  if(window.Lenis){
    lenis=new Lenis({ wheelMultiplier:1, smoothWheel:true });
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(function(t){ lenis.raf(t*1000); });
    gsap.ticker.lagSmoothing(0);
  }
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href'); if(id.length<2) return;
      var el=document.querySelector(id); if(!el) return;
      e.preventDefault();
      if(lenis) lenis.scrollTo(el,{offset:-70}); else el.scrollIntoView({behavior:'smooth'});
    });
  });

  var EASE='expo.out';
  // hero intro — line-mask rise, custom carnilove.out feel via expo
  gsap.from('.hero-title .line>span',{yPercent:120,duration:1.1,ease:EASE,stagger:.12,delay:.55});
  gsap.from('.hero-eyebrow,.hero-intro,.hero-choices',{y:34,opacity:0,duration:.86,ease:'power2.out',stagger:.1,delay:.95});
  gsap.from('.hero-mid img',{yPercent:14,opacity:0,duration:1.3,ease:EASE,delay:.4});

  // hero layered parallax — each layer moves at its own speed on scrub
  document.querySelectorAll('.hero-layer').forEach(function(l){
    var s=parseFloat(l.getAttribute('data-speed')||'0.3');
    gsap.to(l,{yPercent:s*38,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  });
  gsap.to('.hero-content',{yPercent:-10,opacity:.25,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

  // manifesto headings — line-mask reveal per section
  document.querySelectorAll('.manifesto .big-head .line>span, .help-head .line>span').forEach(function(s){
    gsap.from(s,{yPercent:120,duration:1,ease:EASE,scrollTrigger:{trigger:s,start:'top 88%'}});
  });
  // manifesto copy fade-rise (each section its own trigger)
  document.querySelectorAll('.manifesto-text .kicker, .manifesto-text .body-copy, .manifesto-text .text-link').forEach(function(el){
    gsap.from(el,{y:30,opacity:0,duration:.66,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 90%'}});
  });
  // photos — continuous parallax inside their frames + inner scale settle
  document.querySelectorAll('.ph').forEach(function(ph){
    var amt=parseFloat(ph.getAttribute('data-para')||'8');
    gsap.fromTo(ph,{yPercent:-amt},{yPercent:amt,ease:'none',scrollTrigger:{trigger:ph.closest('.manifesto'),start:'top bottom',end:'bottom top',scrub:true}});
    gsap.from(ph.querySelector('img'),{scale:1.3,duration:1.2,ease:EASE,scrollTrigger:{trigger:ph,start:'top 92%'}});
  });

  // stories — head slide + rows stagger in
  gsap.from('.stories-head span',{xPercent:-4,opacity:0,duration:.86,ease:EASE,stagger:.12,scrollTrigger:{trigger:'.stories-head',start:'top 85%'}});
  gsap.from('.story-row',{y:44,opacity:0,duration:.66,ease:'power2.out',stagger:.09,scrollTrigger:{trigger:'.story-list',start:'top 88%'}});

  // help CTA rise
  gsap.from('.help-eyebrow,.help-copy,.help-actions,.help-note',{y:30,opacity:0,duration:.7,ease:'power2.out',stagger:.09,scrollTrigger:{trigger:'.help',start:'top 75%'}});
  // footer giant wordmark drifts up
  gsap.from('.footer-giant',{yPercent:46,ease:'none',scrollTrigger:{trigger:'.site-footer',start:'top bottom',end:'bottom bottom',scrub:true}});
})();
