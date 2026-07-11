/* ==========================================================================
   BEYOND THE CURTAIN — script.js
   All site interactivity: data rendering, filters, countdown, forms, etc.
   ========================================================================== */

$(function () {

  /* ---------------------------------------------------------------------
     0. LOADER
  --------------------------------------------------------------------- */
  setTimeout(function () {
    $('#loader').addClass('loaded');
  }, 1600);

  $('#yearNow').text(new Date().getFullYear());

  /* ---------------------------------------------------------------------
     1. SHOWS DATA  (single source of truth for Shows + Featured)
  --------------------------------------------------------------------- */
  const shows = [
    {
      title: "Taj Mahal Ke Ansoo",
      category: "urdu",
      catLabel: "Urdu Drama",
      date: "15 Aug 2026",
      venue: "Royal Grand Hall",
      desc: "An epic period drama of love and loss set against the grandeur of Mughal history, staged with a live orchestra.",
      img: "website pics/anso.jpg",
      featured: true
    },
    {
      title: "Lal Kaaghaz",
      category: "hindi",
      catLabel: "Hindi Drama",
      date: "19 Jul 2026",
      venue: "Studio Black Box",
      desc: "A gripping courtroom drama exploring truth, memory and justice through three generations of one family.",
      img: "website pics/lal.jpg",
      featured: true
    },
    {
      title: "Shakespeare Under Stars",
      category: "english",
      catLabel: "English Classic",
      date: "03 Aug 2026",
      venue: "Open-Air Amphitheatre",
      desc: "A modern staging of Shakespeare's greatest soliloquies performed beneath the open night sky.",
      img: "website pics/star.jpg",
      featured: true
    },
    {
      title: "Mirza Sahiban",
      category: "urdu",
      catLabel: "Urdu Folklore",
      date: "27 Jul 2026",
      venue: "Gulistan Hall",
      desc: "The timeless Punjabi folk romance reimagined through classical Urdu verse and live qawwali.",
      img: "website pics/mirza.jpg",
      featured: false
    },
    {
      title: "Rangmanch Ki Awaaz",
      category: "hindi",
      catLabel: "Hindi Folk",
      date: "10 Sep 2026",
      venue: "Rangmanch Hall",
      desc: "A vibrant celebration of Hindi folk theatre traditions told through music, dance and satire.",
      img: "website pics/rangmanch.jpg",
      featured: false
    },
    {
      title: "A Midsummer Reverie",
      category: "english",
      catLabel: "English Comedy",
      date: "22 Sep 2026",
      venue: "Chamber Theatre",
      desc: "A whimsical contemporary retelling of Shakespeare's beloved comedy of mistaken identities.",
      img: "website pics/mid.jpg",
      featured: false
    },
    {
      title: "Khwabon Ka Shehr",
      category: "urdu",
      catLabel: "Urdu Contemporary",
      date: "05 Oct 2026",
      venue: "Royal Grand Hall",
      desc: "A poetic contemporary drama following a young poet navigating love and ambition in a city of dreams.",
      img: "website pics/shehr.jpg",
      featured: false
    },
    {
      title: "Anhonee Raat",
      category: "hindi",
      catLabel: "Hindi Thriller",
      date: "18 Oct 2026",
      venue: "Studio Black Box",
      desc: "A tense psychological thriller unfolding in real time over one unforgettable night.",
      img: "website pics/raat.jpg",
      featured: false
    },
    {
      title: "Glass Menagerie Revisited",
      category: "english",
      catLabel: "English Drama",
      date: "02 Nov 2026",
      venue: "Chamber Theatre",
      desc: "A bold, modern-dress revival of the American theatre classic about memory and longing.",
      img: "website pics/glass.jpg",
      featured: false
    },
    {
    title: "Raqs-e-Khayal",
    category: "urdu",
    catLabel: "Urdu Musical",
    date: "15 Nov 2026",
    venue: "Royal Grand Hall",
    desc: "A musical journey exploring dreams, hope, and human emotions through poetry and dance.",
    img: "website pics/raqs.jpg",
    featured: false
},
{
    title: "The Silent Witness",
    category: "english",
    catLabel: "English Mystery",
    date: "22 Nov 2026",
    venue: "Studio Black Box",
    desc: "A gripping courtroom mystery where every witness hides a dangerous secret.",
    img: "website pics/witness.jpg",
    featured: false
},
{
    title: "Safar",
    category: "urdu",
    catLabel: "Urdu Family Drama",
    date: "01 Dec 2026",
    venue: "Chamber Theatre",
    desc: "A touching story of family, sacrifice, and finding hope after loss.",
    img: "website pics/safar.jpg",
    featured: false
},
{
    title: "Dark Shadows",
    category: "english",
    catLabel: "English Horror",
    date: "10 Dec 2026",
    venue: "Studio Black Box",
    desc: "An abandoned mansion reveals terrifying secrets hidden for decades.",
    img: "website pics/shadows.jpg",
    featured: false
},
{
    title: "Dil Ki Awaz",
    category: "urdu",
    catLabel: "Urdu Romance",
    date: "18 Dec 2026",
    venue: "Royal Grand Hall",
    desc: "A heartfelt love story filled with unforgettable emotions and difficult choices.",
    img: "website pics/dil.jpg",
    featured: false
},
{
    title: "The Last Letter",
    category: "english",
    catLabel: "English Drama",
    date: "05 Jan 2027",
    venue: "Chamber Theatre",
    desc: "A forgotten letter changes the lives of three strangers forever.the letter is love          ",
    img: "website pics/letter.jpg",
    featured: false
},
{
    title: "Khoobsurat Khwab",
    category: "urdu",
    catLabel: "Urdu Inspirational",
    date: "12 Jan 2027",
    venue: "Royal Grand Hall",
    desc: "A young artist struggles to achieve her dreams despite countless obstacles.",
    img: "website pics/khwab.jpg",
    featured: false
},
{
    title: "Broken Masks",
    category: "english",
    catLabel: "English Thriller",
    date: "20 Jan 2027",
    venue: "Studio Black Box",
    desc: "A psychological thriller where nothing is as it first appears.",
    img: "website pics/masks.jpg",
    featured: false
},
{
    title: "Anjaan Chehra",
    category: "urdu",
    catLabel: "Urdu Mystery",
    date: "30 Jan 2027",
    venue: "Chamber Theatre",
    desc: "A mysterious stranger changes the destiny of an entire village.",
    img: "website pics/anjaan.jpg",
    featured: false
},
{
    title: "Beyond Time",
    category: "english",
    catLabel: "English Sci-Fi",
    date: "08 Feb 2027",
    venue: "Royal Grand Hall",
    desc: "A science fiction adventure exploring time travel and human destiny.",
    img: "website pics/time.jpg",
    featured: false
},
{
    title: "Zindagi Ke Rang",
    category: "hindi",
    catLabel: "Hindi Family Drama",
    date: "28 Feb 2027",
    venue: "Chamber Theatre",
    desc: "A heartwarming family story about relationships, dreams, and second chances.",
    img: "website pics/zindagi.jpg",
    featured: false
},
{
    title: "Parchhaiyaan",
    category: "hindi",
    catLabel: "Hindi Mystery",
    date: "12 Mar 2027",
    venue: "Studio Black Box",
    desc: "A suspense-filled drama where every shadow hides an unexpected truth.",
    img: "website pics/parchhaiyaan.jpg",
    featured: false
},
{
    title: "Adhoori Kahani",
    category: "hindi",
    catLabel: "Hindi Romance",
    date: "26 Mar 2027",
    venue: "Royal Grand Hall",
    desc: "A touching romantic tale of two souls separated by fate but united by destiny.",
    img: "website pics/adhoori.jpg",
    featured: false
},
{
    title: "Naya Savera",
    category: "hindi",
    catLabel: "Hindi Inspirational",
    date: "10 Apr 2027",
    venue: "Chamber Theatre",
    desc: "An inspiring journey of courage, hope, and believing in new beginnings.",
    img: "website pics/savera.jpg",
    featured: false
},
{
    title: "Antim Faisla",
    category: "hindi",
    catLabel: "Hindi Thriller",
    date: "24 Apr 2027",
    venue: "Studio Black Box",
    desc: "A gripping courtroom thriller where one final decision changes everything.",
    img: "website pics/faisla.jpg",
    featured: false
},
  ];

  function ticketCard(s) {
    return `
    <div class="col-md-6 col-lg-4 show-item" data-cat="${s.category}">
      <div class="ticket-card reveal">
        <div class="ticket-img">
          <img src="${s.img}" alt="${s.title}">
          <span class="ticket-cat">${s.catLabel}</span>
        </div>
        <div class="ticket-stub">
          <h5 class="ticket-title">${s.title}</h5>
          <div class="ticket-meta">
            <span><i class="fa-solid fa-calendar-days"></i>${s.date}</span>
            <span><i class="fa-solid fa-location-dot"></i>${s.venue}</span>
          </div>
          <p class="ticket-desc">${s.desc}</p>
          <button class="btn-gold w-100 book-ticket-btn" data-bs-toggle="modal" data-bs-target="#bookModal" data-show="${s.title}">
            <i class="fa-solid fa-ticket me-2"></i>Book Ticket
          </button>
        </div>
      </div>
    </div>`;
  }

  // Render full shows grid
  const $showsGrid = $('#showsGrid');
  shows.forEach(s => $showsGrid.append(ticketCard(s)));

  // Render featured shows on home (first 3 featured)
  const $featuredRow = $('#featuredShowsRow');
  shows.filter(s => s.featured).forEach(s => $featuredRow.append(ticketCard(s)));

  // Filtering for shows
  $('.filter-bar').first().on('click', '.filter-btn', function () {
    const filter = $(this).data('filter');
    $(this).siblings().removeClass('active');
    $(this).addClass('active');
    if (filter === 'all') {
      $('.show-item').fadeIn(300);
    } else {
      $('.show-item').each(function () {
        if ($(this).data('cat') === filter) {
          $(this).fadeIn(300);
        } else {
          $(this).fadeOut(200);
        }
      });
    }
  });

  /* ---------------------------------------------------------------------
     2. BOOK TICKET MODAL
  --------------------------------------------------------------------- */
  $(document).on('click', '[data-bs-target="#bookModal"]', function () {
    const showName = $(this).data('show') || 'Selected Show';
    $('#modalShowName').text(showName);
    $('#bookSuccess').hide();
    $('#bookForm')[0].reset();
    $('#bookForm').removeClass('was-validated');
  });

  $('#confirmBookBtn').on('click', function () {
    const form = document.getElementById('bookForm');
    if (form.checkValidity() === false) {
      form.classList.add('was-validated');
      return;
    }
    $('#bookSuccess').slideDown(250);
    setTimeout(() => { $('#bookModal').modal('hide'); }, 1800);
  });

  /* ---------------------------------------------------------------------
     3. COUNTDOWN TIMER
  --------------------------------------------------------------------- */
  const $countdown = $('#countdownTimer');
  const targetDate = new Date($countdown.data('target')).getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    let diff = targetDate - now;
    if (diff < 0) diff = 0;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    $('#cd-days').text(String(days).padStart(2, '0'));
    $('#cd-hours').text(String(hours).padStart(2, '0'));
    $('#cd-mins').text(String(mins).padStart(2, '0'));
    $('#cd-secs').text(String(secs).padStart(2, '0'));
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ---------------------------------------------------------------------
     4. TESTIMONIALS (Theatre Speaks) — built as Bootstrap carousel
  --------------------------------------------------------------------- */
  const testimonials = [
    { name: "Ayesha Khan", role: "Season Pass Holder", rating: 5, text: "Every visit to Beyond The Curtain feels like stepping into another century. The Urdu productions especially are staged with such heart.", img: "https://placehold.co/100x100/cfa237/1a1014?text=AK" },
    { name: "Rohan Verma", role: "First-Time Visitor", rating: 5, text: "I came for one Hindi play and left a lifelong patron. The Studio Black Box made the story feel like it was happening to me.", img: "https://placehold.co/100x100/cfa237/1a1014?text=RV" },
    { name: "Emily Carter", role: "Theatre Critic", rating: 4, text: "Shakespeare Under Stars is, without exaggeration, the most atmospheric outdoor production I have reviewed this year.", img: "https://placehold.co/100x100/cfa237/1a1014?text=EC" },
    { name: "Farhan Ali", role: "Drama School Alumnus", rating: 5, text: "The Royal Grand Hall's acoustics and the cast's discipline made Taj Mahal Ke Ansoo unforgettable from the first scene.", img: "https://placehold.co/100x100/cfa237/1a1014?text=FA" }
  ];

  const $tInner = $('#testimonialInner');
  const $tIndicators = $('#testimonialIndicators');

  testimonials.forEach((t, i) => {
    const stars = '<i class="fa-solid fa-star"></i>'.repeat(t.rating) + '<i class="fa-regular fa-star"></i>'.repeat(5 - t.rating);
    $tInner.append(`
      <div class="carousel-item ${i === 0 ? 'active' : ''}">
        <i class="fa-solid fa-quote-left quote-icon"></i>
        <p class="testimonial-text">"${t.text}"</p>
        <div class="testimonial-stars">${stars}</div>
        <div class="testimonial-author">
          <img src="${t.img}" alt="${t.name}">
          <div class="text-start">
            <h6>${t.name}</h6>
            <span>${t.role}</span>
          </div>
        </div>
      </div>`);
    $tIndicators.append(`<button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="${i}" class="${i === 0 ? 'active' : ''}"></button>`);
  });

  /* ---------------------------------------------------------------------
     5. ARTIST GALLERY
  --------------------------------------------------------------------- */
  const artists = [

    { name: "Sana Mirza", role: "Lead Actor", cat: "actor", img: "website pics/sana.jpg" },
    { name: "Imran Qureshi", role: "Lead Actor", cat: "actor", img: "website pics/imran.jpg" },
    { name: "Neha Joshi", role: "Stage Director", cat: "director", img: "website pics/neha.jpg" },
    { name: "Daniel Brooks", role: "Lighting Designer", cat: "designer", img: "website pics/daniel.jpg" },
    { name: "Hira Sheikh", role: "Supporting Actor", cat: "actor", img: "website pics/hira.jpg" },
    { name: "Rajesh Kumar", role: "Artistic Director", cat: "director", img: "website pics/rajesh.jpg" },
    { name: "Ayesha Noor", role: "Costume Designer", cat: "designer", img: "website pics/ayesha.jpg" },
    { name: "Tariq Mehmood", role: "Lead Actor", cat: "actor", img: "website pics/tariq.jpg" }
  ];

  const $galleryGrid = $('#galleryGrid');
  artists.forEach(a => {
    $galleryGrid.append(`
      <div class="col-sm-6 col-lg-3 gallery-entry" data-cat="${a.cat}">
        <div class="gallery-item reveal">
          <img src="${a.img}" alt="${a.name}">
          <div class="gallery-overlay">
            <h5>${a.name}</h5>
            <span>${a.role}</span>
            <div class="social-mini">
              <a href="https://r.search.yahoo.com/_ylt=Awr90eNhh0VqiwIAM_ZXNyoA;_ylu=Y29sbwNncTEEcG9zAzEEdnRpZAMEc2VjA3Ny/RV=2/RE=1784151137/RO=10/RU=https%3a%2f%2fwww.instagram.com%2f/RK=2/RS=fNH63mVOcDQaDbA4FOqdbKLm2rQ-"><i class="fa-brands fa-instagram"></i></a>
              <a href="https://r.search.yahoo.com/_ylt=Awr90eOTh0VqegIAEytXNyoA;_ylu=Y29sbwNncTEEcG9zAzEEdnRpZAMEc2VjA3Ny/RV=2/RE=1784151187/RO=10/RU=https%3a%2f%2fwww.facebook.com%2f/RK=2/RS=.fHtRZots1eRjaH2b4cypDUVs3Y-"><i class="fa-brands fa-facebook-f"></i></a>
            </div>
          </div>
        </div>
      </div>`);
  });

  $('.filter-bar').eq(1).on('click', '.filter-btn', function () {
    const filter = $(this).data('gfilter');
    $(this).siblings().removeClass('active');
    $(this).addClass('active');
    if (filter === 'all') {
      $('.gallery-entry').fadeIn(300);
    } else {
      $('.gallery-entry').each(function () {
        if ($(this).data('cat') === filter) { $(this).fadeIn(300); }
        else { $(this).fadeOut(200); }
      });
    }
  });

  /* ---------------------------------------------------------------------
     6. NAVBAR — sticky shrink + active link on scroll
  --------------------------------------------------------------------- */
  $(window).on('scroll', function () {
    if ($(window).scrollTop() > 60) {
      $('#mainNav').addClass('scrolled');
    } else {
      $('#mainNav').removeClass('scrolled');
    }
    toggleScrollTopBtn();
    revealOnScroll();
    setActiveNav();
  });

  function setActiveNav() {
    const scrollPos = $(window).scrollTop() + 120;
    $('section[id], header[id]').each(function () {
      const top = $(this).offset().top;
      const bottom = top + $(this).outerHeight();
      const id = $(this).attr('id');
      if (scrollPos >= top && scrollPos < bottom) {
        $('.navbar .nav-link').removeClass('active');
        $(`.navbar .nav-link[href="#${id}"]`).addClass('active');
      }
    });
  }

  /* Collapse mobile menu after clicking a link, but keep dropdown toggles open */
  $('.navbar .nav-link').on('click', function () {
    const $this = $(this);
    const $menu = $('#navMenu');
    if ($this.hasClass('dropdown-toggle')) {
      return;
    }
    if ($menu.hasClass('show')) {
      $menu.collapse('hide');
    }
  });

  /* ---------------------------------------------------------------------
     7. SCROLL TO TOP
  --------------------------------------------------------------------- */
  function toggleScrollTopBtn() {
    if ($(window).scrollTop() > 400) {
      $('#scrollTop').addClass('show');
    } else {
      $('#scrollTop').removeClass('show');
    }
  }
  $('#scrollTop').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 600);
  });

  /* ---------------------------------------------------------------------
     8. REVEAL ON SCROLL (simple fade/slide-up animation)
  --------------------------------------------------------------------- */
  function revealOnScroll() {
    const winBottom = $(window).scrollTop() + $(window).height();
    $('.reveal').each(function () {
      if (!$(this).hasClass('in') && $(this).offset().top < winBottom - 80) {
        $(this).addClass('in');
      }
    });
  }
  revealOnScroll(); // initial pass (also catches items injected above)
  setTimeout(revealOnScroll, 300);

  /* ---------------------------------------------------------------------
     9. ANIMATED STAT COUNTERS (hero + stat strip)
  --------------------------------------------------------------------- */
  let countersStarted = false;
  function animateCounters() {
    $('.num, .stat-num').each(function () {
      const $this = $(this);
      const target = parseInt($this.attr('data-count'), 10) || 0;
      $({ val: 0 }).animate({ val: target }, {
        duration: 1800,
        easing: 'swing',
        step: function () {
          $this.text(Math.floor(this.val).toLocaleString());
        },
        complete: function () {
          $this.text(target.toLocaleString());
        }
      });
    });
  }
  // Trigger once stat strip enters viewport
  function checkCounters() {
    const $strip = $('.stat-strip');
    if (!countersStarted && $strip.length && $(window).scrollTop() + $(window).height() > $strip.offset().top + 50) {
      countersStarted = true;
      animateCounters();
    }
  }
  $(window).on('scroll', checkCounters);
  checkCounters();

  /* ---------------------------------------------------------------------
     10. RATING STARS (Feedback form)
  --------------------------------------------------------------------- */
  $('#ratingStars i').on('click', function () {
    const val = $(this).data('star');
    $('#ratingValue').val(val);
    $('#ratingStars').data('value', val);
    $('#ratingStars i').each(function () {
      $(this).toggleClass('active', $(this).data('star') <= val);
    });
  });

  /* ---------------------------------------------------------------------
     11. FORM VALIDATION (Bootstrap custom validation pattern)
  --------------------------------------------------------------------- */
  function bindFormValidation(formId, successId, extraCheck) {
    const form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      e.stopPropagation();
      let valid = form.checkValidity();
      if (extraCheck && !extraCheck()) valid = false;
      form.classList.add('was-validated');
      if (valid) {
        $('#' + successId).slideDown(250);
        setTimeout(() => {
          form.reset();
          form.classList.remove('was-validated');
          $('#ratingStars i').removeClass('active');
        }, 2200);
      }
    });
  }

  bindFormValidation('feedbackForm', 'feedbackSuccess', function () {
    return parseInt($('#ratingValue').val(), 10) > 0;
  });
  bindFormValidation('queryForm', 'querySuccess');
  bindFormValidation('contactForm', 'contactSuccess');

  $('#newsletterForm').on('submit', function (e) {
    e.preventDefault();
    const $input = $(this).find('input');
    if ($input.val().trim() !== '') {
      $input.val('Subscribed! Thank you.');
      setTimeout(() => { $input.val(''); }, 2500);
    }
  });

  /* ---------------------------------------------------------------------
     12. SMOOTH SCROLL for in-page anchor links
  --------------------------------------------------------------------- */
  $('a[href^="#"]').on('click', function (e) {
    const $this = $(this);
    const target = $this.attr('href');
    if (target === '#' || $this.is('[data-bs-toggle="dropdown"]')) {
      return;
    }
    if (target.length > 1 && $(target).length) {
      e.preventDefault();
      $('html, body').animate({ scrollTop: $(target).offset().top - 80 }, 700);
    }
  });

});