// Fungsi Navigasi Halaman
function nextPage(pageNumber) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.classList.remove('active'));
  
  const targetPage = document.getElementById(`page${pageNumber}`);
  if (targetPage) {
    targetPage.classList.add('active');
  }

  // Jika masuk ke Page 4, mulai game balon
  if (pageNumber === 4) {
    startGame();
  }
}

// Validasi Nama di Page 1
function checkName() {
  const input = document.getElementById('nameInput').value.trim();
  const errorMsg = document.getElementById('errorMsg');
  
  // Mencocokkan nama tepat tanpa membedakan huruf besar/kecil
  if (input.toLowerCase() === "nazira ajeng irfana putri") {
    errorMsg.style.display = "none";
    nextPage(2);
  } else {
    errorMsg.style.display = "block";
  }
}

// Buka Surat di Page 2
function openLetter() {
  document.getElementById('envelopeIcon').style.display = 'none';
  document.getElementById('letterContent').style.display = 'block';
}

// Permainan Balon (Page 4)
let score = 0;
let gameInterval;

function startGame() {
  score = 0;
  document.getElementById('score').innerText = score;
  document.getElementById('gameSuccess').style.display = 'none';
  document.getElementById('gameContainer').style.display = 'block';
  document.getElementById('gameContainer').innerHTML = '';
  
  gameInterval = setInterval(createBalloon, 700);
}

function createBalloon() {
  if (score >= 10) {
    clearInterval(gameInterval);
    return;
  }

  const container = document.getElementById('gameContainer');
  const balloon = document.createElement('div');
  balloon.classList.add('balloon');

  // Variasi Warna Balon Romantis
  const colors = ['#ff4757', '#ff6b81', '#ffa502', '#ff781e', '#e84393', '#fd79a8'];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  balloon.style.backgroundColor = randomColor;

  // Posisi Horizontal Acak
  const randomX = Math.random() * (container.clientWidth - 50);
  balloon.style.left = `${randomX}px`;

  // Event Klik Balon
  balloon.addEventListener('click', function() {
    score++;
    document.getElementById('score').innerText = score;
    balloon.remove();

    if (score >= 10) {
      clearInterval(gameInterval);
      document.getElementById('gameContainer').style.display = 'none';
      document.getElementById('gameSuccess').style.display = 'block';
    }
  });

  container.appendChild(balloon);

  // Hapus balon otomatis saat mencapai atas
  setTimeout(() => {
    if (balloon.parentNode) {
      balloon.remove();
    }
  }, 3500);
}

// Animasi Love Terbang dari Bawah ke Atas
function createHeart() {
  const heartsContainer = document.getElementById('heartsContainer');
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.innerHTML = '❤️';
  
  heart.style.left = Math.random() * 100 + 'vw';
  
  const duration = Math.random() * 3 + 3; // 3 sampai 6 detik
  heart.style.animationDuration = duration + 's';
  
  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

// Membuat hati secara berkala
setInterval(createHeart, 300);