//-----------------------------Gallery-------------------------------------------------
//-------------------------------------------------------------------------------------

// Links das imagens da galeria divididos por jogo
const imageGallery = [
  "IMG/gallery/Game1.1.jpg",
  "IMG/gallery/Game1.2.jpg",
  "IMG/gallery/Game1.3.jpg",
  "IMG/gallery/Game1.4.jpg",
  "IMG/gallery/Game1.5.jpg",

  "IMG/gallery/Game2.1.jpg",
  "IMG/gallery/Game2.2.jpg",
  "IMG/gallery/Game2.3.jpg",
  "IMG/gallery/Game2.4.jpg",
  "IMG/gallery/Game2.5.jpg",

  "IMG/gallery/Game3.1.jpg",
  "IMG/gallery/Game3.2.jpg",
  "IMG/gallery/Game3.3.jpg",
  "IMG/gallery/Game3.4.jpg",
  "IMG/gallery/Game3.5.jpg"
];

let indexGallery = 0; // Indice da imagem da galeria que esta na tela 
let galleryTimer; // Tempo de transição das imagens da galeria
let resetGalleryTimer; // Tempo pra resetar a transição das imagens da galeria


// Atualiza a imagem no DOM aplicando efeito de fade-out e fade-in
const changeImageGallery = () => {

  const elementoIMG = document.querySelector("#gallery-banner");

  elementoIMG.style.opacity = 0;

  setTimeout(() => {
    // Garante que sempre haverá uma imagem no DOM
    if (indexGallery >= imageGallery.length) { indexGallery = 0; }
    if (indexGallery < 0) { indexGallery = imageGallery.length - 1; }

    elementoIMG.src = imageGallery[indexGallery];
    elementoIMG.style.opacity = 1;
  }, 500);
}

// A cada 5 segundos atualiza a imagem no DOM
const autoChangeImageGallery = () => {
  galleryTimer = setInterval(() => {
    changeImageGallery();
    indexGallery++;
  }, 5000);
}

// Inicia a passagem a automatica
autoChangeImageGallery();

// Após 10 segundos sem intereção, ele volta a passar as imagens automaticamente
const resetAutoChangeGallery = () => {
  clearTimeout(resetGalleryTimer);
  resetGalleryTimer = setTimeout(() => {
    autoChangeImageGallery(); // Reativa a passagem automatica de imagens da galeria
  }, 5000);
}

// Gerencia a escolhado do usuário de passar ou não as imagens
const clickChangeImageGallery = (event) => {

  const btnGallery = event.target.closest(".btn-gallery");
  // Garante que um botão válido foi clicado
  if (!btnGallery)
    return;

  clearInterval(galleryTimer);

  if (btnGallery.id === "btnGalleryBack") { indexGallery--; }
  if (btnGallery.id === "btnGalleryForward") { indexGallery++; }

  changeImageGallery(); // Atualizar a imagem
  resetAutoChangeGallery(); // Ativa a contagem de inatividade de 10 segundos
}

// Adiciona o eventa a página
document.querySelector("#gallery-content").addEventListener("click", clickChangeImageGallery);

//-------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------




//-----------------------------Menu-Mobile---------------------------------------------
const startMenuMobile = () => {

  const btnMenuMobile = document.getElementById("menu-mobile");
  const menu = document.getElementById("menu");
  const itens = menu.querySelectorAll("a[href^='#']"); // só links de seção

  let open = false;

  function alternarMenu() {
    if (!open) {
      open = true;
      menu.style.height = "210px";
      menu.style.transition = "height 1s ease"
      btnMenuMobile.innerHTML = "X";
    }
    else {
      open = false;
      menu.style.height = "59px";
      menu.style.transition = "height 1s ease"
      btnMenuMobile.innerHTML = "☰";
    }
  }

  btnMenuMobile.addEventListener("click", function (event) {
    event.preventDefault(); // impede a atualização da página (comportamento padrão do <a>)
    alternarMenu();
  });
  // Ver se da pra fazer melhor
  itens.forEach(item => {
    item.addEventListener("click", function () {
      if (open) {
        alternarMenu(); // fecha o menu
      }
      // sem preventDefault aqui, deixa o scroll funcionar
    });
  });
}

startMenuMobile();

//--------------------------------------------------------------------------------
//--------------------------------------------------------------------------------

//-------------------------Conteudo-Portfolio-------------------------------------


const myGames = [
  {
    titulo: "Folklore Brazilian Investigation - Prototipo",
    imagem: "IMG/gallery/Game1.1.jpg",
    descricao: "A aventura de achar os personagens do folclore",
    link: "https://github.com/JhonderStorm/Folklore-Brazilian-Investigation"
  },
  {
    titulo: "Uma Nave Muito Louca - Prototipo",
    imagem: "IMG/gallery/Game2.1.jpg",
    descricao: "Sobreviva aos alienigenas e chegue até o fim",
    link: "https://github.com/JhonderStorm/Uma-Nave-Muito-Louca"
  },
  {
    titulo: "Planet of Racing - Prototipo",
    imagem: "IMG/gallery/Game3.1.jpg",
    descricao: "Uma corrida intergalactico",
    link: "https://github.com/JhonderStorm/The-Planet-of-Racing"
  },
];
const mySites = [
  {
    titulo: "Em Breve",
    imagem: "IMG/icon/EmBreve.png",
    descricao: "...................",
    link: "#"
  }
];
const my3Ds = [
  {
    titulo: "Em Breve",
    imagem: "IMG/icon/EmBreve.png",
    descricao: "...................",
    link: "#"
  }
];
const myApps = [
  {
    titulo: "Em Breve",
    imagem: "IMG/icon/EmBreve.png",
    descricao: "...................",
    link: "#"
  }
];

let openCard = false;

const openPortfolioFiles = (event) => {
  const card = event.target.closest(".portfolio-card");
  if (!card)
    return;

  showPortfolioContent();

  let htmlCards = [];

  switch (card.id) {
    case "card-site":
      htmlCards = mySites;
      break;
    case "card-game":
      htmlCards = myGames;
      break;
    case "card-3d":
      htmlCards = my3Ds;
      break;
    case "card-app":
      htmlCards = myApps;
      break;
    default:
      console.log(`Não vai rolar o id é ${card.id}`);
      break;
  }

  const contentCard = document.querySelector("#content-card");


  const html = htmlCards.map(myItem => `
        <div class="portfolio-contend-item">
            <h4>${myItem.titulo}</h4>
            <img src="${myItem.imagem}" alt="${myItem.titulo}" class="portfolio-contend-item-img">
            <p>${myItem.descricao}</p>
            <a href="${myItem.link}" target="_blank">Link: Acessar Projeto</a>
        </div>
    `).join("");

  contentCard.innerHTML = html;
}

document.querySelector("#portfolio-content").addEventListener("click", openPortfolioFiles);

function showPortfolioContent() {
  const overlay = document.querySelector("#overlay");
  const contentCard = document.querySelector("#content-card");

  openCard = true;
  contentCard.style.display = "flex";
  overlay.style.display = "block";
  document.body.style.overflow = "hidden";
}

const hiddenPortfolioContent = (event) => {
  const overlay = document.querySelector("#overlay");
  const contentCard = document.querySelector("#content-card");

  contentCard.innerHTML = "";
  openCard = false;
  contentCard.style.display = "none";
  overlay.style.display = "none";
  document.body.style.overflow = "auto";
}

document.querySelector("#overlay").addEventListener("click", hiddenPortfolioContent);