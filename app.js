const characters = [
  {
    name: "Амина",
    code: "Мина_могну",
    wish: "Привет, Амина, спасибо тебе за этот год, ты сделала его одним из лучших в моей жизни, конечно я много раз делал ошибки перед тобой, делал тупые вещи, делал нежности, хотя ты их не любишь, но я прошу прощения(снова) за все это, может в новом году я исправлюсь, правда я даже не знаю что между нами, может ты меня и не любишь, но я все ещё тебя люблю. А я желаю тебе в новом году, хороших друзей, чтобы твой брат наконец то вырос, чтобы год стал одним из лучших в твоей жизни, чтобы ты купила свои желанные покупки, и рядом были только верные люди, удачи. (И все это ты можешь посчитать нежностью, но мне плевать :))."
  },
  {
    name: "Мухаммад",
    code: "Мага_айфон",
    wish: "Привет, Мухаммад ибн Абу, я рад, что такой друг, как ты оказывается рядом со мной в этом, в прошлых и в будущем году, желаю чтобы наша дружба была больше чем наши возраста в сумме на данный момент. Тебе желаю в новом году купить себе новый айфончик, не умереть от наркотиков, чтобы тя меньше бил салмон, и чтобы ты оставался моим другом :)."
  },
  {
    name: "Умар",
    code: "Умарини_Гусини",
    wish: "Умар, привет, ты провел этот год со мной и я рад этому, мы гуляли несчитанное кол-во раз, ты конечно много обижался на меня, но надеюсь обиды не таишь, мы прошли этот год так сказать бок о бок. И хочу чтобы следующий год был таким же. Желаю тебе на новый год наконец вырости, начать встречаться с Викой (хотя тебе ещё рано), не стать наркоманом, как Мухаммад, деньги у тя были и я был у тебя :)."
  },
  {
    name: "Сумая",
    code: "Сумая_айдл",
    wish: "Привет, Сумая, мы хоть и мало виделись в этом году, но все равно все моменты были с улыбкой, спасибо! Я рад за тебя, что у тебя есть рядом хорошие друзья, такие как Умар, Мухаммад и твои подруги, так же у тя есть прекрасный брат, которому ты очень дорога. Желаю ещё лучший год, чем этот :)."
  },
  {
    name: "Фахридин",
    code: "Пингвин_Училка",
    wish: "Привет, фахридин, мой любимый одноклассник, надеюсь ты когда-нибудь поумнеешь, у тебя пойдет развитие и ты начнёшь встречаться с Полиной. Цени свою сестру. Я даже не знаю, что желать тебе в новом году, ведь у тебя есть такой прекрасный друг, как я. Ну хоть побелеешь в новом году надеюсь :)."
  },
  {
    name: "Шугрона",
    code: "Котик_котакбас",
    wish: "Привет, Шугрона, мы конечно мало видимся и во всех случаях я тебя бешу, но надеюсь ты не таишь злобу на меня. Ну а если без шуток, спасибо тебе за поддержку и помощь, я благодарен тебе, и за мишку новогоднего тоже спасибо, впервые кто-то дарит что-то, мне очень приятно. Надеюсь в новом году ты будешь меньше на меня беситься :)."
  }
];

const memories = [
  { image: "https://iimg.su/i/3Xtkn4", text: "Этот год был хорош, как и ты! Собрал это, чтобы напомнить тебе наше время!" },
  { image: "https://iimg.su/i/tCwH8s", text: "Ты помнишь, как все начиналось? Мы тогда даже не знали во что все превратится, столько сделали за это время!" },
  { image: "https://iimg.su/i/Z64o6c", text: "Были времена, когда мы так смеялись, и ведь это искренне), ради этих моментов, стоит жить!" },
  { image: "https://iimg.su/i/1n3gGv", text: "Год был непростым и сложным. Мы много ссорились, ошибались, обижались, но мы ведь всегда мирились и снова общались и гуляли, а это главное!" },
  { image: "", text: "Спасибо вам мои друзья, я ведь реально люблю вас и благодарен вам, за все эти годы, столько эмоций и воспоминаний, это слишком круто, вы прекрасны, хоть даже если мы и не гуляем в полном комплекте" },
  { image: "https://iimg.su/i/nwm4jy", text: "Пора закрывать книгу, ведь год уже прошел, впереди новые страницы и новые фотки с историями, надеюсь новый год будет лучше чем этот." }
];

