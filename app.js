var userAnswers = {
  mood: null,
  genre: null,
  genreLabel: null,
  length: null,
  lengthLabel: null
}

var currentStep = 0
var allAnime    = []
var shownAnime  = []
var isSpinning  = false

window.addEventListener('load', function() {
  anime({
    targets: '#hero-eyebrow',
    opacity: [0, 1],
    translateY: [20, 0],
    duration: 800,
    easing: 'easeOutExpo'
  })

  anime({
    targets: '#hero-title',
    opacity: [0, 1],
    translateY: [40, 0],
    duration: 1000,
    easing: 'easeOutExpo',
    delay: 200
  })

  anime({
    targets: '#hero-sub',
    opacity: [0, 1],
    translateY: [20, 0],
    duration: 800,
    easing: 'easeOutExpo',
    delay: 400
  })

  anime({
    targets: '#quiz-wrapper',
    opacity: [0, 1],
    translateY: [30, 0],
    duration: 800,
    easing: 'easeOutExpo',
    delay: 600
  })
})

function pickOption(clickedButton) {
  var key = clickedButton.dataset.key
  var allOptions = document.querySelectorAll('.option-card[data-key="' + key + '"]')

  allOptions.forEach(function(btn) {
    btn.classList.remove('selected')
  })

  clickedButton.classList.add('selected')
  userAnswers[key] = clickedButton.dataset.val

  if (clickedButton.dataset.label) {
    userAnswers[key + 'Label'] = clickedButton.dataset.label
  }

  var nextBtn = document.getElementById('next-' + currentStep)
  if (nextBtn) nextBtn.disabled = false

  anime({
    targets: clickedButton,
    scale: [0.96, 1],
    duration: 300,
    easing: 'easeOutBack'
  })
}

function goNext() {
  if (currentStep >= 2) return

  document.getElementById('step-' + currentStep).classList.remove('visible')
  document.getElementById('dot-' + currentStep).classList.add('active')

  currentStep = currentStep + 1

  var nextStepEl = document.getElementById('step-' + currentStep)
  nextStepEl.classList.add('visible')

  anime({
    targets: nextStepEl,
    opacity: [0, 1],
    translateX: [30, 0],
    duration: 400,
    easing: 'easeOutCubic'
  })
}

function goBack() {
  if (currentStep <= 0) return

  document.getElementById('step-' + currentStep).classList.remove('visible')
  document.getElementById('dot-' + (currentStep - 1)).classList.remove('active')

  currentStep = currentStep - 1

  var prevStepEl = document.getElementById('step-' + currentStep)
  prevStepEl.classList.add('visible')

  anime({
    targets: prevStepEl,
    opacity: [0, 1],
    translateX: [-30, 0],
    duration: 400,
    easing: 'easeOutCubic'
  })
}

var dnaProfiles = {
  hyped:    { action: 90, romance: 20, mystery: 40, comedy: 60, drama: 50 },
  chill:    { action: 20, romance: 55, mystery: 30, comedy: 80, drama: 60 },
  dark:     { action: 45, romance: 25, mystery: 90, comedy: 20, drama: 85 },
  romantic: { action: 30, romance: 90, mystery: 45, comedy: 55, drama: 80 }
}

var dnaNames = {
  hyped:    ['Shonen Warrior', 'Battle Addict', 'Adrenaline Seeker'],
  chill:    ['Slice-of-Life Soul', 'Cozy Watcher', 'Peaceful Explorer'],
  dark:     ['Psychological Mastermind', 'Dark Aesthete', 'Cerebral Otaku'],
  romantic: ['Hopeless Romantic', 'Drama Devotee', 'Feelings Chaser']
}

