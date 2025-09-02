const questions = [
  {
    question: "1. ¿Cuál es la obra en la que Platón describe su visión ideal de una ciudad gobernada por filósofos?",
    options: [
      "La Política",
      "La República",
      "Ética a Nicómaco",
      "El Contrato Social"
    ],
    answer: 1,
    explanation: "Platón describe la ciudad ideal gobernada por filósofos en 'La República', donde plantea la justicia y el gobierno sabio."
  },
  {
    question: "2. Según Aristóteles, ¿cuál es la forma corrupta de la monarquía?",
    options: [
      "Democracia",
      "Tiranía",
      "Oligarquía",
      "Aristocracia"
    ],
    answer: 1,
    explanation: "Para Aristóteles, la tiranía es la forma corrupta y egoísta de la monarquía, donde el gobernante busca su propio beneficio."
  },
  {
    question: "3. ¿Qué característica política define a la democracia directa?",
    options: [
      "Los ciudadanos delegan sus decisiones en representantes electos",
      "El pueblo participa directamente en las decisiones políticas",
      "El poder está concentrado en un monarca",
      "El gobierno está basado en la fuerza militar"
    ],
    answer: 1,
    explanation: "La democracia directa implica que los ciudadanos votan y deciden directamente sobre leyes y políticas."
  },
  {
    question: "4. Durante la Edad Media y el Renacimiento, ¿qué simbolizaba la gordura en algunos reyes y nobles?",
    options: [
      "Falta de autocontrol",
      "Debilidad física",
      "Riqueza y poder",
      "Ignorancia"
    ],
    answer: 2,
    explanation: "La gordura era símbolo de abundancia y riqueza, indicativo del poder económico y social del monarca."
  },
  {
    question: "5. En el contexto de las monarquías europeas, ¿qué significa la expresión “sangre azul”?",
    options: [
      "Que su sangre literalmente era azul",
      "Que tenían ascendencia divina",
      "Que pertenecían a la nobleza y tenían linaje puro",
      "Que vivían en zonas frías"
    ],
    answer: 2,
    explanation: "La 'sangre azul' refiere a la pureza de linaje noble, diferenciándolos de la gente común."
  },
  {
    question: "6. Jean-Jacques Rousseau afirmó que el poder legítimo proviene de:",
    options: [
      "La voluntad del monarca",
      "El contrato social y la voluntad general del pueblo",
      "La fuerza militar",
      "La tradición y costumbre"
    ],
    answer: 1,
    explanation: "Rousseau planteó que el poder legítimo nace del contrato social y la voluntad general del pueblo."
  },
  {
    question: "7. ¿Cuál fue la principal propuesta política de Montesquieu para evitar la tiranía?",
    options: [
      "Concentrar el poder en un solo monarca fuerte",
      "Establecer la separación de poderes en el gobierno",
      "Eliminar la participación ciudadana",
      "Crear un sistema de castas sociales"
    ],
    answer: 1,
    explanation: "Montesquieu propuso la separación de poderes (legislativo, ejecutivo, judicial) para evitar abusos de autoridad."
  },
  {
    question: "8. ¿Verdadero o falso? Rousseau defendía la democracia representativa como la forma ideal de gobierno.",
    options: [
      "Verdadero",
      "Falso"
    ],
    answer: 1,
    explanation: "Rousseau prefería la democracia directa basada en la voluntad general, no la representativa."
  },
  {
    question: "9. En la monarquía inglesa, ¿qué símbolo era fundamental durante la coronación para legitimar al rey?",
    options: [
      "El cetro y la corona",
      "La espada y el escudo",
      "La armadura completa",
      "La túnica azul"
    ],
    answer: 0,
    explanation: "El cetro y la corona eran símbolos esenciales para legitimar el poder real en la monarquía inglesa."
  },
  {
    question: "10. Según Platón, ¿qué tipo de gobierno conduce inevitablemente a la tiranía?",
    options: [
      "Aristocracia",
      "Democracia mal entendida",
      "Monarquía",
      "Oligarquía"
    ],
    answer: 1,
    explanation: "Platón pensaba que la democracia descontrolada podía degenerar en tiranía."
  },
  {
    question: "11. ¿Cuál de las siguientes formas de gobierno corresponde a la definición de Aristóteles para la 'politeia'?",
    options: [
      "Tiranía",
      "Democracia pura",
      "Gobierno constitucional mixto",
      "Anarquía"
    ],
    answer: 2,
    explanation: "La 'politeia' para Aristóteles es un gobierno constitucional mixto que busca el bien común."
  },
  {
    question: "12. ¿Qué filósofo afirmaba que el hombre nace libre pero la sociedad lo encadena?",
    options: [
      "Montesquieu",
      "Rousseau",
      "Platón",
      "Aristóteles"
    ],
    answer: 1,
    explanation: "Esta frase resume la crítica de Rousseau a las restricciones sociales que limitan la libertad natural."
  },
  {
    question: "13. ¿Cuál es la finalidad principal de la separación de poderes según Montesquieu?",
    options: [
      "Garantizar la eficiencia del gobierno",
      "Evitar la concentración del poder y proteger la libertad",
      "Simplificar la administración pública",
      "Fortalecer el poder ejecutivo"
    ],
    answer: 1,
    explanation: "Montesquieu defendió la separación para evitar abusos y proteger la libertad de los ciudadanos."
  },
  {
    question: "14. ¿Cuál de estas formas de gobierno es considerada por Aristóteles como corrupta de la aristocracia?",
    options: [
      "Democracia",
      "Oligarquía",
      "Monarquía",
      "Tiranía"
    ],
    answer: 1,
    explanation: "La oligarquía es la forma corrupta de la aristocracia según Aristóteles, porque gobierna en interés propio."
  },
  {
    question: "15. ¿Qué pensaba Sócrates acerca de la democracia ateniense?",
    options: [
      "Era perfecta y justa",
      "Todos los ciudadanos tenían sabiduría para gobernar",
      "Solo los sabios deberían gobernar",
      "La prefería sobre la monarquía"
    ],
    answer: 2,
    explanation: "Sócrates defendía que el gobierno debería estar en manos de los sabios, no del pueblo sin preparación."
  },
  {
    question: "16. ¿Verdadero o falso? La democracia directa permite que el pueblo tome decisiones sin intermediarios.",
    options: [
      "Verdadero",
      "Falso"
    ],
    answer: 0,
    explanation: "Es correcto: la democracia directa implica participación directa en la toma de decisiones."
  },
  {
    question: "17. ¿Qué simbolizaba la vestimenta ostentosa en los monarcas europeos?",
    options: [
      "Su poder y riqueza",
      "Su humildad",
      "Su sencillez",
      "Su preparación para la guerra"
    ],
    answer: 0,
    explanation: "La ropa ostentosa demostraba el estatus, riqueza y autoridad del monarca."
  },
  {
    question: "18. ¿Cuál de las siguientes no es una característica de la tiranía según Aristóteles?",
    options: [
      "Gobierno de uno solo",
      "Busca el bien común",
      "Abuso del poder",
      "Falta de respeto por la ley"
    ],
    answer: 1,
    explanation: "La tiranía busca beneficios personales, no el bien común."
  },
  {
    question: "19. ¿Quién defendió la idea del contrato social como base del poder legítimo?",
    options: [
      "Montesquieu",
      "Aristóteles",
      "Rousseau",
      "Platón"
    ],
    answer: 2,
    explanation: "Rousseau es el filósofo más conocido por popularizar el contrato social."
  },
  {
    question: "20. ¿Verdadero o falso? La sangre azul hace referencia a la pureza del linaje noble.",
    options: [
      "Verdadero",
      "Falso"
    ],
    answer: 0,
    explanation: "Sí, es una expresión que simboliza la nobleza y el linaje sin mezcla con clases bajas."
  },
  {
    question: "21. ¿Qué tipo de democracia fue la predominante en la antigua Atenas?",
    options: [
      "Democracia directa",
      "Democracia representativa",
      "Democracia parlamentaria",
      "Democracia liberal"
    ],
    answer: 0,
    explanation: "La antigua Atenas ejercía democracia directa donde los ciudadanos votaban personalmente."
  },
  {
    question: "22. ¿Cuál era la postura de Montesquieu respecto al clima y la geografía en los sistemas políticos?",
    options: [
      "No influían en la política",
      "Influían en el tipo de gobierno adecuado para cada pueblo",
      "Solo afectaban a la economía",
      "Determinaban la moral individual"
    ],
    answer: 1,
    explanation: "Montesquieu afirmaba que clima y geografía influyen en las costumbres y sistemas políticos."
  },
  {
    question: "23. ¿Qué función cumple el contrato social según Rousseau?",
    options: [
      "Justifica la autoridad divina del rey",
      "Une a los ciudadanos para formar una voluntad general",
      "Garantiza la supervivencia militar",
      "Impone leyes sin consentimiento"
    ],
    answer: 1,
    explanation: "El contrato social une a los ciudadanos y crea la voluntad general que legitima el poder."
  },
  {
    question: "24. ¿Cuál de estos conceptos está más relacionado con la democracia representativa?",
    options: [
      "El pueblo toma decisiones directamente",
      "Los ciudadanos eligen representantes para gobernar",
      "El poder recae en un monarca",
      "La autoridad se basa en la fuerza"
    ],
    answer: 1,
    explanation: "La democracia representativa implica elegir representantes para que tomen decisiones."
  },
  {
    question: "25. ¿Qué opinaba Platón sobre la educación en su sistema ideal de gobierno?",
    options: [
      "No es necesaria para gobernar",
      "Debe ser exclusiva para la nobleza",
      "Es fundamental para que los gobernantes sean filósofos sabios",
      "Solo para militares"
    ],
    answer: 2,
    explanation: "Para Platón, la educación es clave para que los gobernantes sean filósofos preparados."
  }
];

