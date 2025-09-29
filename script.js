// ================== Variables Perfil ==================
const usernameInput = document.getElementById('username');
const userimgInput = document.getElementById('userimg');
const nameDisplay = document.getElementById('nameDisplay');
const imgDisplay = document.getElementById('imgDisplay');

let currentUsername = '';
let currentUserImg = '';

usernameInput.addEventListener('input', () => {
  currentUsername = usernameInput.value;
  nameDisplay.textContent = currentUsername;
});

userimgInput.addEventListener('change', () => {
  const file = userimgInput.files[0];
  if(file){
    const reader = new FileReader();
    reader.onload = () => {
      currentUserImg = reader.result;
      imgDisplay.src = currentUserImg;
    }
    reader.readAsDataURL(file);
  }
});

// ================== SPA: mostrar sección ==================
const links = document.querySelectorAll('.nav-list li a');
const secciones = document.querySelectorAll('.seccion');

links.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = link.dataset.section;
    secciones.forEach(sec => sec.classList.remove('activa'));
    const sectionToShow = document.getElementById(target);
    if(sectionToShow) sectionToShow.classList.add('activa');
  });
});

// ================== Inicio: publicaciones estilo foro ==================
const postBtn = document.getElementById('postBtn');
const postInput = document.getElementById('postInput');
const postImgInput = document.getElementById('postImgInput'); // input file para imágenes
const postsContainer = document.getElementById('postsContainer');

function createPost(username, imgSrc, text, postImg) {
  const postDiv = document.createElement('div');
  postDiv.classList.add('post');
  
  // Header
  const header = document.createElement('div');
  header.classList.add('post-header');
  
  const userImg = document.createElement('img');
  userImg.src = imgSrc || 'https://via.placeholder.com/50';
  
  const name = document.createElement('div');
  name.classList.add('post-username');
  name.textContent = username || 'Anon';
  
  header.appendChild(userImg);
  header.appendChild(name);
  
  // Contenido
  const content = document.createElement('div');
  content.classList.add('post-content');
  content.textContent = text;

  // Imagen si existe
  if (postImg) {
    const img = document.createElement('img');
    img.src = postImg;
    img.classList.add('post-img');
    content.appendChild(img);
  }

  // Botón toggle comentarios
  const toggleBtn = document.createElement('button');
  toggleBtn.textContent = "▼ Comentarios";
  toggleBtn.classList.add('toggle-comments');
  
  // Contenedor de comentarios (oculto al inicio)
  const commentsDiv = document.createElement('div');
  commentsDiv.classList.add('comments', 'hidden');
  
  // Formulario de comentario
  const commentForm = document.createElement('div');
  commentForm.classList.add('comment-form', 'hidden');
  
  const commentInput = document.createElement('input');
  commentInput.type = 'text';
  commentInput.placeholder = 'Escribe un comentario...';
  
  const commentBtn = document.createElement('button');
  commentBtn.textContent = 'Comentar';
  commentBtn.classList.add('boton-p5');
  
  commentBtn.addEventListener('click', () => {
    const commentText = commentInput.value.trim();
    if (!commentText) return;
    addComment(commentsDiv, currentUsername || 'Anon', currentUserImg, commentText);
    commentInput.value = '';
  });
  
  commentForm.appendChild(commentInput);
  commentForm.appendChild(commentBtn);
  
  // Toggle mostrar/ocultar comentarios
  toggleBtn.addEventListener('click', () => {
    commentsDiv.classList.toggle('hidden');
    commentForm.classList.toggle('hidden');
    toggleBtn.textContent = commentsDiv.classList.contains('hidden') 
      ? "▼ Comentarios" 
      : "▲ Ocultar comentarios";
  });

  // Ensamblar publicación
  postDiv.appendChild(header);
  postDiv.appendChild(content);
  postDiv.appendChild(toggleBtn);
  postDiv.appendChild(commentsDiv);
  postDiv.appendChild(commentForm);
  
  postsContainer.prepend(postDiv);
}

// Función para añadir comentario
function addComment(container, username, imgSrc, text) {
  const comment = document.createElement('div');
  comment.classList.add('comment');
  
  const header = document.createElement('div');
  header.classList.add('comment-header');
  
  const img = document.createElement('img');
  img.src = imgSrc || 'https://via.placeholder.com/30';
  
  const name = document.createElement('div');
  name.classList.add('comment-username');
  name.textContent = username;
  
  header.appendChild(img);
  header.appendChild(name);
  
  const body = document.createElement('div');
  body.textContent = text;
  
  comment.appendChild(header);
  comment.appendChild(body);
  
  container.appendChild(comment);
}

// Evento para crear post
if (postBtn) {
  postBtn.addEventListener('click', () => {
    const text = postInput.value.trim();
    const file = postImgInput ? postImgInput.files[0] : null;
    
    if (!text && !file) return; // no vacío
    
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        createPost(currentUsername || 'Anon', currentUserImg, text, reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      createPost(currentUsername || 'Anon', currentUserImg, text, null);
    }
    
    postInput.value = '';
    if (postImgInput) postImgInput.value = '';
  });
}

// ================== Inicio: botón de frases ==================
const boton = document.getElementById("boton");
const mensaje = document.getElementById("mensaje");

const frases = [
  "¡Rebelión en tu corazón! 🔥",
  "Has desbloqueado tu Persona...",
  "¡El destino está en tus manos!",
  "Take your time...",
  "¡Showtime! 🎭"
];

if (boton) {
  boton.addEventListener("click", () => {
    const i = Math.floor(Math.random() * frases.length);
    mensaje.textContent = frases[i];
  });
}

// ================== Chat Mensajes ==================
const chatContainer = document.getElementById('chat');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');

// Función para enviar mensaje del usuario
function sendMessage() {
  const text = chatInput.value.trim();
  if(!text) return;

  // Mensaje del usuario
  addChatMessage(currentUsername || 'Usuario', currentUserImg || 'https://via.placeholder.com/50', text, 'mine');

  // Limpiar input
  chatInput.value = '';

  // Simular respuesta de otro usuario
  setTimeout(() => {
    const otherNames = ['Mona', 'Ryuji', 'Ann', 'Futaba'];
    const otherPics = [
      'https://via.placeholder.com/50/ff0000',
      'https://via.placeholder.com/50/00ff00',
      'https://via.placeholder.com/50/0000ff',
      'https://via.placeholder.com/50/ffff00'
    ];
    const i = Math.floor(Math.random() * otherNames.length);
    addChatMessage(otherNames[i], otherPics[i], "¡Mensaje simulado al estilo Persona 5!", 'other');
  }, 1000);

  // Scroll al final
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Función para crear un mensaje
function addChatMessage(username, imgSrc, text, type) {
  const msgDiv = document.createElement('div');
  msgDiv.classList.add('chat-message', type);

  const img = document.createElement('img');
  img.src = imgSrc;
  img.alt = username;

  const bubble = document.createElement('div');
  bubble.classList.add('bubble');

  const nameEl = document.createElement('div');
  nameEl.classList.add('username');
  nameEl.textContent = username;

  bubble.appendChild(nameEl);
  bubble.appendChild(document.createTextNode(text));

  msgDiv.appendChild(img);
  msgDiv.appendChild(bubble);

  chatContainer.appendChild(msgDiv);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Eventos de envío
if (sendBtn) {
  sendBtn.addEventListener('click', sendMessage);
  chatInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') sendMessage();
  });
}