function buildDNA() {
  if (!userAnswers.mood || !userAnswers.genre || !userAnswers.length) {
    showToast('Please answer all questions!')
    return
  }

  localStorage.setItem('otaku-dna', JSON.stringify(userAnswers))

  anime({
    targets: '#quiz-wrapper',
    opacity: [1, 0],
    translateY: [0, -20],
    duration: 400,
    easing: 'easeInCubic',
    complete: function() {
      document.getElementById('quiz-wrapper').style.display = 'none'

      var names = dnaNames[userAnswers.mood]
      var chosenName = names[Math.floor(Math.random() * names.length)]
      document.getElementById('dna-name').textContent = chosenName

      var tagsContainer = document.getElementById('dna-tags')
      tagsContainer.innerHTML =
        '<span class="tag tag-teal">'  + userAnswers.mood  + '</span>' +
        '<span class="tag tag-gold">'  + (userAnswers.genreLabel  || 'Mixed')      + '</span>' +
        '<span class="tag tag-red">'   + (userAnswers.lengthLabel || userAnswers.length) + '</span>'

      var matchScore = 72 + Math.floor(Math.random() * 27)
      document.getElementById('dna-section').style.display = 'block'

      anime({
        targets: '#dna-section',
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 700,
        easing: 'easeOutExpo',
        complete: function() {
          var profile = dnaProfiles[userAnswers.mood]
          animateBar('bar-action',  profile.action)
          animateBar('bar-romance', profile.romance)
          animateBar('bar-mystery', profile.mystery)
          animateBar('bar-comedy',  profile.comedy)
          animateBar('bar-drama',   profile.drama)

          var circumference = 213.6
          var targetOffset = circumference - (matchScore / 100) * circumference
          anime({
            targets: '#ring-arc',
            strokeDashoffset: [circumference, targetOffset],
            duration: 1400,
            easing: 'easeOutExpo',
            delay: 300
          })

          anime({
            targets: { value: 0 },
            value: matchScore,
            duration: 1200,
            easing: 'easeOutExpo',
            delay: 300,
            update: function(anim) {
              var current = Math.round(anim.animations[0].currentValue)
              document.getElementById('score-num').textContent = current + '%'
            }
          })
        }
      })

      fetchAnimeFromAPI()
    }
  })
}

function animateBar(id, targetPercent) {
  anime({
    targets: '#' + id,
    width: ['0%', targetPercent + '%'],
    duration: 1200,
    easing: 'easeOutExpo',
    delay: 400
  })
}

async function fetchAnimeFromAPI() {
  var genreId = userAnswers.genre
  var grid = document.getElementById('anime-grid')

  grid.innerHTML = '<div class="loader"><div class="spinner"></div> Fetching your matches...</div>'

  var sortOrder = (userAnswers.mood === 'hyped' || userAnswers.mood === 'dark') ? 'score' : 'popularity'
  var apiUrl = 'https://api.jikan.moe/v4/anime?genres=' + genreId + '&order_by=' + sortOrder + '&sort=desc&limit=20&sfw=true'

  try {
    var response = await fetch(apiUrl)
    var data = await response.json()
    var animeList = data.data || []
    var filtered = animeList

    if (userAnswers.length === 'movie') {
      filtered = animeList.filter(function(a) { return a.type === 'Movie' || (a.episodes && a.episodes <= 3); })
      if (filtered.length < 4) filtered = animeList
    } else if (userAnswers.length === 'short') {
      filtered = animeList.filter(function(a) { return a.episodes && a.episodes >= 10 && a.episodes <= 15; })
      if (filtered.length < 4) filtered = animeList
    } else if (userAnswers.length === 'long') {
      filtered = animeList.filter(function(a) { return a.episodes && a.episodes >= 50; })
      if (filtered.length < 4) filtered = animeList
    }

    var seen = new Set()
    filtered = filtered.filter(function(a) {
      if (seen.has(a.mal_id)) return false
      seen.add(a.mal_id)
      return true
    })

    allAnime   = filtered.slice(0, 18)
    shownAnime = [...allAnime]

    renderAnimeCards(shownAnime)

    document.getElementById('results-section').style.display = 'block'
    document.getElementById('slot-machine-section').style.display = 'block'
    anime({ targets: '#results-section', opacity: [0, 1], translateY: [30, 0], duration: 700, easing: 'easeOutExpo' })
    anime({ targets: '#slot-machine-section', opacity: [0, 1], translateY: [30, 0], duration: 700, easing: 'easeOutExpo', delay: 200 })

  } catch (error) {
    grid.innerHTML = '<div class="empty-state">😔<br>Something went wrong.</div>'
  }
}

function renderAnimeCards(list) {
  var grid = document.getElementById('anime-grid')
  var html = ''

  for (var i = 0; i < list.length; i++) {
    var a = list[i]
    var title = a.title || 'Unknown'
    var score = a.score ? a.score.toFixed(1) : 'N/A'
    var image = (a.images && a.images.jpg) ? a.images.jpg.large_image_url : ''
    var malLink = 'https://myanimelist.net/anime/' + a.mal_id
    var matchPct = (72 + Math.floor(Math.random() * 27)) + '%'

    html += '<div class="flip-card">' +
              '<div class="flip-card-inner">' +
                '<div class="card-front">' +
                  '<img src="' + image + '" alt="' + title + '">' +
                  '<span class="match-percent">' + matchPct + ' match</span>' +
                  '<div class="card-front-overlay">' +
                    '<div class="anime-name">' + title + '</div>' +
                    '<span class="anime-score-pill">★ ' + score + '</span>' +
                  '</div>' +
                '</div>' +
                '<div class="card-back">' +
                  '<div>' +
                    '<div class="back-anime-title">' + title + '</div>' +
                    '<p class="back-synopsis">' + (a.synopsis || 'No bio') + '</p>' +
                  '</div>' +
                  '<div><a class="mal-link" href="' + malLink + '" target="_blank">View on MAL</a></div>' +
                '</div>' +
              '</div>' +
            '</div>'
  }

  grid.innerHTML = html

  anime({
    targets: '.flip-card',
    opacity: [0, 1],
    translateY: [20, 0],
    duration: 500,
    delay: anime.stagger(60),
    easing: 'easeOutCubic'
  })
}