let currentQuestion = 0;
let score = 0;
let incorrectAnswers = [];

const questionPanel = document.getElementById("question-panel");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const scoreDiv = document.getElementById("score");
const reviewDiv = document.getElementById("review");

// Ocultar panel de revisión al inicio
reviewDiv.style.display = "none";

function loadQuestion() {
  submitBtn.disabled = true;
  nextBtn.style.display = "none";
  reviewDiv.style.display = "none";
  questionPanel.style.display = "flex";
  submitBtn.style.display = "inline-block";
  scoreDiv.textContent = "";
  questionPanel.innerHTML = "";

  const q = questions[currentQuestion];
  
  const questionTitle = document.createElement("h2");
  questionTitle.textContent = q.question;
  questionPanel.appendChild(questionTitle);
  
  q.options.forEach((opt, idx) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = idx;
    input.id = `option${idx}`;
    input.addEventListener("change", () => submitBtn.disabled = false);
    label.appendChild(input);
    
    const span = document.createElement("span");
    span.textContent = opt;
    label.appendChild(span);
    
    questionPanel.appendChild(label);
  });
}

function disableOptions() {
  const inputs = questionPanel.querySelectorAll('input[name="answer"]');
  inputs.forEach(input => input.disabled = true);
}

function showFeedback(isCorrect, correctAnswerText) {
  const feedback = document.createElement("div");
  feedback.classList.add("feedback");
  feedback.classList.add(isCorrect ? "correct" : "incorrect");
  feedback.textContent = isCorrect
    ? "Respuesta correcta ✅"
    : `Respuesta incorrecta ❌. La respuesta correcta es: "${correctAnswerText}".`;
  questionPanel.appendChild(feedback);
}

