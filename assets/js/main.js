/* ============================================================
   4. HISTORY + SMOKE — the router
   One page. The frame never reloads; only the stage swaps.
   pushState keeps Back / Forward / bookmarks honest.
   ============================================================ */
(function(){
  "use strict";

  var VIEWS = ["portal", "it", "philosophy", "magic"];
  var smoke   = document.getElementById("smoke");
  var turb    = document.getElementById("smoke-turb");
  var reduce  = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var current = "portal";
  var busy    = false;

  function isView(id){ return VIEWS.indexOf(id) !== -1; }

  function showView(id){
    VIEWS.forEach(function(v){
      var el = document.getElementById("view-" + v);
      var on = (v === id);
      el.classList.toggle("active", on);
      el.hidden = !on;
    });
    document.querySelectorAll("[data-nav]").forEach(function(btn){
      if (btn.classList.contains("gate")) {
        if (btn.getAttribute("data-nav") === id) btn.setAttribute("aria-current", "page");
        else btn.removeAttribute("aria-current");
      }
    });
    var active = document.getElementById("view-" + id);
    document.title = active.getAttribute("data-title");
    current = id;
    window.scrollTo(0, 0);
    var h = active.querySelector("h2");
    if (h) h.focus({ preventScroll:true });
  }

  /* Stir the turbulence while the cloud crosses — the smoke boils. */
  var stirTimer = null;
  function stir(on){
    if (!turb) return;
    if (on && !reduce){
      var seed = 7;
      stirTimer = setInterval(function(){
        seed = (seed + 3) % 97;
        turb.setAttribute("seed", seed);
      }, 110);
    } else {
      clearInterval(stirTimer); stirTimer = null;
    }
  }

  function navigate(id, push){
    if (!isView(id) || busy) return;
    if (id === current){ window.scrollTo(0,0); return; }
    if (push){
      try { history.pushState({ view:id }, "", "#" + id); }
      catch(e){ location.hash = id; }
    }
    if (reduce){ showView(id); return; }

    busy = true;
    smoke.style.visibility = "visible";
    smoke.classList.remove("engulf");
    void smoke.offsetWidth;              /* restart the animation cleanly */
    smoke.classList.add("engulf");
    stir(true);
    setTimeout(function(){ showView(id); }, 680);   /* stage is fully covered */
    setTimeout(function(){
      smoke.classList.remove("engulf");
      smoke.style.visibility = "hidden";
      stir(false);
      busy = false;
    }, 1560);
  }

  /* Gate controls — both the rail dials and the big entrance gates */
  document.querySelectorAll("[data-nav]").forEach(function(btn){
    btn.addEventListener("click", function(){ navigate(btn.getAttribute("data-nav"), true); });
  });

  /* The browser's own history, honored */
  window.addEventListener("popstate", function(e){
    var id = (e.state && e.state.view) || (location.hash || "").replace("#","");
    navigate(isView(id) ? id : "portal", false);
  });

  document.getElementById("btn-back").addEventListener("click", function(){ history.back(); });
  document.getElementById("btn-fwd").addEventListener("click", function(){ history.forward(); });

  /* Arrive where the URL says to arrive (deep links / refresh) */
  var start = (location.hash || "").replace("#","");
  if (isView(start) && start !== "portal"){
    showView(start);
    try { history.replaceState({ view:start }, "", "#" + start); } catch(e){}
  } else {
    try { history.replaceState({ view:"portal" }, "", location.pathname + location.search); } catch(e){}
  }

  /* ---- Magic: the five pips ---- */
  var COLORS = {
    w: { name:"White — Peace through order",      text:"Structure, law, and the good of the whole over the wants of the one. White builds walls, heals wounds, and wins by making the battlefield fair — on its terms." },
    u: { name:"Blue — Perfection through knowledge", text:"Study, logic, and control of information. Blue believes anything can be improved with enough understanding — and would rather counter the spell than fight the creature." },
    b: { name:"Black — Power through ambition",   text:"Self-determination at any price. Black is the pragmatist of the wheel: no cost too great, no tool off the table, no illusions about what winning requires." },
    r: { name:"Red — Freedom through action",     text:"Emotion, impulse, and fire. Red acts first and philosophizes later — chaos to its enemies, honesty to itself." },
    g: { name:"Green — Harmony through acceptance", text:"Nature, growth, and the wisdom of what already works. Green doesn't fight the order of things; it becomes the biggest expression of it." }
  };
  var readout = document.getElementById("pip-readout");
  document.querySelectorAll(".pip").forEach(function(pip){
    pip.addEventListener("click", function(){
      document.querySelectorAll(".pip").forEach(function(p){ p.setAttribute("aria-pressed","false"); });
      pip.setAttribute("aria-pressed","true");
      var c = COLORS[pip.getAttribute("data-color")];
      readout.innerHTML = "";
      var h = document.createElement("h4"); h.textContent = c.name;
      var p = document.createElement("p");  p.textContent = c.text;
      readout.appendChild(h); readout.appendChild(p);
    });
  });
})();