const $ = (selector) => document.querySelector(selector);
const app = $("#app");
const dialogue = $("#dialogue");
const lightFlash = $("#light-flash");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let character = null;
let page = 0;
let storyStep = 0;
let music = null;
let pageAnimating = false;

const story = [
  ["<NAME>", "А можно загадать подарок?"],
  ["Santa-Lord", "Можно, но можешь ответить на один вопрос?"],
  ["<NAME>", "Да!"],
  ["Santa-Lord", "Не хочешь посмотреть на вашу компанию вместе со мной? Посмотреть всё, что было в прошлых годах, а потом уже написать желание?"],
  ["<NAME>", "Да, конечно!"]
];

$("#santa-portrait").addEventListener("error", () => {
  $("#santa-portrait").classList.add("hidden");
  $("#santa-fallback").classList.remove("hidden");
}, { once: true });

$("#factory-santa img").addEventListener("error", () => {
  $("#factory-santa").classList.add("factory-santa--fallback");
}, { once: true });

$("#letter-santa img").addEventListener("error", () => {
  $("#letter-santa").classList.add("letter-recipient--fallback");
}, { once: true });

function showOnly(id) {
  ["gate", "welcome", "forest", "factory", "book-scene", "typewriter-scene", "personal-wish"].forEach((name) => {
    $(`#${name}`).classList.toggle("hidden", name !== id);
  });
}

function say(speaker, text, actions) {
  $("#speaker-name").textContent = speaker;
  $("#dialogue-text").textContent = text;
  const actionBox = $("#dialogue-actions");
  actionBox.replaceChildren();
  for (const action of actions) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `button ${action.primary ? "button--gold" : "button--light"}`;
    button.textContent = action.label;
    button.addEventListener("click", action.run, { once: true });
    actionBox.append(button);
  }
  dialogue.classList.remove("hidden");
}

function closeDialogue() {
  dialogue.classList.add("hidden");
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function flashTransition(callback) {
  lightFlash.classList.remove("flash");
  void lightFlash.offsetWidth;
  lightFlash.classList.add("flash");
  window.setTimeout(callback, reducedMotion ? 30 : 1700);
}

function startStory() {
  showOnly("forest");
  window.setTimeout(() => {
    say("Santa-Lord", "Привет! Полетим в путешествие?", [
      { label: "Да, полетим!", primary: true, run: startFactory }
    ]);
  }, reducedMotion ? 30 : 2500);
}

function startFactory() {
  closeDialogue();
  $(".santa-approach").classList.add("is-glowing");
  flashTransition(() => {
    $(".santa-approach").classList.remove("is-glowing");
    app.classList.remove("scene--gate");
    app.classList.add("scene--factory");
    showOnly("factory");
    storyStep = 1;
    say(character.name, story[0][1], [
      { label: "Да!", primary: true, run: nextFactoryLine }
    ]);
  });
}

function nextFactoryLine() {
  const [speaker, text] = story[storyStep];
  const spoken = speaker === "<NAME>" ? character.name : speaker;
  storyStep += 1;
  const isLast = storyStep === story.length;
  say(spoken, text, [{
    label: isLast ? "Идём смотреть альбом" : "Дальше",
    primary: true,
    run: isLast ? revealBook : nextFactoryLine
  }]);
}

function revealBook() {
  closeDialogue();
  $("#book-title").classList.remove("hidden");
  window.setTimeout(() => {
    $("#book-title").classList.add("hidden");
    say("Santa-Lord", "Ого, вот это название, ха-ха!", [{
      label: "И правда, хорошее было время",
      primary: true,
      run: () => {
        closeDialogue();
        say(character.name, "Аххаха, помню, как мы увидели этот знак на улице и решили назвать нашу компанию так же. Хорошее было время.", [{
          label: "Открыть книгу",
          primary: true,
          run: () => {
            closeDialogue();
            page = 0;
            showOnly("book-scene");
            showMemory();
          }
        }]);
      }
    }]);
  }, reducedMotion ? 50 : 1100);
}

function showMemory() {
  const memory = memories[page];
  const image = $("#memory-image");
  $("#memory-placeholder").dataset.page = String(page + 1);
  $("#page-count").textContent = `${String(page + 1).padStart(2, "0")} / 06`;
  $("#memory-text").textContent = memory.text;
  image.onerror = () => {
    image.hidden = true;
    $("#memory-placeholder").classList.remove("hidden");
  };
  if (memory.image) {
    image.src = memory.image;
    image.hidden = false;
    $("#memory-placeholder").classList.add("hidden");
  } else {
    image.removeAttribute("src");
    image.hidden = true;
    $("#memory-placeholder").classList.remove("hidden");
  }
  $("#book-caption").classList.remove("hidden");
  $("#next-page").textContent = page === memories.length - 1 ? "Закрыть книгу" : "Перевернуть страницу  →";
}

$("#next-page").addEventListener("click", () => {
  if (page < memories.length - 1) {
    if (pageAnimating) return;
    pageAnimating = true;
    const frame = $(".album-image-wrap");
    const turn = frame.animate([
      { transform: "perspective(900px) rotateY(0deg)", filter: "brightness(1)" },
      { transform: "perspective(900px) rotateY(-78deg)", filter: "brightness(.55)", offset: 0.48 },
      { transform: "perspective(900px) rotateY(0deg)", filter: "brightness(1)" }
    ], { duration: reducedMotion ? 1 : 720, easing: "ease-in-out" });
    window.setTimeout(() => {
      page += 1;
      showMemory();
    }, reducedMotion ? 0 : 350);
    turn.finished.finally(() => { pageAnimating = false; });
    return;
  }
  $("#book-caption").classList.add("hidden");
  showOnly("factory");
  say("Santa-Lord", "Ну что, как тебе?", [{
    label: "Это было невероятно",
    primary: true,
    run: () => {
      closeDialogue();
      say(character.name, "Это было невероятно, хоть и немного грустно, что сейчас всё не так, как на этих фотографиях.", [{
        label: "Время не для грусти",
        primary: true,
        run: () => say("Santa-Lord", "Время не для грусти, пойдём — загадаешь желание!", [{
          label: "К печатной машинке",
          primary: true,
          run: () => {
            closeDialogue();
            $("#factory-santa").classList.add("is-glowing");
            flashTransition(() => {
              $("#factory-santa").classList.remove("is-glowing");
              showOnly("typewriter-scene");
              $("#wish-controls").classList.remove("hidden");
              $("#wish-input").focus({ preventScroll: true });
            });
          }
        }])
      }]);
    }
  }]);
});

$("#code-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const code = $("#invite-code").value.trim().normalize("NFC");
  character = characters.find((entry) => entry.code.normalize("NFC") === code);
  if (!character) {
    $("#code-error").textContent = "Такого кода нет. Проверь его и попробуй ещё раз.";
    return;
  }
  $("#code-error").textContent = "";
  $("#welcome-name").textContent = character.name;
  showOnly("welcome");
  startMusic();
});