submitBtn.addEventListener("click", () => {
  const selected = document.querySelector('input[name="answer"]:checked');
  if (!selected) return;

  submitBtn.disabled = true;
  disableOptions();
  
  const answer = parseInt(selected.value);
  const correctAnswer = questions[currentQuestion].answer;
  const correctAnswerText = questions[currentQuestion].options[correctAnswer];
  
  const isCorrect = answer === correctAnswer;

  if (isCorrect) {
    score++;
  } else {
    incorrectAnswers.push({
      questionIndex: currentQuestion,
      selected,
      correctAnswerText,
      explanation: questions[currentQuestion].explanation
    });
  }

  showFeedback(isCorrect, correctAnswerText);
  nextBtn.style.display = "inline-block";
});

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showScoreAndReview();
  }
  submitBtn.disabled = true;
  nextBtn.style.display = "none";
});

function showScoreAndReview() {
  questionPanel.style.display = "none";
  submitBtn.style.display = "none";
  nextBtn.style.display = "none";
  
  scoreDiv.textContent = `¡Finalizaste el parcial! Tu puntaje es ${score} de ${questions.length}.`;
  reviewDiv.innerHTML = ""; // Limpiar antes de rellenar
  reviewDiv.style.display = "block"; // Mostrar ahora que hay contenido

  if (incorrectAnswers.length > 0) {
    reviewDiv.innerHTML = `<h3>Preguntas incorrectas y explicación:</h3>`;
    incorrectAnswers.forEach(item => {
      const div = document.createElement("div");
      div.classList.add("review-item");
      div.innerHTML = `
        <strong>Pregunta:</strong> ${questions[item.questionIndex].question}<br>
        <strong>Respuesta correcta:</strong> ${item.correctAnswerText}
        <p class="explanation">${item.explanation}</p>
      `;
      reviewDiv.appendChild(div);
    });
  } else {
    reviewDiv.innerHTML = "<h3>¡Excelente! Respondió correctamente todas las preguntas.</h3>";
  }
}

// Inicializar primera pregunta
loadQuestion();