function applyFilter(type, clickedBtn) {
  document.querySelectorAll('.filter-btn').forEach(function(b) { b.classList.remove('active') })
  clickedBtn.classList.add('active')

  var sorted = [...allAnime]
  if (type === 'top') {
    sorted.sort(function(a, b) { return (b.score || 0) - (a.score || 0) })
  } else if (type === 'popular') {
    sorted.sort(function(a, b) { return (a.popularity || 9999) - (b.popularity || 9999) })
  }

  shownAnime = sorted
  renderAnimeCards(shownAnime)
}

function scrollToResults() {
  document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' })
}

function scrollToSlot() {
  document.getElementById('slot-machine-section').scrollIntoView({ behavior: 'smooth' })
}

function resetEverything() {
  userAnswers = { mood: null, genre: null, genreLabel: null, length: null, lengthLabel: null }
  currentStep = 0
  allAnime    = []
  shownAnime  = []
  localStorage.removeItem('otaku-dna')

  document.querySelectorAll('.option-card').forEach(function(b) { b.classList.remove('selected') })
  document.querySelectorAll('[id^="next-"]').forEach(function(b) { b.disabled = true })
  document.querySelectorAll('.progress-dot').forEach(function(d) { d.classList.remove('active') })

  document.querySelectorAll('.quiz-step').forEach(function(s) { s.classList.remove('visible') })
  document.getElementById('step-0').classList.add('visible')

  document.getElementById('dna-section').style.display = 'none'
  document.getElementById('results-section').style.display = 'none'
  document.getElementById('slot-machine-section').style.display = 'none'

  document.getElementById('slot-title').textContent = 'Ready?'
  document.getElementById('slot-meta').textContent = 'Click spin to find your destiny'
  document.getElementById('slot-img').src = 'https://images.unsplash.com/photo-1578632292335-df3abbb0d586?q=80&w=1000&auto=format&fit=crop'
  document.getElementById('slot-poster').classList.remove('winner')

  var qw = document.getElementById('quiz-wrapper')
  qw.style.display = 'block'
  anime({ targets: '#quiz-wrapper', opacity: [0, 1], duration: 500, easing: 'easeOutExpo' })

  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function showToast(message) {
  var toast = document.getElementById('toast')
  toast.textContent = message
  toast.classList.add('show')
  setTimeout(function() { toast.classList.remove('show') }, 3000)
}

async function spinSlotMachine() {
  if (isSpinning) return;
  if (shownAnime.length === 0) {
    showToast('No anime loaded yet!');
    return;
  }

  isSpinning = true;

  var titleEl  = document.getElementById('slot-title');
  var metaEl   = document.getElementById('slot-meta');
  var imgEl    = document.getElementById('slot-img');
  var posterEl = document.getElementById('slot-poster');

  posterEl.classList.remove('winner');

  var winner = shownAnime[Math.floor(Math.random() * shownAnime.length)];
  var allTitles = shownAnime.map(function(a) { return a.title; });

  var tickCount = 0;
  var ticker = setInterval(function() {
    titleEl.textContent = allTitles[tickCount % allTitles.length];
    tickCount++;
  }, 80);

  await waitMs(1500);
  clearInterval(ticker);

  titleEl.textContent = winner.title;
  metaEl.textContent  = '★ ' + (winner.score || '?') + ' · ' + (winner.episodes || '?') + ' eps · ' + (winner.year || '');

  var winnerImg = (winner.images && winner.images.jpg)
    ? (winner.images.jpg.large_image_url || winner.images.jpg.image_url)
    : '';
  imgEl.src = winnerImg;
  posterEl.classList.add('winner');

  anime({
    targets: '#slot-title',
    scale: [0.88, 1],
    duration: 500,
    easing: 'easeOutBack'
  });

  showToast('🎲 Fate chose: ' + winner.title.substring(0, 35));
  isSpinning = false;
}

function waitMs(ms) {
  return new Promise(function(resolve) {
    setTimeout(resolve, ms);
  });
}