$("#begin-trip").addEventListener("click", startStory);

$("#send-wish").addEventListener("click", async () => {
  const button = $("#send-wish");
  const text = $("#wish-input").value.trim();
  $("#wish-error").textContent = "";
  if (!text) {
    $("#wish-error").textContent = "Сначала напечатай своё желание.";
    $("#wish-input").focus();
    return;
  }
  button.disabled = true;
  button.textContent = "Отправляем…";
  try {
    await animateLetterFlight();
    const response = await fetch("./api/wish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: character.name, wish: text })
    });
    if (!response.ok) {
      throw new Error(response.status === 503
        ? "Отправка пока не настроена. Попроси Santa-Lord добавить настройки Telegram."
        : [404, 405, 501].includes(response.status)
          ? "Этот сайт опубликован на GitHub Pages — он не поддерживает серверную отправку писем. Для писем в Telegram нужна публикация через Vercel."
          : "Не удалось отправить письмо. Проверь подключение и попробуй снова.");
    }
    $("#wish-controls").classList.add("hidden");
    $("#continue-without-sending").classList.add("hidden");
    closeDialogue();
    say("Santa-Lord", "Молодец, а теперь посмотри пожелания от Султана!", [{
      label: "Посмотреть послание",
      primary: true,
      run: showPersonalWishTransition
    }]);
  } catch (error) {
    $("#wish-error").textContent = error.message || "Не удалось отправить письмо. Попробуй ещё раз.";
    button.disabled = false;
    button.innerHTML = "Готово <span>✉</span>";
    $("#continue-without-sending").classList.remove("hidden");
  }
});

$("#continue-without-sending").addEventListener("click", () => {
  $("#wish-controls").classList.add("hidden");
  say("Santa-Lord", "Письмо пока не удалось отправить в Telegram, но твоё личное пожелание уже ждёт тебя.", [{
    label: "Посмотреть послание",
    primary: true,
    run: showPersonalWishTransition
  }]);
});

