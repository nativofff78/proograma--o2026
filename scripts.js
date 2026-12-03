
// 1. Pegar o nome do personagem
const nome = document.getElementById("nome-personagem");

// 2. Pegar a imagem principal
const imagem = document.getElementById("personagem-principal");

// 3. Pegar todas as imagens pequenas
const avatares = document.querySelectorAll(".avata");

// 4. Percorrer todos os personagens
avatares.forEach((avatar) => {

    // 5. Detectar o clique
    avatar.addEventListener("click", () => {

        // 6. Trocar o nome
        nome.textContent = avatar.dataset.nome;

        // 7. Trocar a imagem
       const caminho = avatar.getAttribute("data-imagem");

imagem.setAttribute("src", caminho);

    });

});