function showPersonalWishTransition() {
  closeDialogue();
  flashTransition(() => showPersonalWish());
}

function animateLetterFlight() {
  const paper = $(".paper");
  const recipient = $("#letter-santa");
  const envelope = $("#flying-envelope");
  const start = paper.getBoundingClientRect();
  const destination = recipient.getBoundingClientRect();
  const x = start.left + start.width / 2 - 31;
  const y = start.top + start.height / 2 - 21;
  const targetX = destination.left + destination.width / 2 - x - 31;
  const targetY = destination.top + destination.height * 0.72 - y - 21;

  paper.classList.add("paper--folding");
  envelope.classList.remove("hidden");
  envelope.style.left = `${x}px`;
  envelope.style.top = `${y}px`;
  const animation = envelope.animate([
    { transform: "translate(0, 0) scale(0.7) rotate(-8deg)", opacity: 0 },
    { transform: "translate(0, -22px) scale(1) rotate(0deg)", opacity: 1, offset: 0.15 },
    { transform: `translate(${targetX}px, ${targetY}px) scale(0.15) rotate(12deg)`, opacity: 0.9 }
  ], { duration: reducedMotion ? 30 : 1450, easing: "cubic-bezier(.42,0,.2,1)" });
  return animation.finished.then(() => {
    envelope.classList.add("hidden");
    paper.classList.remove("paper--folding");
  });
}

function showPersonalWish() {
  $("#wish-name").textContent = character.name;
  $("#wish-message").textContent = character.wish;
  showOnly("personal-wish");
}

$("#finish").addEventListener("click", () => {
  character = null;
  $("#invite-code").value = "";
  $("#wish-input").value = "";
  $("#send-wish").disabled = false;
  $("#send-wish").innerHTML = "Готово <span>✉</span>";
  $("#wish-error").textContent = "";
  $("#wish-controls").classList.add("hidden");
  $("#continue-without-sending").classList.add("hidden");
  closeDialogue();
  app.classList.remove("scene--factory");
  app.classList.add("scene--gate");
  showOnly("gate");
});

function startMusic() {
  if (music) {
    music.resume();
    $("#music-toggle").setAttribute("aria-pressed", "true");
    $("#music-label").textContent = "Выключить музыку";
    return;
  }
  try {
    const context = new window.AudioContext();
    const gain = context.createGain();
    gain.gain.value = 0.12;
    gain.connect(context.destination);
    const notes = [659.25, 783.99, 987.77, 783.99, 698.46, 880, 1046.5, 880, 587.33, 698.46, 880, 698.46, 523.25, 659.25, 783.99, 659.25];
    const bassNotes = [261.63, 220, 196, 220];
    let noteIndex = 0;
    const playTone = (frequency, duration, volume, type) => {
      const oscillator = context.createOscillator();
      const envelope = context.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      envelope.gain.setValueAtTime(0.0001, context.currentTime);
      envelope.gain.exponentialRampToValueAtTime(volume, context.currentTime + 0.04);
      envelope.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);
      oscillator.connect(envelope);
      envelope.connect(gain);
      oscillator.start();
      oscillator.stop(context.currentTime + duration + 0.02);
    };
    const playMeasure = () => {
      playTone(notes[noteIndex % notes.length], 0.62, 0.48, "sine");
      playTone(notes[noteIndex % notes.length] * 2, 0.38, 0.1, "sine");
      if (noteIndex % 4 === 0) playTone(bassNotes[(noteIndex / 4) % bassNotes.length], 1.65, 0.28, "triangle");
      noteIndex += 1;
    };
    playMeasure();
    const timer = window.setInterval(playMeasure, 560);
    music = { context, gain, timer, resume: () => context.resume(), stop: () => context.suspend() };
    $("#music-toggle").setAttribute("aria-pressed", "true");
    $("#music-label").textContent = "Выключить музыку";
  } catch {
    showToast("Музыка недоступна в этом браузере.");
  }
}

$("#music-toggle").addEventListener("click", () => {
  if (!music) {
    startMusic();
  } else if (music.context.state === "suspended") {
    music.resume();
    $("#music-toggle").setAttribute("aria-pressed", "true");
    $("#music-label").textContent = "Выключить музыку";
  } else {
    music.stop();
    $("#music-toggle").setAttribute("aria-pressed", "false");
    $("#music-label").textContent = "Включить музыку";
  }
});
